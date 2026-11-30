import { createHash, createHmac } from "node:crypto";
import { isIP } from "node:net";
import { neon } from "@neondatabase/serverless";
import { config, finishLogin, identify, login, logout } from "../server/auth.js";

const oneWeek = 7 * 24 * 60 * 60 * 1000;
const actions = new Set(["list", "login", "callback", "logout", "submit", "vote", "queue", "moderate"]);

function fail(res, status, error) {
  return res.status(status).json({ error });
}

function parseSource(value) {
  if (typeof value !== "string" || value.length > 600) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.port || !url.hostname.includes(".")) return null;
    url.hash = "";
    for (const key of [...url.searchParams.keys()]) {
      if (key.startsWith("utm_") || key === "fbclid" || key === "gclid") url.searchParams.delete(key);
    }
    if (["x.com", "twitter.com", "www.x.com", "www.twitter.com"].includes(url.hostname)) {
      const post = url.pathname.match(/^\/([A-Za-z0-9_]+)\/status\/(\d{10,22})\/?$/);
      if (!post) return null;
      return "https://x.com/" + post[1].toLowerCase() + "/status/" + post[2];
    }
    url.searchParams.sort();
    return url.href.length <= 600 ? url.href : null;
  } catch {
    return null;
  }
}

function str(value, min, max) {
  if (typeof value !== "string") return null;
  const normalized = value.trim();
  return normalized.length >= min && normalized.length <= max ? normalized : null;
}

function identifier(value) {
  return typeof value === "string" && /^[1-9]\d{0,17}$/.test(value) ? value : null;
}

async function claim(sql, userId, action, limit) {
  const rows = await sql`INSERT INTO daily_limits(day,account_id,action)
    VALUES ((now() AT TIME ZONE 'UTC')::date,${userId},${action})
    ON CONFLICT (day,account_id,action) DO UPDATE SET used = daily_limits.used + 1
    WHERE daily_limits.used < ${limit} RETURNING used`;
  return rows.length > 0;
}

async function list(sql, voterId) {
  return sql`SELECT s.id::text, s.kind, s.public_title AS title, s.public_summary AS summary, s.source_url,
    count(*) FILTER (WHERE v.choice = 1)::int AS likes,
    count(*) FILTER (WHERE v.choice = -1)::int AS dislikes,
    coalesce(max(v.choice) FILTER (WHERE v.voter_id = ${voterId}),0)::int AS choice
    FROM submissions s LEFT JOIN votes v ON v.submission_id = s.id
    WHERE s.status = 'approved' GROUP BY s.id
    ORDER BY s.reviewed_at DESC, s.id DESC LIMIT 100`;
}

function clientAddress(req) {
  const address = req.headers["x-vercel-forwarded-for"];
  const version = typeof address === "string" ? isIP(address) : 0;
  if (!version) return null;
  return version === 6 ? new URL("http://[" + address + "]").hostname.slice(1, -1) : address;
}

function anonymousVoter(address, secret) {
  if (!address) return null;
  const digest = createHmac("sha256", secret).update("vote:" + address).digest();
  return String(-1n - (digest.readBigUInt64BE() >> 1n));
}

async function submit(sql, data, address, settings, res) {
  const { kind } = data;
  const handle = kind === "creator" ? str(data.handle, 2, 80) : "";
  const details = str(data.details, 12, 2500);
  const source = parseSource(data.source);
  if (!["creator", "evidence"].includes(kind) || handle === null || (kind === "creator" && !/^@?[A-Za-z0-9_]{1,30}$/.test(handle)) || !details || !source || data.consent !== true) return fail(res, 400, "invalid");
  if (data.website) return fail(res, 400, "invalid");
  if (!address) return fail(res, 503, "temporarily_unavailable");
  const today = new Date().toISOString().slice(0, 10);
  const fingerprint = createHmac("sha256", settings.secret).update(today + ":" + address).digest("hex");
  const publicHandle = kind === "creator" ? "@" + handle.replace(/^@/, "").toLowerCase() : "";
  const key = createHash("sha256").update(JSON.stringify([kind, publicHandle, source])).digest("hex");
  const rate = await sql`INSERT INTO submission_limits(day,visitor)
    VALUES ((now() AT TIME ZONE 'UTC')::date,${fingerprint})
    ON CONFLICT (day,visitor) DO UPDATE SET used = submission_limits.used + 1
    WHERE submission_limits.used < 3 RETURNING used`;
  if (!rate.length) return fail(res, 429, "limit");
  const rows = await sql`INSERT INTO submissions (kind,handle,source_url,details,dedupe_key,status,public_title,public_summary,reviewed_at)
    VALUES (${kind},${publicHandle},${source},${details},${key},'approved',${publicHandle},${details},now())
    ON CONFLICT DO NOTHING RETURNING id::text, kind, public_title AS title, public_summary AS summary, source_url`;
  if (!rows.length) return fail(res, 409, "duplicate");
  return res.status(201).json({ id: rows[0].id, record: { ...rows[0], likes: 0, dislikes: 0, choice: 0 } });
}

async function vote(sql, voterId, data, res) {
  const id = identifier(data.id);
  const { choice } = data;
  if (!id || ![-1, 0, 1].includes(choice)) return fail(res, 400, "invalid");
  if (!await claim(sql, voterId, "vote", 60)) return fail(res, 429, "limit");
  if (choice === 0) {
    await sql`DELETE FROM votes USING submissions s
      WHERE votes.submission_id = s.id AND s.id = ${id} AND s.status = 'approved' AND voter_id = ${voterId}`;
  } else {
    const rows = await sql`INSERT INTO votes (submission_id,voter_id,choice)
      SELECT s.id,${voterId},${choice} FROM submissions s WHERE s.id = ${id} AND s.status = 'approved'
      ON CONFLICT (submission_id,voter_id) DO UPDATE SET choice = EXCLUDED.choice RETURNING submission_id`;
    if (!rows.length) return fail(res, 404, "not_found");
  }
  return res.status(200).json({ records: await list(sql, voterId) });
}

async function moderate(sql, data, res) {
  const id = identifier(data.id);
  const { decision } = data;
  const title = str(data.title, 5, 160);
  const summary = str(data.summary, 30, 2500);
  if (!id || !["approved", "rejected"].includes(decision) || (decision === "approved" && (!title || !summary))) {
    return fail(res, 400, "invalid");
  }
  const rows = await sql`UPDATE submissions SET status = ${decision},
    public_title = ${decision === "approved" ? title : null}, public_summary = ${decision === "approved" ? summary : null}, reviewed_at = now()
    WHERE id = ${id} AND (status = 'pending' OR (status = 'approved' AND ${decision} = 'rejected')) RETURNING id::text`;
  return rows.length ? res.status(200).json({ id }) : fail(res, 409, "already_reviewed");
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const settings = config();
  if (!settings) return fail(res, 503, "unconfigured");
  const action = req.query.action ?? ("state" in req.query ? "callback" : "list");
  if (!actions.has(action)) return fail(res, 404, "not_found");
  const readOnly = ["list", "login", "callback", "queue"].includes(action);
  if (req.method !== (readOnly ? "GET" : "POST")) return fail(res, 405, "method");
  if (!readOnly && req.headers.origin !== settings.site) return fail(res, 403, "origin");
  try {
    if (action === "login") return settings.loginEnabled ? login(req, res, settings) : fail(res, 503, "unconfigured");
    if (action === "callback") return settings.loginEnabled ? await finishLogin(req, res, settings) : fail(res, 503, "unconfigured");
    if (action === "logout") return logout(res);
    const viewer = identify(req, settings);
    const sql = neon(settings.database);
    const address = clientAddress(req);
    const voterId = settings.loginEnabled ? (viewer?.id ?? null) : anonymousVoter(address, settings.secret);
    const eligible = Boolean(viewer && (viewer.moderator || Date.now() - Date.parse(viewer.created) >= oneWeek));
    if (action === "list") {
      return res.status(200).json({ records: await list(sql, voterId), loginEnabled: settings.loginEnabled, canVote: Boolean(voterId && (!settings.loginEnabled || eligible)), viewer: viewer ? { login: viewer.login, moderator: viewer.moderator, eligible } : null });
    }
    if (action === "submit" || action === "vote") {
      const data = req.body;
      if (!req.headers["content-type"]?.startsWith("application/json") || !data || typeof data !== "object" || Array.isArray(data)) return fail(res, 400, "invalid");
      if (action === "submit") return await submit(sql, data, address, settings, res);
      if (!voterId) return settings.loginEnabled ? fail(res, 401, "signin") : fail(res, 503, "temporarily_unavailable");
      if (settings.loginEnabled && !eligible) return fail(res, 403, "account_age");
      return await vote(sql, voterId, data, res);
    }
    if (!viewer) return fail(res, 401, "signin");
    if (["queue", "moderate"].includes(action) && !viewer.moderator) return fail(res, 403, "forbidden");
    if (action === "queue") {
      const rows = await sql`SELECT id::text, kind, handle, details, source_url, status FROM submissions
        WHERE status IN ('pending','approved') ORDER BY (status = 'pending') DESC, id DESC LIMIT 100`;
      return res.status(200).json({ records: rows });
    }
    if (!eligible) return fail(res, 403, "account_age");
    if (!req.headers["content-type"]?.startsWith("application/json")) return fail(res, 415, "invalid");
    const data = req.body;
    if (!data || typeof data !== "object" || Array.isArray(data)) return fail(res, 400, "invalid");
    return await moderate(sql, data, res);
  } catch {
    return fail(res, 503, "temporarily_unavailable");
  }
}

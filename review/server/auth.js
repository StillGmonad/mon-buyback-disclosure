import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const sessionSeconds = 8 * 60 * 60;
const transactionSeconds = 10 * 60;
const sessionCookie = "__Host-mon_session";
const transactionCookie = "__Host-mon_oauth";
const callbackPath = "/api/community";
const githubHeaders = { Accept: "application/json", "User-Agent": "mon-disclosure-review" };

export function config() {
  const { SITE_ORIGIN, GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, SESSION_SECRET, DATABASE_URL, MODERATOR_GITHUB_ID } = process.env;
  if (!SITE_ORIGIN || !GITHUB_CLIENT_ID || !GITHUB_CLIENT_SECRET || !DATABASE_URL ||
      !SESSION_SECRET || SESSION_SECRET.length < 32 || !/^\d+$/.test(MODERATOR_GITHUB_ID ?? "")) return null;
  try {
    const site = new URL(SITE_ORIGIN);
    if (site.protocol !== "https:" || site.origin !== SITE_ORIGIN) return null;
    return { site: site.origin, clientId: GITHUB_CLIENT_ID, clientSecret: GITHUB_CLIENT_SECRET, secret: SESSION_SECRET, database: DATABASE_URL, moderator: MODERATOR_GITHUB_ID };
  } catch {
    return null;
  }
}

function mac(value, secret) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

function seal(value, duration, secret) {
  const payload = Buffer.from(JSON.stringify({ ...value, expiry: Date.now() + 1000 * duration })).toString("base64url");
  return payload + "." + mac(payload, secret);
}

function read(req, name, secret) {
  const raw = String(req.headers.cookie ?? "").split(";").map((part) => part.trim()).find((part) => part.startsWith(name + "="));
  if (!raw) return null;
  const [payload, signature, extra] = raw.slice(name.length + 1).split(".");
  if (!payload || !signature || extra) return null;
  const actual = Buffer.from(signature);
  const expected = Buffer.from(mac(payload, secret));
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
  try {
    const value = JSON.parse(Buffer.from(payload, "base64url").toString());
    return value.expiry > Date.now() ? value : null;
  } catch {
    return null;
  }
}

function cookie(name, value, age) {
  return name + "=" + value + "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=" + age;
}

function redirect(res, url, cookies) {
  if (cookies.length) res.setHeader("Set-Cookie", cookies);
  res.setHeader("Location", url);
  res.status(303).end();
}

export function identify(req, settings) {
  const session = read(req, sessionCookie, settings.secret);
  if (!session?.id || !/^\d+$/.test(session.id)) return null;
  return { id: session.id, login: session.login, created: session.created, moderator: session.id === settings.moderator };
}

export function logout(res) {
  res.setHeader("Set-Cookie", cookie(sessionCookie, "", 0));
  return res.status(200).json({ signedOut: true });
}

export function login(req, res, settings) {
  const language = ["en", "ko", "zh-CN"].includes(req.query.lang) ? req.query.lang : "en";
  const state = randomBytes(32).toString("base64url");
  const verifier = randomBytes(32).toString("base64url");
  const url = new URL("https://github.com/login/oauth/authorize");
  url.search = new URLSearchParams({
    client_id: settings.clientId,
    redirect_uri: settings.site + callbackPath,
    state,
    code_challenge: createHash("sha256").update(verifier).digest("base64url"),
    code_challenge_method: "S256",
  });
  redirect(res, url.toString(), [cookie(transactionCookie, seal({ state, verifier, language }, transactionSeconds, settings.secret), transactionSeconds)]);
}

export async function finishLogin(req, res, settings) {
  const transaction = read(req, transactionCookie, settings.secret);
  const destination = settings.site + "/?lang=" + (transaction?.language ?? "en");
  const expired = cookie(transactionCookie, "", 0);
  if (!transaction || req.query.state !== transaction.state || typeof req.query.code !== "string") {
    return redirect(res, destination + "&login=retry#community", [expired]);
  }
  const response = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { ...githubHeaders, "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: settings.clientId,
      client_secret: settings.clientSecret,
      code: req.query.code,
      code_verifier: transaction.verifier,
      redirect_uri: settings.site + callbackPath,
    }),
    signal: AbortSignal.timeout(10000),
  });
  const token = response.ok ? (await response.json()).access_token : null;
  if (!token) return redirect(res, destination + "&login=retry#community", [expired]);

  const profile = await fetch("https://api.github.com/user", {
    headers: { ...githubHeaders, Authorization: "Bearer " + token },
    signal: AbortSignal.timeout(10000),
  });
  const user = profile.ok ? await profile.json() : {};
  if (!Number.isSafeInteger(user.id) || typeof user.login !== "string" || !Number.isFinite(Date.parse(user.created_at))) {
    return redirect(res, destination + "&login=retry#community", [expired]);
  }
  const session = seal({ id: String(user.id), login: user.login, created: user.created_at }, sessionSeconds, settings.secret);
  return redirect(res, destination + "#community", [expired, cookie(sessionCookie, session, sessionSeconds)]);
}

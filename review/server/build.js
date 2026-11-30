import { copyFile, mkdir, readFile } from "node:fs/promises";
import { Client } from "@neondatabase/serverless";

const { DATABASE_URL, DATABASE_URL_UNPOOLED, VERCEL_ENV } = process.env;
const connectionString = DATABASE_URL_UNPOOLED || DATABASE_URL;
if (VERCEL_ENV === "production" && connectionString) {
  const files = ["community-schema.sql", "post-archive.sql"];
  const statements = await Promise.all(files.map((file) => readFile(new URL("sql/" + file, import.meta.url), "utf8")));
  const client = new Client({ connectionString, connectionTimeoutMillis: 15000, query_timeout: 30000 });
  try {
    await client.connect();
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(4918201163)");
    for (const sql of statements) await client.query(sql);
    const fixtures = [["1", "https://example.com/mon-public-lead-qa/20261130-efa9fc2/creator", "Production QA fixture for a creator lead. This is synthetic data and makes no allegation."], ["2", "https://example.com/mon-public-lead-qa/20261130-efa9fc2/evidence", "Production QA fixture for an evidence link. This is synthetic data and makes no allegation."]];
    for (const fixture of fixtures) {
      await client.query("DELETE FROM submissions WHERE id = $1 AND source_url = $2 AND details = $3 AND author_id IS NULL", fixture);
    }
    await client.query("COMMIT");
    console.log("Community schema and X archive are ready.");
  } catch (error) {
    console.error("Community database initialization failed", error.code || error.name);
    process.exitCode = 1;
  } finally {
    await client.end();
  }
}

if (!process.exitCode) {
  const root = new URL("../", import.meta.url);
  const output = new URL("public/", root);
  const assets = ["index.html", "style.css", "prices.js", "archive.js", "records.js", "timeline.js", "community.js", "review.js"];
  await mkdir(output, { recursive: true });
  await Promise.all(assets.map((file) => copyFile(new URL(file, root), new URL(file, output))));
}

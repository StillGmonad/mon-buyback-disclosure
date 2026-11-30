import { readFile } from "node:fs/promises";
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
    await client.query("COMMIT");
    console.log("Community schema and X archive are ready.");
  } catch (error) {
    console.error("Community database initialization failed", error.code || error.name);
    process.exitCode = 1;
  } finally {
    await client.end();
  }
}

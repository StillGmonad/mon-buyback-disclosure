# Community submissions on Vercel

1. Import this repository into Vercel, set the root directory to `review`, and use the **Other** framework preset.
2. Connect a Neon PostgreSQL database to the Vercel project’s Production environment. The integration should supply `DATABASE_URL`.
3. Set `SITE_ORIGIN` to the exact HTTPS production origin with no trailing slash. Set a high-entropy `SESSION_SECRET` of at least 32 characters in Production and redeploy. The production build applies the [community schema](../review/server/sql/community-schema.sql) and [X archive seed](../review/server/sql/post-archive.sql).
4. Open the production site's **Submit evidence** dialog. Use clearly labeled synthetic links to verify anonymous submission of both lead types, immediate listing, and vote switching. Remove only the synthetic rows by their known IDs and source URLs after the test; associated votes are removed by the foreign key.

Visitors can publish a public source, description, and optional public X handle without an account. New posts are labeled as unverified community leads. Existing pending posts are unaffected. The site discards the visitor's raw IP and uses a daily keyed digest for the three-submission cap. A honeypot rejects basic bots. Duplicate posts with the same normalized source, type, and creator handle are rejected.

## Voting and takedown

Without GitHub OAuth, voting uses a keyed identifier derived from the trusted Vercel client IP. A shared network can share a vote, and each identifier is limited to 60 changes per UTC day and one active vote per lead. Rotating the signing secret changes these identifiers.

To enable account-based voting and administrator access, add `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` for a GitHub OAuth app whose callback is the production origin plus `/api/community`. Add the moderator's numeric GitHub ID as `MODERATOR_GITHUB_ID`. Account-based voting requires an account at least seven days old and replaces anonymous voting when enabled. The OAuth token is used to fetch identity and is never stored.

To take down a lead, change its status to `rejected` in the database or use **Unpublish** in the OAuth-enabled moderator view.

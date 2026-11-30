# Community submissions on Vercel

The review and source tabs are static. The community tab requires a private PostgreSQL database and GitHub login.

1. Import this repository into the intended Vercel account. Set the project root to `review`, Framework Preset to **Other**, and deploy. The static tabs work while the community integration is being configured.
2. Connect a PostgreSQL provider supported by Vercel, such as Neon, and apply [the schema](community-schema.sql) in its SQL editor. Set `DATABASE_URL` in the Vercel project if the integration did not supply it.
3. Create a GitHub OAuth App in the repository owner's account. Set its homepage to the canonical HTTPS production URL and its authorization callback URL to that origin followed by `/api/community`. Set `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` as Vercel environment variables.
4. Set `SITE_ORIGIN` to that exact HTTPS origin with no trailing slash. Set `SESSION_SECRET` to at least 32 random characters and `MODERATOR_GITHUB_ID` to the moderator’s numeric GitHub ID. Redeploy. Visitors should use the canonical production URL.

The site requests GitHub’s default public identity access. It stores the numeric GitHub ID with submissions and votes. The OAuth access token is used to fetch identity and is not stored. The database, raw submissions, and moderation queue are private. Public responses include moderator-authored summaries, reviewed source links, and aggregated counts.

## Moderation

Read the original source and verify the precise statement, context, and any claimed relationship. Keep private information, unverified allegations, and unsupported claims about payments out of the public summary. Reject material without a publicly verifiable source. Moderators can retract a published entry from the review queue.

New accounts become eligible after seven days. Regular accounts can submit three leads and change votes up to 60 times per UTC day. Each account has at most one active vote per approved entry. Repeated normalized links of the same type from the same account are rejected. These controls reduce basic abuse and do not establish that separate accounts belong to different people.

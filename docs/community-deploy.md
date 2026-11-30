# Community submissions on Vercel

The review and source tabs are static. The community tab requires a private PostgreSQL database. GitHub login is used for moderation and votes.

1. Import this repository into the intended Vercel account. Set the project root to `review`, Framework Preset to **Other**, and deploy. The static tabs work while the community integration is being configured.
2. Connect a PostgreSQL provider supported by Vercel, such as Neon, and apply [the schema](community-schema.sql) and the [X archive seed](post-archive.sql) in its SQL editor. Set `DATABASE_URL` in the Vercel project if the integration did not supply it.
3. Create a GitHub OAuth App in the repository owner's account. Set its homepage to the canonical HTTPS production URL and its authorization callback URL to that origin followed by `/api/community`. Set `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` as Vercel environment variables.
4. Set `SITE_ORIGIN` to that exact HTTPS origin with no trailing slash. Set `SESSION_SECRET` to at least 32 random characters and `MODERATOR_GITHUB_ID` to the moderator’s numeric GitHub ID. Redeploy. Visitors should use the canonical production URL.

The site requests GitHub’s default public identity access. It stores the numeric GitHub ID with submissions and votes. The OAuth access token is used to fetch identity and is not stored. The database, raw submissions, and moderation queue are private. Public responses include moderator-authored summaries, reviewed source links, and aggregated counts.

## Moderation

Read the original source and verify the precise statement, context, and any claimed relationship. Keep private information, unverified allegations, and unsupported claims about payments out of the public summary. Reject material without a publicly verifiable source. Moderators can retract a published entry from the review queue.

Anyone can send a lead without logging in. A hidden field catches basic form bots. The server uses a rotating daily digest of the client IP supplied by Vercel and caps intake at three leads per IP per UTC day. It stores the digest rather than the raw address and rejects repeated content after normalizing the source URL. Voting requires a GitHub account at least seven days old, is capped at 60 changes per UTC day, and allows one active vote per approved entry. These controls reduce basic abuse and do not establish that separate accounts belong to different people.

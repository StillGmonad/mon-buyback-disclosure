CREATE TABLE IF NOT EXISTS archived_x_posts (
  post_id text PRIMARY KEY,
  author_handle text NOT NULL,
  published_at timestamptz NOT NULL,
  captured_at timestamptz NOT NULL,
  source_url text NOT NULL,
  excerpt text NOT NULL,
  text_sha256 text
);

INSERT INTO archived_x_posts (post_id,author_handle,published_at,captured_at,source_url,excerpt,text_sha256) VALUES
  ('1993035447665410308','monad','2025-11-24T19:14:14+00:00','2026-11-30T06:13:49+00:00','https://x.com/monad/status/1993035447665410308','MON is listed on these exchanges, more coming soon:','42f4b2f1356fd9544eec0b17002cb0a9328b068eaaf8d53edc13eb322451ee4f'),
  ('2013988153888055806','category_xyz','2026-01-21T14:52:48+00:00','2026-11-30T06:13:49+00:00','https://x.com/category_xyz/status/2013988153888055806','Category Labs may, from time to time, purchase up to $30 million of MON tokens on the open','16524e87d525b61fb9fba52c652f651e315155a62a50acfbc3ac5e7f2943246b'),
  ('2018354399010042242','monad','2026-02-02T16:02:42+00:00','2026-11-30T06:13:49+00:00','https://x.com/monad/status/2018354399010042242','🦞 Moltiverse Hackathon 🦞 A 2-week sprint with $200k in prizes Brought to you by @monad | @naddotfun','7d6a68926644a61b3d45d371476366a1e12758b456bec93db5eebafd66c6d4f9'),
  ('2049602286159106223','category_xyz','2026-04-29T21:30:39+00:00','2026-11-30T06:13:49+00:00','https://x.com/category_xyz/status/2049602286159106223','Update to the announcement below: Category Labs is expanding the potential open-market purchase authorization up to $80 million','3af7c9d3802c7a6595c204490f660e604497a412d632c37dd05323554cd42592'),
  ('2124042580409397704','papabun','2026-11-21T07:29:48+00:00','2026-11-30T06:13:49+00:00','https://x.com/papabun/status/2124042580409397704','if you have a positive long term @monad $MON thesis, the best time to make your bid on','423b2538003ec66af30d4a9bd875d71c9190cd34f05d8651ff7ec8b55bc80be7'),
  ('2124277203726713306','MonkeHQ','2026-11-21T23:02:07+00:00','2026-11-30T06:13:49+00:00','https://x.com/MonkeHQ/status/2124277203726713306','16B $MON UNLOCKS. THE HEADLINE IS NOT THE WHOLE STORY Rare are those who did not see that','8148c11aaeb41d4fd601ddf6212db18f15b6a4f1e8bb323c0c143b41efa86b11'),
  ('2125141989880414619','keoneHD','2026-11-24T08:18:28+00:00','2026-11-30T06:13:49+00:00','https://x.com/keoneHD/status/2125141989880414619','https://x.com/i/article/2125131748820344832','ac072c288e5825bc6027126d098d0e1387e661356168a554b99e2420b507cfd8'),
  ('2125165077653536922','thaiha_nhth','2026-11-24T09:50:12+00:00','2026-11-30T06:13:49+00:00','https://x.com/thaiha_nhth/status/2125165077653536922','Anyone using Monad? This one''s for you 💜 @zerion now supports Monad DeFi positions, so we can see','49b69b23ca9a06176c89411a2c674b7feb3e67aac241be12511ea0617217fad7'),
  ('2125306632372731931','eyobnad','2026-11-24T19:12:42+00:00','2026-11-30T06:13:49+00:00','https://x.com/eyobnad/status/2125306632372731931','$MON around $0.0098 looks like a huge long-term opportunity. Wish I had capital to invest, but the team','dba431cdf3dda4bde8d98c50b7799eda3317886fd47d5e1ac82ef9b7db8a4909'),
  ('2127258267730792719','whitesocks256','2026-11-30T04:27:48+00:00','2026-11-30T06:13:49+00:00','https://x.com/whitesocks256/status/2127258267730792719','If you came into Web3 to run an L1 chain as a business, I believe you should care','15e3443b0e127d5d452569f27c80b42462e1d169c714a7a79053b5e94cf42ea8'),
  ('2127260651768668406','_jhunsaker','2026-11-30T04:37:16+00:00','2026-11-30T06:13:49+00:00','https://x.com/_jhunsaker/status/2127260651768668406','I don''t know much about what financial regulations are in South Korea, but from what I do know','de16a80a633bcab61346caadb34d39a057e32a9d28fc756e2977c2a39364159b')
ON CONFLICT (post_id) DO NOTHING;

CREATE TABLE IF NOT EXISTS submissions (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  author_id bigint NOT NULL,
  kind text NOT NULL CHECK (kind IN ('creator', 'evidence')),
  handle text NOT NULL DEFAULT '',
  source_url text NOT NULL,
  details text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  public_title text,
  public_summary text,
  created_at timestamptz NOT NULL DEFAULT now(),
  reviewed_at timestamptz,
  UNIQUE (author_id, kind, source_url),
  CHECK (status <> 'approved' OR (public_title IS NOT NULL AND public_summary IS NOT NULL))
);

CREATE INDEX IF NOT EXISTS submissions_status_id ON submissions (status, id DESC);

CREATE TABLE IF NOT EXISTS votes (
  submission_id bigint REFERENCES submissions(id) ON DELETE CASCADE,
  voter_id bigint,
  choice smallint NOT NULL CHECK (choice IN (-1, 1)),
  PRIMARY KEY (submission_id, voter_id)
);

CREATE TABLE IF NOT EXISTS daily_limits (
  day date NOT NULL,
  account_id bigint NOT NULL,
  action text NOT NULL,
  used integer NOT NULL DEFAULT 1,
  PRIMARY KEY (day, account_id, action)
);

ALTER TABLE submissions ALTER COLUMN author_id DROP NOT NULL;
ALTER TABLE submissions ADD COLUMN IF NOT EXISTS dedupe_key text;
CREATE UNIQUE INDEX IF NOT EXISTS submissions_dedupe_key ON submissions (dedupe_key);

CREATE TABLE IF NOT EXISTS submission_limits (
  day date NOT NULL,
  visitor text NOT NULL,
  used integer NOT NULL DEFAULT 1,
  PRIMARY KEY (day, visitor)
);

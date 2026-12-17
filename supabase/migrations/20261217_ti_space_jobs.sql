CREATE TABLE ti_space_jobs (
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  external_id bigint NOT NULL,
  role text NOT NULL,
  company text NOT NULL,
  link text NOT NULL,
  published_on date NOT NULL,
  imported_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, external_id)
);

CREATE INDEX ti_space_jobs_user_published ON ti_space_jobs (user_id, published_on DESC);

ALTER TABLE ti_space_jobs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users read their TI Space jobs" ON ti_space_jobs
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users import their TI Space jobs" ON ti_space_jobs
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users update their TI Space jobs" ON ti_space_jobs
  FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

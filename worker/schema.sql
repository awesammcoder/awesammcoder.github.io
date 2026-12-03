-- Spend per UTC day, used for the daily and monthly caps.
CREATE TABLE IF NOT EXISTS usage_day (
  day TEXT PRIMARY KEY,          -- YYYY-MM-DD (UTC)
  cost_usd REAL NOT NULL DEFAULT 0,
  requests INTEGER NOT NULL DEFAULT 0,
  input_tokens INTEGER NOT NULL DEFAULT 0,
  output_tokens INTEGER NOT NULL DEFAULT 0
);

-- Requests per visitor per hour. The key is a salted hash of the IP; the IP itself is never stored.
CREATE TABLE IF NOT EXISTS visitor_hour (
  key TEXT PRIMARY KEY,          -- YYYY-MM-DDTHH|sha256(salt|ip)
  count INTEGER NOT NULL DEFAULT 0
);

-- What visitors ask, with emails and phone numbers removed. No answers, no IPs.
CREATE TABLE IF NOT EXISTS questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ts TEXT NOT NULL,
  mode TEXT NOT NULL,            -- demo | about
  business TEXT,                 -- real-estate | clinics | trades (demo mode)
  lang TEXT,
  text TEXT NOT NULL
);

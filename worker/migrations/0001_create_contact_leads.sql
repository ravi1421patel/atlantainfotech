CREATE TABLE IF NOT EXISTS contact_leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL COLLATE NOCASE,
  work_email TEXT NOT NULL COLLATE NOCASE,
  phone TEXT NOT NULL DEFAULT '',
  company TEXT NOT NULL DEFAULT '' COLLATE NOCASE,
  service TEXT NOT NULL,
  project_description TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE (name, work_email, phone, company, service, project_description)
);

CREATE INDEX IF NOT EXISTS idx_contact_leads_created_at
ON contact_leads (created_at DESC);

CREATE TABLE IF NOT EXISTS contact_inquiries (
    id UUID PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(255) NOT NULL,
    business_name VARCHAR(160),
    project_type VARCHAR(80) NOT NULL,
    budget VARCHAR(80) NOT NULL,
    description TEXT NOT NULL,
    client_ip VARCHAR(64),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contact_inquiries_created_at
    ON contact_inquiries (created_at DESC);

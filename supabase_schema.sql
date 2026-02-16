-- WebTurex Database Schema

-- Services Table
CREATE TABLE IF NOT EXISTS services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    subtitle TEXT,
    description TEXT,
    min_price DECIMAL(10, 2),
    max_price DECIMAL(10, 2),
    youtube_video_link TEXT,
    example_website_link TEXT,
    category TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Portfolio Table
CREATE TABLE IF NOT EXISTS portfolio (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    category TEXT REFERENCES services(category) ON DELETE SET NULL, -- Note: This assumes category in services is unique or we use a service_id
    technology TEXT[],
    image TEXT,
    live_view_link TEXT,
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Note: Improved Portfolio -> Service relation (using service_id is better)
-- ALTER TABLE portfolio DROP COLUMN category;
-- ALTER TABLE portfolio ADD COLUMN service_id UUID REFERENCES services(id) ON DELETE SET NULL;

-- Contact Requests Table
CREATE TABLE IF NOT EXISTS contact_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    service_name TEXT,
    budget DECIMAL(10, 2),
    message TEXT,
    status TEXT DEFAULT 'pending', -- pending, contacted, completed, cancelled
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS Policies (Basic version - for Admin to manage and public to view/submit)
-- Enable RLS
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;

-- Public READ for services and portfolio
CREATE POLICY "Public Services Read" ON services FOR SELECT USING (true);
CREATE POLICY "Public Portfolio Read" ON portfolio FOR SELECT USING (true);

-- Public INSERT for contact_requests
CREATE POLICY "Public Contact Insert" ON contact_requests FOR INSERT WITH CHECK (true);

-- Admin policies (requires auth)
-- These will be handled by Supabase Auth and roles, for now just placeholders
-- CREATE POLICY "Admin Services Manage" ON services FOR ALL USING (auth.role() = 'authenticated');
-- CREATE POLICY "Admin Portfolio Manage" ON portfolio FOR ALL USING (auth.role() = 'authenticated');
-- CREATE POLICY "Admin Contact Read" ON contact_requests FOR SELECT USING (auth.role() = 'authenticated');

-- WebTurex Database Schema Fix

-- 1. Create Services Table
CREATE TABLE IF NOT EXISTS services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    subtitle TEXT,
    description TEXT,
    min_price DECIMAL,
    max_price DECIMAL,
    category TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Create Portfolio Table
CREATE TABLE IF NOT EXISTS portfolio (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL,
    technology TEXT[], -- Array of strings
    image TEXT,
    live_view_link TEXT,
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Create Contact Requests Table
CREATE TABLE IF NOT EXISTS contact_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    service_name TEXT,
    budget DECIMAL,
    message TEXT,
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;

-- 5. Create Public Access Policies
-- Everyone can read services and portfolio
CREATE POLICY "Allow Public Select Services" ON services FOR SELECT USING (true);
CREATE POLICY "Allow Public Select Portfolio" ON portfolio FOR SELECT USING (true);

-- Everyone can insert contact requests
CREATE POLICY "Allow Public Insert Contact Requests" ON contact_requests FOR INSERT WITH CHECK (true);

-- Allow Public (or Admin) to insert into services/portfolio for now
-- Note: In production, you'd restrict this to authenticated users
CREATE POLICY "Allow All Manage Services" ON services FOR ALL USING (true);
CREATE POLICY "Allow All Manage Portfolio" ON portfolio FOR ALL USING (true);
CREATE POLICY "Allow All Manage Contact Requests" ON contact_requests FOR ALL USING (true);

-- WebTurex Database Schema Fix & Sample Data

-- Drop existing if needed (Optional: uncomment if you want to reset)
-- DROP TABLE IF EXISTS portfolio;
-- DROP TABLE IF EXISTS services;
-- DROP TABLE IF EXISTS contact_requests;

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
DROP POLICY IF EXISTS "Allow Public Select Services" ON services;
CREATE POLICY "Allow Public Select Services" ON services FOR SELECT USING (true);

DROP POLICY IF EXISTS "Allow Public Select Portfolio" ON portfolio;
CREATE POLICY "Allow Public Select Portfolio" ON portfolio FOR SELECT USING (true);

-- Everyone can insert contact requests
DROP POLICY IF EXISTS "Allow Public Insert Contact Requests" ON contact_requests;
CREATE POLICY "Allow Public Insert Contact Requests" ON contact_requests FOR INSERT WITH CHECK (true);

-- Allow All (Admin access)
DROP POLICY IF EXISTS "Allow All Manage Services" ON services;
CREATE POLICY "Allow All Manage Services" ON services FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow All Manage Portfolio" ON portfolio;
CREATE POLICY "Allow All Manage Portfolio" ON portfolio FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow All Manage Contact Requests" ON contact_requests;
CREATE POLICY "Allow All Manage Contact Requests" ON contact_requests FOR ALL USING (true) WITH CHECK (true);

-- 6. Insert Sample Data (Optional)
INSERT INTO services (name, subtitle, description, min_price, category) VALUES 
('WordPress Ecommerce', 'প্রফেশনাল শপ', 'WooCommerce ব্যবহার করে শক্তিশালী ই-কমার্স ওয়েবসাইট।', 15000, 'WordPress'),
('Shopify Ecommerce', 'গ্লোবাল স্ট্যান্ডার্ড', 'শপিফাই এর মাধ্যমে হাই-কনভার্টিং ল্যান্ডিং পেজ।', 20000, 'Shopify');

INSERT INTO portfolio (name, category, technology, image, live_view_link) VALUES 
('Luxury Fashion Store', 'WordPress', ARRAY['WooCommerce', 'Elementor'], 'https://images.unsplash.com/photo-1441986300917-64674bd600d8', 'https://example.com'),
('Gadget Mart BD', 'Shopify', ARRAY['Liquid', 'Shopify'], 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da', 'https://example.com');


-- Create leads table for chatbot and form submissions
CREATE TABLE public.leads (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    service_needed TEXT,
    project_location TEXT,
    message TEXT,
    source TEXT DEFAULT 'chatbot',
    status TEXT DEFAULT 'new',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create projects table for portfolio
CREATE TABLE public.projects (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    type TEXT NOT NULL,
    location TEXT NOT NULL,
    description TEXT,
    image_url TEXT,
    status TEXT DEFAULT 'completed',
    featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create testimonials table
CREATE TABLE public.testimonials (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    location TEXT NOT NULL,
    content TEXT NOT NULL,
    rating INTEGER DEFAULT 5,
    featured BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create contact_submissions table
CREATE TABLE public.contact_submissions (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    subject TEXT,
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security on all tables
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- Public read access for projects and testimonials (website visitors can view)
CREATE POLICY "Anyone can view projects" 
ON public.projects 
FOR SELECT 
USING (true);

CREATE POLICY "Anyone can view testimonials" 
ON public.testimonials 
FOR SELECT 
USING (true);

-- Public insert access for leads and contact submissions (visitors can submit)
CREATE POLICY "Anyone can submit leads" 
ON public.leads 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can submit contact forms" 
ON public.contact_submissions 
FOR INSERT 
WITH CHECK (true);

-- Insert dummy projects data
INSERT INTO public.projects (name, type, location, description, featured, status) VALUES
('Shree Residency', 'Residential Apartments', 'Ujjain', 'A modern residential apartment project offering premium living spaces with quality construction and contemporary amenities.', true, 'completed'),
('Mahakal Plaza', 'Commercial Complex', 'Ujjain', 'A well-planned commercial plaza with shops and offices in a prime location near Mahakal Temple.', true, 'completed'),
('Green View Villas', 'Luxury Villas', 'Ujjain', 'Independent luxury villas with modern design, landscaped gardens, and superior construction quality.', true, 'completed'),
('Sunrise Heights', 'Residential Apartments', 'Ujjain', 'Premium 2 & 3 BHK apartments with modern amenities and excellent connectivity.', false, 'ongoing');

-- Insert dummy testimonials data
INSERT INTO public.testimonials (name, location, content, rating, featured) VALUES
('Rajesh Verma', 'Ujjain', 'ASM Construction ne hamara ghar time par complete kiya. Quality bahut acchi hai aur team ka behaviour professional tha. Highly recommended!', 5, true),
('Pooja Sharma', 'Ujjain', 'Commercial project ke liye ASM Construction ko hire kiya. Transparent pricing aur excellent work. Very satisfied with the results.', 5, true),
('Imran Khan', 'Ujjain', 'Shadab Shaikh personally site par visit karte rahe. Highly recommended builder in Ujjain. Quality materials and timely delivery.', 5, true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for leads table
CREATE TRIGGER update_leads_updated_at
BEFORE UPDATE ON public.leads
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

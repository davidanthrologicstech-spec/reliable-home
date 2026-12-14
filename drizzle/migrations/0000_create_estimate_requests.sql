CREATE TABLE public.estimate_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 1 AND 120),
  phone text NOT NULL CHECK (char_length(phone) BETWEEN 7 AND 30),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 200),
  service text NOT NULL CHECK (char_length(service) <= 80),
  details text NOT NULL CHECK (char_length(details) BETWEEN 1 AND 3000),
  contact_method text NOT NULL CHECK (contact_method IN ('Phone','Email','Text')),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.estimate_requests TO anon, authenticated;
GRANT ALL ON public.estimate_requests TO service_role;
ALTER TABLE public.estimate_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit an estimate request" ON public.estimate_requests FOR INSERT TO anon, authenticated WITH CHECK (true);
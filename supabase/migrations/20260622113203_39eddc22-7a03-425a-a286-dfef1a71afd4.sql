
-- =========================
-- DOCTORS
-- =========================
CREATE TABLE public.doctors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  department_slug text NOT NULL,
  specialization text NOT NULL,
  bio text,
  photo_url text,
  consultation_fee numeric(10,2) NOT NULL DEFAULT 800,
  languages text[] NOT NULL DEFAULT ARRAY['en','bn'],
  years_experience int NOT NULL DEFAULT 5,
  rating numeric(2,1) NOT NULL DEFAULT 4.8,
  available boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.doctors TO anon, authenticated;
GRANT ALL ON public.doctors TO service_role;
ALTER TABLE public.doctors ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Doctors public read" ON public.doctors FOR SELECT USING (true);
CREATE POLICY "Admin/staff manage doctors" ON public.doctors FOR ALL TO authenticated
  USING (has_role(auth.uid(),'admin') OR has_role(auth.uid(),'staff'))
  WITH CHECK (has_role(auth.uid(),'admin') OR has_role(auth.uid(),'staff'));
CREATE TRIGGER trg_doctors_updated BEFORE UPDATE ON public.doctors FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- =========================
-- DOCTOR SCHEDULES
-- =========================
CREATE TABLE public.doctor_schedules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  doctor_id uuid NOT NULL REFERENCES public.doctors(id) ON DELETE CASCADE,
  weekday smallint NOT NULL CHECK (weekday BETWEEN 0 AND 6),
  start_time time NOT NULL,
  end_time time NOT NULL,
  slot_minutes int NOT NULL DEFAULT 20,
  mode text NOT NULL DEFAULT 'in_person',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.doctor_schedules TO anon, authenticated;
GRANT ALL ON public.doctor_schedules TO service_role;
ALTER TABLE public.doctor_schedules ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Schedules public read" ON public.doctor_schedules FOR SELECT USING (true);
CREATE POLICY "Admin/staff manage schedules" ON public.doctor_schedules FOR ALL TO authenticated
  USING (has_role(auth.uid(),'admin') OR has_role(auth.uid(),'staff'))
  WITH CHECK (has_role(auth.uid(),'admin') OR has_role(auth.uid(),'staff'));

-- =========================
-- APPOINTMENTS extensions
-- =========================
ALTER TABLE public.appointments ADD COLUMN IF NOT EXISTS email text;
ALTER TABLE public.appointments ADD COLUMN IF NOT EXISTS confirmation_sent_at timestamptz;
ALTER TABLE public.appointments ADD COLUMN IF NOT EXISTS reminder_sent_at timestamptz;

-- =========================
-- PHARMACY PRODUCTS
-- =========================
CREATE TABLE public.pharmacy_products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  brand text,
  category text NOT NULL,
  price numeric(10,2) NOT NULL,
  stock int NOT NULL DEFAULT 100,
  requires_prescription boolean NOT NULL DEFAULT false,
  image_url text,
  description text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.pharmacy_products TO anon, authenticated;
GRANT ALL ON public.pharmacy_products TO service_role;
ALTER TABLE public.pharmacy_products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Products public read" ON public.pharmacy_products FOR SELECT USING (true);
CREATE POLICY "Admin/staff manage products" ON public.pharmacy_products FOR ALL TO authenticated
  USING (has_role(auth.uid(),'admin') OR has_role(auth.uid(),'staff'))
  WITH CHECK (has_role(auth.uid(),'admin') OR has_role(auth.uid(),'staff'));
CREATE TRIGGER trg_products_updated BEFORE UPDATE ON public.pharmacy_products FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- =========================
-- PHARMACY ORDERS
-- =========================
CREATE TABLE public.pharmacy_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  payment_status text NOT NULL DEFAULT 'unpaid',
  tracking_status text NOT NULL DEFAULT 'pending',
  subtotal numeric(10,2) NOT NULL,
  delivery_fee numeric(10,2) NOT NULL DEFAULT 60,
  total numeric(10,2) NOT NULL,
  address text NOT NULL,
  phone text NOT NULL,
  notes text,
  stripe_session_id text,
  order_code text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.pharmacy_orders TO authenticated;
GRANT ALL ON public.pharmacy_orders TO service_role;
ALTER TABLE public.pharmacy_orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Patients manage own orders" ON public.pharmacy_orders FOR ALL TO authenticated
  USING (auth.uid() = patient_id OR has_role(auth.uid(),'admin') OR has_role(auth.uid(),'staff'))
  WITH CHECK (auth.uid() = patient_id OR has_role(auth.uid(),'admin') OR has_role(auth.uid(),'staff'));
CREATE TRIGGER trg_orders_updated BEFORE UPDATE ON public.pharmacy_orders FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

CREATE TABLE public.pharmacy_order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.pharmacy_orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES public.pharmacy_products(id) ON DELETE SET NULL,
  name text NOT NULL,
  qty int NOT NULL,
  unit_price numeric(10,2) NOT NULL
);
GRANT SELECT, INSERT ON public.pharmacy_order_items TO authenticated;
GRANT ALL ON public.pharmacy_order_items TO service_role;
ALTER TABLE public.pharmacy_order_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Order items via parent" ON public.pharmacy_order_items FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.pharmacy_orders o WHERE o.id = order_id
    AND (o.patient_id = auth.uid() OR has_role(auth.uid(),'admin') OR has_role(auth.uid(),'staff'))))
  WITH CHECK (EXISTS (SELECT 1 FROM public.pharmacy_orders o WHERE o.id = order_id
    AND (o.patient_id = auth.uid() OR has_role(auth.uid(),'admin') OR has_role(auth.uid(),'staff'))));

-- =========================
-- LAB REPORTS
-- =========================
CREATE TABLE public.lab_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid NOT NULL,
  title text NOT NULL,
  report_date date NOT NULL DEFAULT CURRENT_DATE,
  lab_name text,
  file_url text,
  ai_summary text,
  ai_explanation text,
  ai_status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.lab_reports TO authenticated;
GRANT ALL ON public.lab_reports TO service_role;
ALTER TABLE public.lab_reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Patients manage own lab reports" ON public.lab_reports FOR ALL TO authenticated
  USING (auth.uid() = patient_id OR has_role(auth.uid(),'admin') OR has_role(auth.uid(),'staff') OR has_role(auth.uid(),'doctor'))
  WITH CHECK (auth.uid() = patient_id OR has_role(auth.uid(),'admin') OR has_role(auth.uid(),'staff'));
CREATE TRIGGER trg_lab_reports_updated BEFORE UPDATE ON public.lab_reports FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

CREATE TABLE public.lab_values (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  report_id uuid NOT NULL REFERENCES public.lab_reports(id) ON DELETE CASCADE,
  marker text NOT NULL,
  value numeric NOT NULL,
  unit text,
  reference_low numeric,
  reference_high numeric,
  status text NOT NULL DEFAULT 'normal',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.lab_values TO authenticated;
GRANT ALL ON public.lab_values TO service_role;
ALTER TABLE public.lab_values ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Lab values via report" ON public.lab_values FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM public.lab_reports r WHERE r.id = report_id
    AND (r.patient_id = auth.uid() OR has_role(auth.uid(),'admin') OR has_role(auth.uid(),'staff') OR has_role(auth.uid(),'doctor'))))
  WITH CHECK (EXISTS (SELECT 1 FROM public.lab_reports r WHERE r.id = report_id
    AND (r.patient_id = auth.uid() OR has_role(auth.uid(),'admin') OR has_role(auth.uid(),'staff'))));

-- =========================
-- TELEMEDICINE VISITS
-- =========================
CREATE TABLE public.telemedicine_visits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  appointment_id uuid REFERENCES public.appointments(id) ON DELETE SET NULL,
  patient_id uuid NOT NULL,
  doctor_slug text NOT NULL,
  room_name text NOT NULL,
  status text NOT NULL DEFAULT 'scheduled',
  scheduled_at timestamptz NOT NULL,
  started_at timestamptz,
  ended_at timestamptz,
  questionnaire jsonb,
  prescription jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.telemedicine_visits TO authenticated;
GRANT ALL ON public.telemedicine_visits TO service_role;
ALTER TABLE public.telemedicine_visits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visits patient/doctor/staff" ON public.telemedicine_visits FOR ALL TO authenticated
  USING (auth.uid() = patient_id OR has_role(auth.uid(),'doctor') OR has_role(auth.uid(),'staff') OR has_role(auth.uid(),'admin'))
  WITH CHECK (auth.uid() = patient_id OR has_role(auth.uid(),'doctor') OR has_role(auth.uid(),'staff') OR has_role(auth.uid(),'admin'));
CREATE TRIGGER trg_visits_updated BEFORE UPDATE ON public.telemedicine_visits FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- Add doctor role to enum if missing
DO $$ BEGIN
  ALTER TYPE app_role ADD VALUE IF NOT EXISTS 'doctor';
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- =========================
-- SEED: DOCTORS
-- =========================
INSERT INTO public.doctors (slug, name, department_slug, specialization, bio, consultation_fee, years_experience, photo_url) VALUES
('dr-rahim-uddin','Dr. Rahim Uddin','cardiology','Interventional Cardiologist','Specialist in coronary angioplasty and heart failure care with 18+ years of experience.',1500,18,null),
('dr-nasrin-akter','Dr. Nasrin Akter','cardiology','Pediatric Cardiologist','Focused on congenital heart conditions and fetal echocardiography.',1400,12,null),
('dr-mahbub-alam','Dr. Mahbub Alam','neurology','Neurologist & Stroke Specialist','Stroke unit lead; movement disorders and epilepsy.',1600,15,null),
('dr-shahnaz-parveen','Dr. Shahnaz Parveen','gynecology','Obstetrics & Gynecology','High-risk pregnancy and laparoscopic gynae surgery.',1200,14,null),
('dr-arif-hossain','Dr. Arif Hossain','orthopedics','Orthopedic Surgeon','Joint replacement and sports injury rehabilitation.',1300,16,null),
('dr-tania-rahman','Dr. Tania Rahman','pediatrics','Pediatrician & Neonatologist','NICU, vaccinations, growth & development.',1000,10,null),
('dr-mizanur-rahman','Dr. Mizanur Rahman','general-medicine','Internal Medicine','Diabetes, hypertension, general health check-ups.',900,20,null),
('dr-farzana-haque','Dr. Farzana Haque','dermatology','Dermatologist','Acne, eczema, cosmetic dermatology and laser.',1100,9,null),
('dr-kamrul-islam','Dr. Kamrul Islam','ent','ENT Surgeon','Sinus surgery, hearing loss, pediatric ENT.',1100,13,null),
('dr-sumaiya-jahan','Dr. Sumaiya Jahan','psychiatry','Psychiatrist','Anxiety, depression, addiction and CBT.',1500,11,null),
('dr-ashraf-uddin','Dr. Ashraf Uddin','urology','Urologist','Kidney stones, prostate, minimally invasive surgery.',1400,17,null),
('dr-nahid-sultana','Dr. Nahid Sultana','dental','Dental Surgeon','Implants, root canal, smile design.',800,8,null);

-- Schedules: Sat–Thu (Bangladesh week), 09:00–17:00, 20-min slots
INSERT INTO public.doctor_schedules (doctor_id, weekday, start_time, end_time, slot_minutes, mode)
SELECT d.id, wd, TIME '09:00', TIME '17:00', 20, 'in_person'
FROM public.doctors d CROSS JOIN generate_series(0,4) AS wd
UNION ALL
SELECT d.id, 6, TIME '10:00', TIME '14:00', 20, 'in_person'
FROM public.doctors d;

-- =========================
-- SEED: PHARMACY PRODUCTS
-- =========================
INSERT INTO public.pharmacy_products (slug, name, brand, category, price, stock, requires_prescription, description) VALUES
('paracetamol-500','Paracetamol 500mg (10 tabs)','Square','Pain Relief',25,500,false,'For fever and mild to moderate pain.'),
('napa-extra','Napa Extra (10 tabs)','Beximco','Pain Relief',35,400,false,'Paracetamol + Caffeine for stronger relief.'),
('ace-650','Ace 650mg (10 tabs)','Square','Pain Relief',45,300,false,'Extended strength paracetamol.'),
('ibuprofen-400','Ibuprofen 400mg (10 tabs)','ACI','Pain Relief',60,250,false,'Anti-inflammatory pain relief.'),
('omeprazole-20','Omeprazole 20mg (10 caps)','Renata','Digestive',80,200,false,'For acidity and ulcers.'),
('antacid-syrup','Antacid Plus Syrup 200ml','Square','Digestive',95,150,false,'Quick acidity relief.'),
('ors-saline','ORS Saline (sachet)','Acme','Digestive',8,1000,false,'Oral rehydration salts.'),
('multivitamin','Multivitamin Daily (30 tabs)','GSK','Vitamins',420,180,false,'Daily essential vitamins.'),
('vitamin-d3','Vitamin D3 2000 IU (30 caps)','Renata','Vitamins',350,160,false,'Bone health and immunity.'),
('vitamin-c-1000','Vitamin C 1000mg (20 tabs)','ACI','Vitamins',180,220,false,'Immunity support.'),
('calcium-d','Calcium + D3 (30 tabs)','Square','Vitamins',280,140,false,'Bone strength supplement.'),
('zinc-50','Zinc 50mg (30 tabs)','Beximco','Vitamins',220,130,false,'Immune and skin health.'),
('cetrizine-10','Cetrizine 10mg (10 tabs)','Eskayef','Allergy',40,300,false,'Antihistamine for allergies.'),
('loratadine-10','Loratadine 10mg (10 tabs)','Square','Allergy',55,200,false,'Non-drowsy antihistamine.'),
('cough-syrup','Tussica Cough Syrup 100ml','Beximco','Cold & Flu',110,180,false,'Soothes dry cough.'),
('throat-lozenge','Strepsils Lozenges (24 pcs)','Reckitt','Cold & Flu',180,260,false,'Sore throat relief.'),
('vicks-vaporub','Vicks VapoRub 25g','P&G','Cold & Flu',150,200,false,'Topical chest rub.'),
('amoxicillin-500','Amoxicillin 500mg (10 caps)','Square','Antibiotic',120,100,true,'Bacterial infection (Rx).'),
('azithromycin-500','Azithromycin 500mg (3 tabs)','Renata','Antibiotic',180,90,true,'Bacterial infection (Rx).'),
('metformin-500','Metformin 500mg (30 tabs)','Eskayef','Diabetes',95,150,true,'Type 2 diabetes (Rx).'),
('amlodipine-5','Amlodipine 5mg (30 tabs)','Square','Heart',110,140,true,'Blood pressure (Rx).'),
('losartan-50','Losartan 50mg (30 tabs)','ACI','Heart',150,120,true,'Blood pressure (Rx).'),
('hand-sanitizer','Hand Sanitizer 500ml','Savlon','Personal Care',220,300,false,'70% alcohol sanitizer.'),
('digital-thermometer','Digital Thermometer','Omron','Devices',450,80,false,'Fast accurate readings.');

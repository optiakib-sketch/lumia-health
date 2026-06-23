
-- 1) Link doctors to auth users (optional)
ALTER TABLE public.doctors ADD COLUMN IF NOT EXISTS user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS doctors_user_id_idx ON public.doctors(user_id);

-- Helper to resolve current user's doctor slug
CREATE OR REPLACE FUNCTION public.current_doctor_slug()
RETURNS text
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT slug FROM public.doctors WHERE user_id = auth.uid() LIMIT 1 $$;

-- 2) Replace telemedicine_visits policy to scope doctor access
DROP POLICY IF EXISTS "Visits patient/doctor/staff" ON public.telemedicine_visits;
CREATE POLICY "Visits patient or assigned doctor or staff"
ON public.telemedicine_visits
FOR ALL TO authenticated
USING (
  auth.uid() = patient_id
  OR has_role(auth.uid(), 'admin'::app_role)
  OR has_role(auth.uid(), 'staff'::app_role)
  OR (has_role(auth.uid(), 'doctor'::app_role) AND doctor_slug = public.current_doctor_slug())
)
WITH CHECK (
  auth.uid() = patient_id
  OR has_role(auth.uid(), 'admin'::app_role)
  OR has_role(auth.uid(), 'staff'::app_role)
  OR (has_role(auth.uid(), 'doctor'::app_role) AND doctor_slug = public.current_doctor_slug())
);

-- 3) Appointments: split policies so staff is read-only, modifications limited to patient/admin
DROP POLICY IF EXISTS "Patients manage own appointments" ON public.appointments;

CREATE POLICY "Appointments read patient/staff/admin"
ON public.appointments
FOR SELECT TO authenticated
USING (
  auth.uid() = patient_id
  OR has_role(auth.uid(), 'admin'::app_role)
  OR has_role(auth.uid(), 'staff'::app_role)
);

CREATE POLICY "Appointments insert by patient or admin"
ON public.appointments
FOR INSERT TO authenticated
WITH CHECK (
  auth.uid() = patient_id
  OR has_role(auth.uid(), 'admin'::app_role)
);

CREATE POLICY "Appointments update by patient or admin"
ON public.appointments
FOR UPDATE TO authenticated
USING (auth.uid() = patient_id OR has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (auth.uid() = patient_id OR has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Appointments delete by patient or admin"
ON public.appointments
FOR DELETE TO authenticated
USING (auth.uid() = patient_id OR has_role(auth.uid(), 'admin'::app_role));

-- 4) user_roles: explicit admin-only write policies (defense in depth)
CREATE POLICY "Only admins insert roles"
ON public.user_roles
FOR INSERT TO authenticated
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Only admins update roles"
ON public.user_roles
FOR UPDATE TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Only admins delete roles"
ON public.user_roles
FOR DELETE TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

-- 5) Storage RLS for lab-reports and prescriptions (path: <auth.uid()>/...)
CREATE POLICY "lab-reports owner read"
ON storage.objects FOR SELECT TO authenticated
USING (
  bucket_id = 'lab-reports'
  AND (auth.uid()::text = (storage.foldername(name))[1]
       OR has_role(auth.uid(), 'admin'::app_role)
       OR has_role(auth.uid(), 'staff'::app_role))
);

CREATE POLICY "lab-reports owner insert"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'lab-reports'
  AND auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "lab-reports owner update"
ON storage.objects FOR UPDATE TO authenticated
USING (
  bucket_id = 'lab-reports'
  AND auth.uid()::text = (storage.foldername(name))[1]
)
WITH CHECK (
  bucket_id = 'lab-reports'
  AND auth.uid()::text = (storage.foldername(name))[1]
);

CREATE POLICY "lab-reports owner delete"
ON storage.objects FOR DELETE TO authenticated
USING (
  bucket_id = 'lab-reports'
  AND (auth.uid()::text = (storage.foldername(name))[1]
       OR has_role(auth.uid(), 'admin'::app_role))
);

CREATE POLICY "prescriptions owner read"
ON storage.objects FOR SELECT TO authenticated
USING (
  bucket_id = 'prescriptions'
  AND (auth.uid()::text = (storage.foldername(name))[1]
       OR has_role(auth.uid(), 'admin'::app_role)
       OR has_role(auth.uid(), 'staff'::app_role)
       OR has_role(auth.uid(), 'doctor'::app_role))
);

CREATE POLICY "prescriptions staff/doctor insert"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'prescriptions'
  AND (has_role(auth.uid(), 'admin'::app_role)
       OR has_role(auth.uid(), 'staff'::app_role)
       OR has_role(auth.uid(), 'doctor'::app_role))
);

CREATE POLICY "prescriptions staff update"
ON storage.objects FOR UPDATE TO authenticated
USING (
  bucket_id = 'prescriptions'
  AND (has_role(auth.uid(), 'admin'::app_role)
       OR has_role(auth.uid(), 'staff'::app_role))
)
WITH CHECK (
  bucket_id = 'prescriptions'
  AND (has_role(auth.uid(), 'admin'::app_role)
       OR has_role(auth.uid(), 'staff'::app_role))
);

CREATE POLICY "prescriptions admin delete"
ON storage.objects FOR DELETE TO authenticated
USING (
  bucket_id = 'prescriptions'
  AND has_role(auth.uid(), 'admin'::app_role)
);

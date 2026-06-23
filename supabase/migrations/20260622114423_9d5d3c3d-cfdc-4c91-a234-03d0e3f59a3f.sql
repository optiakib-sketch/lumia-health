
REVOKE EXECUTE ON FUNCTION public.current_doctor_slug() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.current_doctor_slug() TO authenticated, service_role;

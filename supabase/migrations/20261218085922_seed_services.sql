INSERT INTO public.services (
  name,
  slug,
  is_active,
  display_order
)
VALUES
  ('Identity Service', 'identity', true, 1),
  ('Academic Service', 'academic', true, 2),
  ('Enrollment Service', 'enrollment', true, 3),
  ('Scheduling Service', 'scheduling', true, 4),
  ('Education Records Service', 'education-records', true, 5),
  ('Academic Requests Service', 'academic-requests', true, 6),
  ('Student Finance Service', 'student-finance', true, 7)
ON CONFLICT (slug) DO NOTHING;
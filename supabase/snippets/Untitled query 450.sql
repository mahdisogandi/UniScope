UPDATE public.team_lead_credentials
SET
  is_active = false,
  revoked_at = now(),
  auth_user_id = NULL
WHERE service_id = (
  SELECT id
  FROM public.services
  WHERE slug = 'identity'
)
AND is_active = true;
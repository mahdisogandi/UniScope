SELECT
  id,
  service_id,
  submitted_by,
  submission_data->>'rabbitMqNotes' AS rabbitmq_notes,
  created_at
FROM public.service_submissions
WHERE submitted_by = '4e89c021-841a-4a19-8533-55d94fd8a400';
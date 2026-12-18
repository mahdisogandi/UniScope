SELECT
  version_number,
  created_at,
  submission_data->>'rabbitMqNotes' AS rabbit_mq_notes
FROM public.service_submission_versions
ORDER BY version_number ASC;
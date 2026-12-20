-- The project key a build came through (api_grants.id), or NULL for a person's own: its page says GitHub Actions, a key or who.
ALTER TABLE project_builds ADD COLUMN via TEXT;

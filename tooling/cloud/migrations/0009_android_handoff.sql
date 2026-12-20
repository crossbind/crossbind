-- Stop all legacy dispatch. Keep historical rows for audit.
UPDATE app_jobs SET state='canceled',lease=NULL
WHERE state IN ('queued','running','pending');
CREATE UNIQUE INDEX android_handoff ON app_jobs(project,version)
    WHERE target='handoff' AND state IN ('pending','reviewed');
CREATE TRIGGER handoff_trim AFTER DELETE ON app_versions BEGIN
    UPDATE app_jobs SET state='expired'
        WHERE project=OLD.project AND target='handoff' AND version=OLD.version AND state IN ('pending','reviewed');
END;

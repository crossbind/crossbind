-- Count successful writes inside the same transaction, even across project deletion.
CREATE TABLE studio_usage (
    workspace TEXT NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    day INTEGER NOT NULL,
    revisions INTEGER NOT NULL DEFAULT 0,
    handoffs INTEGER NOT NULL DEFAULT 0,
    downloads INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY(workspace,day)
);
CREATE INDEX studio_usage_day ON studio_usage(day);
CREATE TRIGGER studio_revision_count AFTER INSERT ON app_versions BEGIN
    INSERT INTO studio_usage(workspace,day,revisions)
    SELECT workspace,NEW.created/86400000,1 FROM projects WHERE id=NEW.project
    ON CONFLICT(workspace,day) DO UPDATE SET revisions=revisions+1;
END;
CREATE TRIGGER studio_handoff_count AFTER INSERT ON app_jobs WHEN NEW.target='handoff' BEGIN
    INSERT INTO studio_usage(workspace,day,handoffs)
    SELECT workspace,NEW.created/86400000,1 FROM projects WHERE id=NEW.project
    ON CONFLICT(workspace,day) DO UPDATE SET handoffs=handoffs+1;
END;

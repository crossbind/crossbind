-- Pending browser consent and single-use PKCE codes are separate from account login.
CREATE TABLE studio_requests (
    hash TEXT PRIMARY KEY, client TEXT NOT NULL, challenge TEXT NOT NULL,
    state TEXT NOT NULL, scope TEXT NOT NULL, expires INTEGER NOT NULL
);
CREATE TABLE studio_connections (
    id TEXT PRIMARY KEY, client TEXT NOT NULL, user_id INTEGER NOT NULL, workspace TEXT NOT NULL,
    scope TEXT NOT NULL, code TEXT UNIQUE, challenge TEXT, access_hash TEXT UNIQUE, refresh_hash TEXT UNIQUE,
    access_until INTEGER, expires INTEGER NOT NULL,
    FOREIGN KEY(workspace,user_id) REFERENCES memberships(workspace,user_id) ON DELETE CASCADE
);
CREATE INDEX studio_expiry ON studio_requests(expires);
CREATE INDEX studio_users ON studio_connections(user_id);
CREATE TRIGGER studio_sign_out AFTER UPDATE OF signed_out_at ON users BEGIN
    DELETE FROM studio_connections WHERE user_id=OLD.id;
END;
CREATE TRIGGER studio_role AFTER UPDATE OF role ON memberships BEGIN
    DELETE FROM studio_connections WHERE workspace=OLD.workspace AND user_id=OLD.user_id;
END;

-- A small offline app fits in one row. Source, history and the head compare-and-swap
-- commit together. Never run user scripts on the API host or in the build pipeline.
CREATE TABLE app_versions (
    project TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    version INTEGER NOT NULL, actor INTEGER REFERENCES users(id) ON DELETE SET NULL,
    files TEXT NOT NULL, digest TEXT NOT NULL, created INTEGER NOT NULL,
    PRIMARY KEY(project,version)
);
CREATE TRIGGER app_history AFTER INSERT ON app_versions BEGIN
    DELETE FROM app_versions WHERE project=NEW.project AND version<=NEW.version-30;
END;
CREATE TABLE app_previews (
    hash TEXT PRIMARY KEY, project TEXT NOT NULL UNIQUE, version INTEGER NOT NULL, expires INTEGER NOT NULL,
    FOREIGN KEY(project,version) REFERENCES app_versions(project,version) ON DELETE CASCADE
);
CREATE TABLE app_jobs (
    id TEXT PRIMARY KEY, project TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    actor INTEGER REFERENCES users(id) ON DELETE SET NULL,
    connection TEXT REFERENCES studio_connections(id) ON DELETE SET NULL,
    delegated INTEGER NOT NULL, platform TEXT NOT NULL, version INTEGER NOT NULL, digest TEXT NOT NULL,
    target TEXT NOT NULL, parent TEXT REFERENCES app_jobs(id) ON DELETE CASCADE,
    binding TEXT NOT NULL, build_number INTEGER NOT NULL, artifact TEXT, state TEXT NOT NULL,
    created INTEGER NOT NULL, updated INTEGER NOT NULL, expires INTEGER NOT NULL,
    lease TEXT, approved_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    UNIQUE(parent,target)
);
CREATE INDEX app_queue ON app_jobs(project,platform,state,created);
CREATE UNIQUE INDEX app_build ON app_jobs(project,platform,build_number) WHERE target='build';
CREATE TRIGGER studio_disconnect BEFORE DELETE ON studio_connections BEGIN
    UPDATE app_jobs SET state='canceled' WHERE connection=OLD.id AND state IN ('queued','pending');
END;

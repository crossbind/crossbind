-- Existing user ids, device credentials and personal preview capabilities stay private.
CREATE TABLE workspaces (
    id TEXT PRIMARY KEY,
    owner INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    kind TEXT NOT NULL CHECK(kind IN ('personal','team')),
    created_at TEXT NOT NULL
);
CREATE UNIQUE INDEX personal_workspace ON workspaces(owner) WHERE kind='personal';
CREATE INDEX owned_workspaces ON workspaces(owner);
CREATE TABLE memberships (
    workspace TEXT NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK(role IN ('owner','admin','developer','viewer','billing')),
    PRIMARY KEY(workspace,user_id)
);
CREATE INDEX member_workspaces ON memberships(user_id);
CREATE TRIGGER workspace_owner AFTER INSERT ON workspaces BEGIN
    INSERT INTO memberships VALUES(NEW.id,NEW.owner,'owner');
END;
CREATE TRIGGER personal_area AFTER INSERT ON users BEGIN
    INSERT INTO workspaces VALUES(lower(hex(randomblob(16))),NEW.id,'Personal','personal',NEW.created_at);
END;
INSERT INTO workspaces SELECT lower(hex(randomblob(16))),id,'Personal','personal',created_at FROM users;

CREATE TABLE invitations (
    hash TEXT PRIMARY KEY,
    workspace TEXT NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    role TEXT NOT NULL,
    expires INTEGER NOT NULL,
    accepted_by INTEGER REFERENCES users(id) ON DELETE CASCADE
);
CREATE INDEX workspace_invites ON invitations(workspace);
CREATE TRIGGER accept_invite AFTER UPDATE OF accepted_by ON invitations
    WHEN OLD.accepted_by IS NULL AND NEW.accepted_by IS NOT NULL BEGIN
    INSERT INTO memberships VALUES(NEW.workspace,NEW.accepted_by,NEW.role);
END;
CREATE TABLE projects (
    id TEXT PRIMARY KEY,
    workspace TEXT NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    UNIQUE(workspace,name)
);
CREATE TABLE audit_events (
    id INTEGER PRIMARY KEY,
    workspace TEXT NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
    actor INTEGER REFERENCES users(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    target TEXT NOT NULL,
    at INTEGER NOT NULL
);
CREATE INDEX workspace_audit ON audit_events(workspace,id);
CREATE TABLE passkeys (
    id TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    public_key TEXT NOT NULL,
    counter INTEGER NOT NULL,
    label TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    last_used INTEGER
);
CREATE INDEX user_passkeys ON passkeys(user_id);
CREATE TABLE challenges (
    hash TEXT PRIMARY KEY,
    purpose TEXT NOT NULL,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    subject TEXT NOT NULL,
    proof TEXT NOT NULL,
    attempts INTEGER NOT NULL DEFAULT 0,
    expires INTEGER NOT NULL
);
CREATE INDEX challenge_expiry ON challenges(expires);
CREATE TABLE mail_budgets (id TEXT PRIMARY KEY, used INTEGER NOT NULL, expires INTEGER NOT NULL);

CREATE TABLE checkouts (
    workspace TEXT PRIMARY KEY REFERENCES workspaces(id) ON DELETE RESTRICT,
    ref TEXT NOT NULL UNIQUE,
    price TEXT NOT NULL,
    transaction_id TEXT UNIQUE,
    expires INTEGER NOT NULL
);
CREATE TABLE subscriptions (
    workspace TEXT PRIMARY KEY REFERENCES workspaces(id) ON DELETE RESTRICT,
    subscription_id TEXT UNIQUE NOT NULL,
    customer TEXT NOT NULL,
    plan TEXT NOT NULL,
    status TEXT NOT NULL,
    starts INTEGER NOT NULL,
    ends INTEGER NOT NULL,
    updated TEXT NOT NULL,
    checked INTEGER NOT NULL DEFAULT 0
);
-- Keep only routing fields of verified notifications. Never persist the customer payload.
CREATE TABLE billing_events (
    event TEXT PRIMARY KEY,
    received INTEGER NOT NULL,
    kind TEXT NOT NULL,
    subscription_id TEXT,
    transaction_id TEXT,
    attempts INTEGER NOT NULL DEFAULT 0,
    retry_at INTEGER,
    review INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX pending_billing ON billing_events(retry_at);
CREATE TABLE api_grants (
    id TEXT PRIMARY KEY,
    project TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    creator INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    label TEXT NOT NULL,
    scopes TEXT NOT NULL,
    hash TEXT UNIQUE,
    repository_id TEXT,
    workflow TEXT,
    created_at INTEGER NOT NULL,
    expires INTEGER NOT NULL,
    last_used INTEGER,
    CHECK((hash IS NOT NULL AND repository_id IS NULL AND workflow IS NULL)
        OR (hash IS NULL AND repository_id IS NOT NULL AND workflow IS NOT NULL))
);
CREATE INDEX project_grants ON api_grants(project);
CREATE TRIGGER leave_project_access AFTER DELETE ON memberships BEGIN
    DELETE FROM api_grants WHERE creator=OLD.user_id AND project IN (SELECT id FROM projects WHERE workspace=OLD.workspace);
END;
CREATE TRIGGER reduce_project_access AFTER UPDATE OF role ON memberships
    WHEN NEW.role NOT IN ('owner','admin') BEGIN
    DELETE FROM api_grants WHERE creator=OLD.user_id AND project IN (SELECT id FROM projects WHERE workspace=OLD.workspace);
END;
CREATE TABLE ci_sessions (
    hash TEXT PRIMARY KEY,
    grant_id TEXT NOT NULL REFERENCES api_grants(id) ON DELETE CASCADE,
    assertion TEXT NOT NULL UNIQUE,
    expires INTEGER NOT NULL
);
CREATE INDEX ci_grant ON ci_sessions(grant_id);
CREATE TABLE project_builds (
    id TEXT PRIMARY KEY,
    project TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    request_id TEXT NOT NULL,
    digest TEXT NOT NULL,
    actor INTEGER REFERENCES users(id) ON DELETE SET NULL,
    state TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    finished INTEGER,
    duration INTEGER,
    bytes INTEGER,
    expires INTEGER NOT NULL,
    UNIQUE(project,request_id)
);
CREATE INDEX builds_history ON project_builds(project,created_at);
CREATE INDEX expired_builds ON project_builds(expires);
CREATE TABLE discarded_builds (id TEXT PRIMARY KEY);
CREATE TRIGGER discard_build AFTER DELETE ON project_builds BEGIN
    INSERT OR IGNORE INTO discarded_builds VALUES(OLD.id);
END;
CREATE TABLE shared_previews (
    project TEXT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
    session TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
    version INTEGER NOT NULL,
    PRIMARY KEY(project,session)
);
CREATE INDEX shared_session ON shared_previews(session);

-- A committed segment updates both the historical monthly counters and the new ledger atomically.
CREATE TABLE usage_events (
    run TEXT NOT NULL,
    started INTEGER NOT NULL,
    ended INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    image TEXT NOT NULL,
    seconds REAL NOT NULL,
    day TEXT NOT NULL,
    team TEXT,
    PRIMARY KEY(run,started)
);
CREATE INDEX usage_by_user ON usage_events(user_id,started);
CREATE INDEX usage_by_team ON usage_events(team,started);
CREATE TABLE runner_leases (
    pool TEXT NOT NULL,
    slot TEXT NOT NULL,
    seconds INTEGER NOT NULL,
    expires INTEGER NOT NULL,
    PRIMARY KEY(pool,slot)
);
CREATE INDEX lease_expiry ON runner_leases(expires);
CREATE TRIGGER usage_accounting AFTER INSERT ON usage_events BEGIN
    INSERT INTO build_usage SELECT NEW.user_id,substr(NEW.day,1,7),NEW.image,NEW.seconds WHERE NEW.team IS NULL
        ON CONFLICT(user_id,month,image) DO UPDATE SET seconds=seconds+excluded.seconds;
    INSERT INTO build_totals VALUES(NEW.day,NEW.seconds),(substr(NEW.day,1,7),NEW.seconds)
        ON CONFLICT(period) DO UPDATE SET seconds=seconds+excluded.seconds;
END;
CREATE TRIGGER clear_usage_events AFTER DELETE ON users BEGIN
    DELETE FROM usage_events WHERE user_id=OLD.id AND team IS NULL;
    UPDATE usage_events SET user_id=0 WHERE user_id=OLD.id AND team IS NOT NULL;
END;

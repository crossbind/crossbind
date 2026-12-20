-- The name an account goes by: the one its person sets on the account's page, or the one a Google sign-in brought to an
-- account without a GitHub name. Empty, the account goes by its GitHub name, or by the last four digits of its id.
ALTER TABLE users ADD COLUMN name TEXT;

-- A role that falls takes the member's assistants in the workspace, which were allowed under the role before; one that
-- rises or stays keeps them.
DROP TRIGGER studio_role;
CREATE TRIGGER studio_role AFTER UPDATE OF role ON memberships
WHEN (CASE NEW.role WHEN 'owner' THEN 4 WHEN 'admin' THEN 3 WHEN 'developer' THEN 2 WHEN 'viewer' THEN 1 ELSE 0 END)
    < (CASE OLD.role WHEN 'owner' THEN 4 WHEN 'admin' THEN 3 WHEN 'developer' THEN 2 WHEN 'viewer' THEN 1 ELSE 0 END)
BEGIN
    DELETE FROM studio_connections WHERE workspace=OLD.workspace AND user_id=OLD.user_id;
END;

-- A member who leaves a team, or is removed from it, takes the versions they shared with it, which they could no
-- longer stop sharing.
CREATE TRIGGER member_shares AFTER DELETE ON memberships BEGIN
    DELETE FROM shared_previews WHERE session IN (SELECT id FROM sessions WHERE user_id=OLD.user_id)
        AND project IN (SELECT id FROM projects WHERE workspace=OLD.workspace);
END;

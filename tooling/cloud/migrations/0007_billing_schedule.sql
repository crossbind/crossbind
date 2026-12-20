-- A scheduled change does not end access during a period that has already been paid.
ALTER TABLE subscriptions ADD COLUMN scheduled_action TEXT;
ALTER TABLE subscriptions ADD COLUMN scheduled_at INTEGER;

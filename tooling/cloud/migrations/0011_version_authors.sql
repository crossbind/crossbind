-- What a version came through, where it was not a person's browser, and a line on what it changed.
ALTER TABLE app_versions ADD COLUMN via TEXT;
ALTER TABLE app_versions ADD COLUMN note TEXT;

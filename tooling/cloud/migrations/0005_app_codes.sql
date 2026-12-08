-- The crossbind app's sign-in in one pass (worker/app-sign-in.js): the code its browser carries back to it, kept as its
-- hash alone, with the S256 challenge of the verifier the app holds, for two minutes and one use. An account has one at
-- a time, and it goes with the account. This only adds: the code before it runs on it as before, and no crossbind app
-- released before it signs in this way.
CREATE TABLE app_codes (
    user_id INTEGER PRIMARY KEY REFERENCES users (id) ON DELETE CASCADE,
    hash TEXT NOT NULL UNIQUE, -- the SHA-256 of the code
    challenge TEXT NOT NULL, -- the app's S256 code challenge (RFC 7636)
    expires_at TEXT NOT NULL
);

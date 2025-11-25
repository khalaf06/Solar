-- Insert a new user account into the users table
-- Password: 'admin123' (hashed using bcrypt)
INSERT INTO users (username, email, password_hash, created_at)
VALUES (
  'admin',
  'admin@solarguard.com',
  '$2a$10$YourHashedPasswordHere',
  NOW()
);

-- You can add more users by copying the INSERT statement above
-- Example with different credentials:
-- INSERT INTO users (username, email, password_hash, created_at)
-- VALUES (
--   'user1',
--   'user1@solarguard.com',
--   '$2a$10$AnotherHashedPassword',
--   NOW()
-- );

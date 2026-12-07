-- Practice dives can use a puzzle other than the day's (original sets or past reference days).
ALTER TABLE runs ADD COLUMN puzzle TEXT;

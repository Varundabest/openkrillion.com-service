-- Live rooms: a host creates a room, friends join with its code, the host starts
-- everyone on the same puzzle and a scoreboard follows each player's dive.
CREATE TABLE IF NOT EXISTS rooms (
  code TEXT PRIMARY KEY,
  host TEXT NOT NULL,
  puzzle TEXT NOT NULL,
  started_at INTEGER,
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS room_players (
  code TEXT NOT NULL REFERENCES rooms(code),
  player TEXT NOT NULL,
  name TEXT NOT NULL,
  joined_at INTEGER NOT NULL,
  PRIMARY KEY(code, player)
);
CREATE UNIQUE INDEX IF NOT EXISTS one_run_per_room_player ON runs(room, player) WHERE room IS NOT NULL;

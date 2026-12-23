DROP TABLE IF EXISTS notifications     CASCADE;
DROP TABLE IF EXISTS registrations     CASCADE;
DROP TABLE IF EXISTS tournament_stats  CASCADE;
DROP TABLE IF EXISTS player_stats      CASCADE;
DROP TABLE IF EXISTS players           CASCADE;
DROP TABLE IF EXISTS schedules         CASCADE;
DROP TABLE IF EXISTS matches           CASCADE;
DROP TABLE IF EXISTS events            CASCADE;
DROP TABLE IF EXISTS tournaments       CASCADE;
DROP TABLE IF EXISTS teams             CASCADE;
DROP TABLE IF EXISTS users             CASCADE;

CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    name    VARCHAR(100) NOT NULL,
    email   VARCHAR(150) NOT NULL UNIQUE
);

CREATE TABLE teams (
    team_id SERIAL PRIMARY KEY,
    name    VARCHAR(100) NOT NULL,
    sport   VARCHAR(50)  NOT NULL
);

CREATE TABLE tournaments (
    tournament_id SERIAL PRIMARY KEY,
    name          VARCHAR(150) NOT NULL
);

CREATE TABLE events (
    event_id      SERIAL PRIMARY KEY,
    tournament_id INTEGER NOT NULL
                  REFERENCES tournaments(tournament_id) ON DELETE CASCADE ON UPDATE CASCADE,
    name          VARCHAR(150) NOT NULL,
    date          DATE NOT NULL,
    location      VARCHAR(150)
);

CREATE TABLE matches (
    match_id     SERIAL PRIMARY KEY,
    event_id     INTEGER NOT NULL
                 REFERENCES events(event_id) ON DELETE CASCADE ON UPDATE CASCADE,
    home_team_id INTEGER NOT NULL
                 REFERENCES teams(team_id) ON DELETE RESTRICT ON UPDATE CASCADE,
    away_team_id INTEGER NOT NULL
                 REFERENCES teams(team_id) ON DELETE RESTRICT ON UPDATE CASCADE,
    home_score   INTEGER,
    away_score   INTEGER,
    CONSTRAINT chk_matches_different_teams CHECK (home_team_id <> away_team_id),
    CONSTRAINT chk_matches_scores CHECK (
        (home_score IS NULL OR home_score >= 0) AND (away_score IS NULL OR away_score >= 0)
    )
);

CREATE TABLE schedules (
    schedule_id SERIAL PRIMARY KEY,
    match_id    INTEGER NOT NULL
                REFERENCES matches(match_id) ON DELETE CASCADE ON UPDATE CASCADE,
    start_time  TIMESTAMP NOT NULL,
    end_time    TIMESTAMP,
    CONSTRAINT chk_schedules_time CHECK (end_time IS NULL OR end_time > start_time)
);

CREATE TABLE players (
    player_id SERIAL PRIMARY KEY,
    user_id   INTEGER NOT NULL
              REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
    team_id   INTEGER
              REFERENCES teams(team_id) ON DELETE SET NULL ON UPDATE CASCADE,
    position  VARCHAR(50),
    CONSTRAINT uq_players_user_team UNIQUE (user_id, team_id)
);

CREATE TABLE player_stats (
    stat_id      SERIAL PRIMARY KEY,
    player_id    INTEGER NOT NULL
                 REFERENCES players(player_id) ON DELETE CASCADE ON UPDATE CASCADE,
    match_id     INTEGER NOT NULL
                 REFERENCES matches(match_id) ON DELETE CASCADE ON UPDATE CASCADE,
    goals_scored INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT chk_player_stats_goals CHECK (goals_scored >= 0),
    CONSTRAINT uq_player_stats_player_match UNIQUE (player_id, match_id)
);

CREATE TABLE tournament_stats (
    stat_id       SERIAL PRIMARY KEY,
    tournament_id INTEGER NOT NULL
                  REFERENCES tournaments(tournament_id) ON DELETE CASCADE ON UPDATE CASCADE,
    key_metrics   TEXT
);

CREATE TABLE registrations (
    registration_id SERIAL PRIMARY KEY,
    user_id         INTEGER NOT NULL
                    REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
    event_id        INTEGER NOT NULL
                    REFERENCES events(event_id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT uq_registrations_user_event UNIQUE (user_id, event_id)
);

CREATE TABLE notifications (
    notification_id SERIAL PRIMARY KEY,
    user_id         INTEGER NOT NULL
                    REFERENCES users(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
    message         TEXT NOT NULL,
    is_read         BOOLEAN NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_events_tournament       ON events(tournament_id);
CREATE INDEX idx_matches_event           ON matches(event_id);
CREATE INDEX idx_matches_home_team       ON matches(home_team_id);
CREATE INDEX idx_matches_away_team       ON matches(away_team_id);
CREATE INDEX idx_schedules_match         ON schedules(match_id);
CREATE INDEX idx_players_user            ON players(user_id);
CREATE INDEX idx_players_team            ON players(team_id);
CREATE INDEX idx_player_stats_player     ON player_stats(player_id);
CREATE INDEX idx_player_stats_match      ON player_stats(match_id);
CREATE INDEX idx_tournament_stats_tourn  ON tournament_stats(tournament_id);
CREATE INDEX idx_registrations_user      ON registrations(user_id);
CREATE INDEX idx_registrations_event     ON registrations(event_id);
CREATE INDEX idx_notifications_user      ON notifications(user_id);

INSERT INTO users (name, email) VALUES
('Ivan Horvat',  'ivan@example.com'),
('Marko Kovač',  'marko@example.com'),
('Ana Babić',    'ana@example.com'),
('Petra Jurić',  'petra@example.com');

INSERT INTO teams (name, sport) VALUES
('Zagreb Lions',  'Nogomet'),
('Split Eagles',  'Nogomet'),
('Rijeka Wolves', 'Nogomet');

INSERT INTO tournaments (name) VALUES
('Ljetni turnir 2027'),
('Zimska liga 2027');

INSERT INTO events (tournament_id, name, date, location) VALUES
(1, 'Ljetni turnir - 1. kolo', '2027-07-15', 'Zagreb'),
(1, 'Ljetni turnir - 2. kolo', '2027-07-22', 'Zagreb'),
(2, 'Zimska liga - otvaranje',  '2027-01-20', 'Split');

INSERT INTO matches (event_id, home_team_id, away_team_id, home_score, away_score) VALUES
(1, 1, 2, 3,    1),
(1, 2, 3, 0,    0),
(2, 1, 3, NULL, NULL);

INSERT INTO schedules (match_id, start_time, end_time) VALUES
(1, '2027-07-15 10:00', '2027-07-15 11:30'),
(2, '2027-07-15 12:00', '2027-07-15 13:30'),
(3, '2027-07-22 14:00', '2027-07-22 15:30');

INSERT INTO players (user_id, team_id, position) VALUES
(1, 1, 'Napadač'),
(2, 2, 'Veznjak');

INSERT INTO player_stats (player_id, match_id, goals_scored) VALUES
(1, 1, 2),
(2, 1, 1);

INSERT INTO tournament_stats (tournament_id, key_metrics) VALUES
(1, 'Odigrano mečeva: 2; ukupno golova: 4'),
(2, 'Turnir još nije počeo');

INSERT INTO registrations (user_id, event_id) VALUES
(1, 1),
(2, 1),
(1, 3);

INSERT INTO notifications (user_id, message) VALUES
(1, 'Vaša registracija na događaj je zaprimljena.'),
(2, 'Meč počinje u 10:00.');

INSERT INTO registrations (user_id, event_id) VALUES (3, 2);

SELECT r.registration_id, u.name AS user_name, u.email, e.name AS event_name, e.date
FROM registrations r
JOIN users  u ON u.user_id  = r.user_id
JOIN events e ON e.event_id = r.event_id
ORDER BY r.registration_id;

UPDATE matches
SET home_score = 2, away_score = 2
WHERE match_id = 3;

SELECT m.match_id, ht.name AS home_team, at.name AS away_team,
       s.start_time, s.end_time, e.name AS event_name, e.location
FROM matches m
JOIN teams ht   ON ht.team_id = m.home_team_id
JOIN teams at   ON at.team_id = m.away_team_id
JOIN events e   ON e.event_id = m.event_id
LEFT JOIN schedules s ON s.match_id = m.match_id
ORDER BY s.start_time;

SELECT u.name AS player, t.name AS team, SUM(ps.goals_scored) AS total_goals
FROM player_stats ps
JOIN players p ON p.player_id = ps.player_id
JOIN users   u ON u.user_id   = p.user_id
LEFT JOIN teams t ON t.team_id = p.team_id
GROUP BY u.name, t.name
ORDER BY total_goals DESC;

SELECT t.name AS tournament, ts.key_metrics
FROM tournament_stats ts
JOIN tournaments t ON t.tournament_id = ts.tournament_id;

SELECT p.player_id, u.name, u.email, t.name AS team, p.position,
       COALESCE(SUM(ps.goals_scored), 0) AS total_goals
FROM players p
JOIN users u ON u.user_id = p.user_id
LEFT JOIN teams t ON t.team_id = p.team_id
LEFT JOIN player_stats ps ON ps.player_id = p.player_id
GROUP BY p.player_id, u.name, u.email, t.name, p.position;

SELECT notification_id, message, created_at
FROM notifications
WHERE user_id = 1 AND is_read = FALSE
ORDER BY created_at DESC;

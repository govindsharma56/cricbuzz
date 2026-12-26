# Krikbuzz Live: Architecture

## Overview

```mermaid
flowchart LR
  UI[React web app<br/>Netlify] -->|REST| API[Express API<br/>Render]
  UI <-->|WebSocket /ws| WS[WebSocket server]
  SIM[Ball simulator] --> DB[(MongoDB)]
  SIM --> WS
  API --> DB
  WS --> DB
  API --> AI[Gemini]
```

The API, WebSocket server and simulator run in one Node.js process.

## Components

| Component | Responsibility |
|---|---|
| Web app (React, Vite) | Scoreboard, ball feed, chat, ask, predictions |
| REST API (Express) | Auth, matches, chat, ask, predictions, leaderboard, simulate |
| WebSocket server (`ws`) | Sends balls and chat messages to connected fans |
| Simulator | Creates a ball every 2 seconds for match `demo` |
| MongoDB (Mongoose) | Stores users, balls, predictions and chat |
| Gemini | Moderates chat and classifies questions |

## Data model

| Collection | Main fields | Rule |
|---|---|---|
| users | name, email, password (hashed), role | role is `fan` or `admin` |
| balls | matchId, seq, innings, over, ball, batsman, bowler, runs, extra, wicket, score, wickets, legalBalls | unique `matchId + seq` |
| predictions | matchId, userId, innings, over, bucket, points | unique `matchId + userId + innings + over` |
| chats | matchId, userId, name, text | latest 50 are loaded |

## Main flows

### Live ball
1. The simulator reads the last ball and picks a random result.
2. It saves the new ball with the next `seq`.
3. The WebSocket server sends it to every fan of that match.

### Reconnect
1. The client connects with `/ws?matchId=demo&since=<last seq>`.
2. New live balls wait in a queue while the server reads missed balls.
3. Missed balls are sent in order, then the queued balls, then live ones.

### Chat
Login check, rate limit (5 per 10 seconds), Gemini moderation, save, broadcast. A blocked message returns HTTP 422.

### Ask the match
The server computes the statistics from the stored balls. Gemini returns only a label, such as `TOP_SCORER`. The server returns the matching answer, or says it cannot answer.

### Predictions
A fan predicts an over that has not started. Points are 10 for the correct bucket and 3 for a neighbouring one. The leaderboard adds up each fan's points.

## Security
- Passwords are hashed with bcrypt.
- JWT bearer tokens carry the user id and role.
- The server enforces admin access.
- Secrets are kept in environment variables.

## Limitations
- One server instance only; rate limits are held in memory.
- No AI ball commentary or innings summary yet.
- Render's free plan sleeps when idle, which pauses the simulator.
- Signup currently allows a user to choose the admin role.
# Krikbuzz Live

A real-time cricket match centre with a live scoreboard, ball-by-ball feed, over predictions, fan chat and "Ask the match".

- **Frontend:** https://lambent-moxie-bd1cf3.netlify.app
- **Backend:** https://krikbuzz-backend-csw8.onrender.com
- **Health check:** `/api/health`

The backend runs on Render's free plan, so the first request after a quiet period can take 50 seconds or more.

## Tech stack
React (Vite), Node.js, Express, MongoDB (Mongoose), WebSocket (`ws`), JWT, bcrypt, Gemini.

## Features
- Signup and login with `fan` and `admin` roles
- Simulator for the `demo` match (one ball every 2 seconds, loops forever)
- Live score over WebSocket, with `since` to catch up on missed balls
- Predictions for an upcoming over, one per fan per over
- Leaderboard
- Fan chat with rate limit (5 messages per 10 seconds) and AI moderation
- Ask the match: the server computes the numbers, AI only picks which answer fits

## Run locally

Backend:

```bash
cd Backend
npm install
node index.js
```

`Backend/.env`:

```
MONGO_URL=
JWT_SECRET_KEY=
GEMINI_API_KEY=
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```


## API

| Method | Path | Access |
|---|---|---|
| GET | `/api/health` | Public |
| POST | `/api/auth/signup` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/matches` | Public |
| GET | `/api/matches/:id/balls?since=<seq>` | Public |
| GET | `/api/matches/:id/leaderboard` | Public |
| GET | `/api/matches/:id/chat` | Public |
| POST | `/api/matches/:id/chat` | Logged in |
| POST | `/api/matches/:id/ask` | Logged in |
| POST | `/api/matches/:id/predictions` | Logged in |
| POST | `/api/matches/:id/simulate` | Admin |

WebSocket: `/ws?matchId=demo&since=<seq>`

## Scoring
Correct bucket (`0-5`, `6-10`, `11+`): 10 points. Neighbouring bucket: 3 points. Otherwise 0.

## Not included
AI ball-by-ball commentary, Redis scaling across two instances and the AI innings summary.
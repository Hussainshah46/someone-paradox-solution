# 🔥 SOMEONE — Collective Action Engine
### AWKUM National Hackathon 2026 | "The Someone Paradox"

> *"The world does not lack ideas. It lacks execution, trust, and coordination. Today, you are the Someone."*

---

## 🏗️ Project Structure

```
AWKUM_Hackathon_Someone/
├── docs/
│   ├── problem_statement.md     # Full problem context
│   └── user_stories.md          # Epics & user stories
├── backend/                     # Node.js + Express + MongoDB API
│   ├── models/Problem.js        # Mongoose data model
│   ├── routes/problems.js       # All API endpoints
│   ├── utils/seedData.js        # Demo data seeder
│   ├── server.js                # Main server + Socket.io
│   ├── .env                     # Environment config
│   └── package.json
├── frontend/                    # Vanilla HTML/CSS/JS (no build needed)
│   ├── index.html               # Main dashboard
│   ├── impact.html              # Impact & stats page
│   ├── verify.html              # Blockchain proof verifier
│   ├── css/style.css
│   ├── css/impact.css
│   └── js/app.js
├── smart_contracts/
│   └── ActionVerifier.sol       # Solidity contract (Polygon)
└── demo_assets/
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (running locally on port 27017)

### 1. Start the Backend

```bash
cd backend
npm install       # if not already done
npm run seed      # load 5 demo problems
npm run dev       # start with nodemon (auto-reload)
```

Server runs on: **http://localhost:5000**

### 2. Open the Frontend

Simply open `frontend/index.html` in your browser.  
*(No build step needed — pure HTML/CSS/JS)*

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/problems` | Get all problems |
| `GET` | `/api/problems/:id` | Get single problem |
| `POST` | `/api/problems/create` | Report new problem |
| `POST` | `/api/problems/activate/:id` | Join as "Someone" |
| `POST` | `/api/problems/:id/milestones/:mid` | Update milestone |

### Create Problem — Example Request
```json
POST /api/problems/create
{
  "title": "Broken streetlight near Gate 2",
  "description": "Dangerous at night. Students at risk.",
  "category": "safety",
  "location": { "address": "AWKUM Main Campus, Gate 2" },
  "userId": "user_123",
  "username": "Ali_CS22"
}
```

### Activate Problem (Join as Someone) — Example
```json
POST /api/problems/activate/:id
{
  "userId": "user_456",
  "username": "Fatima_K",
  "role": "documenter"
}
```

---

## 🧱 The 3-Person Activation Mechanic

```
Report (1 person)  →  "dormant"
Join (2 people)    →  still "dormant"  
Join (3 people)    →  🔥 "ACTIVE" — milestones auto-generated
```

Once activated, the system generates 4 default milestones:
1. Initial Assessment & Documentation
2. Resource Planning & Budgeting
3. Execution Phase
4. Final Quality Check & Verification

---

## ⛓️ Blockchain Layer (Optional Demo)

`smart_contracts/ActionVerifier.sol` — deployed on **Polygon Mumbai Testnet**

Key functions:
- `activateProblem(problemId, activators[])` — on-chain activation record
- `logAction(problemId, sha256Hash)` — immutable proof logging
- `verifyAction(actionId)` — public verification

Use the **Verify page** (`verify.html`) to demo this to judges.

---

## 🎯 Hackathon Pitch Flow

1. **Hook**: "Every day you walk past a problem and think — *Someone should fix that.*"
2. **Demo**: Open dashboard → Show 5 live problems → Join a dormant one → Show status flip to ACTIVE
3. **Verify**: Go to verify.html → Click "Try Demo Hash" → Show blockchain proof
4. **Impact**: Go to impact.html → Show Charts → Show solved problem timeline
5. **Close**: "We didn't build an app. We built accountability."

---

## 👥 Tech Stack

| Layer | Tech |
|-------|------|
| Backend | Node.js, Express, Mongoose |
| Database | MongoDB |
| Real-time | Socket.io |
| Frontend | HTML5, CSS3, Vanilla JS |
| Charts | Chart.js |
| Blockchain | Solidity (Polygon Testnet) |
| Icons | Font Awesome 6 |
| Fonts | Google Fonts (Outfit) |

---

*Built in 22 hours at AWKUM National Hackathon 2026*

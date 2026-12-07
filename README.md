# Lexio

Lexio is a conversational interface for asking questions about the Nigerian Constitution. The React frontend sends each question to an Express backend, which provides the bundled Constitution PDF to Google Gemini and returns a plain-language response.

> **Notice:** Lexio provides general information for educational purposes. It is not legal advice and should not replace advice from a qualified legal professional.

## Contents

- [Features](#features)
- [Project structure](#project-structure)
- [Requirements](#requirements)
- [Getting started](#getting-started)
- [Configuration](#configuration)
- [Run locally](#run-locally)
- [API](#api)
- [Available scripts](#available-scripts)
- [How it works](#how-it-works)
- [Limitations](#limitations)
- [Troubleshooting](#troubleshooting)

## Features

- Ask questions about the Nigerian Constitution in a chat interface.
- Start a new conversation, choose example questions, and retry failed requests.
- Receive concise answers generated from the Constitution PDF included with the backend.
- Configure the frontend API address and backend port for local or deployed environments.

## Project structure

```text
Lexio/
├── Backend/
│   ├── assets/
│   │   └── Nigerian Constitution.pdf
│   ├── index.js             # Express server and /chat endpoint
│   ├── uploadFile.js        # Gemini file upload and response generation
│   └── package.json
└── Frontend/
    ├── src/
    │   ├── Components/      # Chat UI components
    │   ├── App.jsx          # Conversation state and API requests
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

## Requirements

- Node.js (an active LTS release is recommended) and npm.
- A Google Gemini API key with access to the Gemini API and file upload.

## Getting started

Install dependencies separately for the backend and frontend:

```bash
cd Backend
npm install
cd ../Frontend
npm install
```

Create `Backend/.env` and add your Gemini API key:

```dotenv
GEMINI_API_KEY=your_gemini_api_key
```

Keep the key private. Do not put it in frontend environment variables or commit the `.env` file.

## Configuration

| Variable | Used by | Default | Description |
| --- | --- | --- | --- |
| `GEMINI_API_KEY` | Backend | None | Required API key used by the Google GenAI SDK. |
| `PORT` | Backend | `5000` | Port for the Express API server. |
| `FRONTEND_URL` | Backend | `http://localhost:5173` | Allowed frontend origin configured for CORS. |
| `VITE_API_URL` | Frontend | `http://localhost:5000` | Base URL of the backend API. Set this at frontend build time for deployment. |

The backend loads environment values with `dotenv` from its working directory. Run its npm command from `Backend` so `Backend/.env` is found. Vite exposes only variables prefixed with `VITE_` to frontend code; never place secrets in those variables.

## Run locally

Open two terminals from the project root.

Terminal 1 — backend:

```bash
cd Backend
npm start
```

Terminal 2 — frontend:

```bash
cd Frontend
npm run dev
```

Open the local address printed by Vite (usually `http://localhost:5173`). The backend listens on port `5000` by default.

## API

### `POST /chat`

Accepts a JSON request containing a question and returns the generated answer as plain text.

Request:

```http
POST /chat
Content-Type: application/json
```

```json
{
  "message": "What are the fundamental rights in the Constitution?"
}
```

Successful response: `200 OK` with the answer in the response body as a string.

Failure response: `500 Internal Server Error` with a JSON error object.

## Available scripts

### Backend (`Backend/`)

| Command | Description |
| --- | --- |
| `npm start` | Starts the Express API server. |

### Frontend (`Frontend/`)

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Builds the frontend into `Frontend/dist/`. |
| `npm run preview` | Serves the production build locally for preview. |
| `npm run lint` | Runs ESLint on the frontend source. |

## How it works

1. The frontend posts the user's message to the backend's `/chat` endpoint.
2. The backend uploads `Backend/assets/Nigerian Constitution.pdf` to Gemini and waits for file processing to finish.
3. The backend sends the question and processed document to the `gemini-3.5-flash-lite` model with instructions to answer clearly and simply.
4. The generated response is returned to the frontend and shown in the conversation.

## Limitations

- The Constitution PDF is uploaded for every question, which can add latency and consume Gemini API quota. The current implementation does not reuse a previously uploaded file.
- Conversation history is held in the browser's current app state; questions are sent individually and prior turns are not included in the backend prompt.
- The backend currently does not validate the request body beyond reading `message`, authenticate callers, or apply rate limiting. Add suitable controls before exposing it publicly.
- The backend package's `test` script is a placeholder and exits with an error; no automated backend test suite is configured.
- Generated answers can be incomplete or incorrect. Check the Constitution itself and consult a qualified legal professional for legal matters.

## Troubleshooting

- **Gemini authentication errors:** Confirm `GEMINI_API_KEY` is set in `Backend/.env`, is valid, and has the necessary API access.
- **Frontend cannot reach the backend:** Confirm the backend is running, then set `VITE_API_URL` to the backend's reachable base URL and restart or rebuild the frontend.
- **CORS errors:** Set `FRONTEND_URL` to the exact origin serving the frontend, including scheme and port, then restart the backend.
- **Document upload or processing errors:** Confirm the PDF exists at `Backend/assets/Nigerian Constitution.pdf` and that the API key/project can use Gemini file upload.


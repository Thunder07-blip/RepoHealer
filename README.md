# AI CI Fix Agent

![AI Fix Agent](architecture.png)

## Overview
The **AI CI Fix Agent** is a multi-agent AI system designed to autonomously fix CI/CD failures in GitHub repositories. It clones the repo, identifies errors (Linting, Syntax, Type, etc.), generates fixes using a hybrid Rule-Based + RAG + LLM approach, validates them in a Docker sandbox, and pushes the fixes to a new branch.

## Features
- **Repo Analysis**: Auto-detects language, test directories, and dependencies.
- **Sandboxed Execution**: Runs tests in an isolated Docker container.
- **Smart Classification**: categorizes errors into LINTING, SYNTAX, IMPORT, INDENTATION, TYPE_ERROR, and LOGIC.
- **Hybrid Fix Generation**:
  - Deterministic rules for common errors (missing colons, unused imports).
  - RAG + OpenAI GPT-4o for complex logic and type errors.
- **Automated Validation**: Verifies fixes with `flake8` and `pytest` before pushing.
- **Git Integration**: Pushes to a structured branch `TEAM_NAME_LEADER_NAME_AI_Fix`.
- **Live Dashboard**: React-based UI to track progress and view results in real-time.

## Tech Stack
- **Backend**: Python, FastAPI, LangGraph, Docker, OpenAI, Faiss, GitPython.
- **Frontend**: React, Vite, Tailwind CSS, Zustand, Lucide React.
- **Infrastructure**: DockerSandbox, Vercel (Frontend), Railway (Backend).

## Deployment

### Prerequisites
- Docker Desktop installed and running.
- Python 3.11+
- Node.js 18+

### Environment Variables
Create a `.env` file in the root directory:

| Variable | Description |
|----------|-------------|
| OPENAI_API_KEY | Required for GPT-4o access |
| GITHUB_TOKEN | Required for cloning and pushing |
| MAX_RETRIES | Max attempts to fix an error (default 5) |
| LLM_CONFIDENCE_THRESHOLD | Min confidence to apply LLM fix (default 0.7) |
| SANDBOX_TIMEOUT | Docker timeout in seconds (default 180) |
| BACKEND_URL | URL of the backend API (default http://localhost:8000) |

### Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/ai-ci-fix-agent.git
   cd ai-ci-fix-agent
   ```

2. **Backend Setup**
   ```bash
   cd backend
   python -m venv venv
   # Windows
   .\venv\Scripts\activate
   # Linux/Mac
   source venv/bin/activate
   
   pip install -r requirements.txt
   
   # Build Sandbox Image
   docker build -t ci-sandbox ./sandbox/
   
   # Run Server
   uvicorn main:app --reload
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Access Dashboard**
   Open [http://localhost:5173](http://localhost:5173)

## How RAG Works
The system uses a FAISS vector index to store embeddings of common error messages and their fixes (`fix_corpus.json`). When a new error is detected, the `FixGeneratorAgent` queries this index to find the most similar past solutions. These examples are then fed into GPT-4o as a few-shot prompt to generate a high-confidence fix for the current issue.

## Limitations
- Currently supports Python projects only.
- Requires standard `pytest` structure.
- Sandbox has limited internet access for security.

## Demo
[Video Demo Placeholder]

## License
MIT

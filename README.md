# 🛠️ Autonomous CI/CD Healing Agent

> **RIFT 2026 Hackathon Submission - AI/ML & DevOps Automation Track**
>
> An intelligent multi-agent system that autonomously detects, classifies, and fixes CI/CD pipeline failures, pushing corrected code to a new branch with zero human intervention.

## 🚀 Overview

Modern developers spend up to 60% of their time debugging CI/CD failures. This **Autonomous DevOps Agent** reclaims that time by acting as a "self-healing" layer on top of your version control system. 

It takes a GitHub repository URL, creates a sandboxed environment, runs tests, identifies the root cause of failures using Explainable AI, generates targeted code fixes, and commits them to a dedicated branch—all visualized in real-time on a React Dashboard.

---

## 🏗️ Architecture

```mermaid
graph TD
    subgraph User Interface
        A["React Dashboard"] -->|Job Request| B["API Gateway (FastAPI)"]
        B -->|Status Poll| A
    end

    subgraph Backend Orchestrator
        B -->|Trigger| C{"LangGraph Engine"}
        C --> D["Repo Analyzer"]
        D --> E["Test Runner"]
        E --> F["Failure Classifier"]
        F --> G["Fix Generator (LLM + RAG)"]
        G --> H["Patch Validator"]
        H --> I["Git Agent"]
        I --> J["CI Monitor"]
        
        E -.->|Logs| F
        F -.->|Error Type| G
        G -.->|Fix JSON| H
        H -.->|Commit| I
    end

    subgraph Infrastructure
        E -->|Executes inside| K["Docker Sandbox"]
        H -->|Validates inside| K
        G -->|Queries| L[("FAISS Vector DB")]
    end
    
    I -->|Push Branch| M(("GitHub Repo"))
```

The system follows a **Event-Driven Multi-Agent Architecture**:

1.  **Frontend (React + Vite)**: A responsive dashboard for job submission and real-time visualization of the agent's "thinking process" and execution steps.
2.  **API Gateway (FastAPI)**: Handles job requests, manages background tasks, and provides real-time status updates via a robust polling mechanism.
3.  **Multi-Agent Engine (LangGraph)**: Orchestrates the sequential and conditional logic of the AI agents.
4.  **Execution Environment (Docker)**: All code analysis and testing happens inside isolated Docker containers to ensure security and consistency.
5.  **Knowledge Base (FAISS)**: Uses RAG (Retrieval-Augmented Generation) to recall similar past fixes for higher accuracy.

### 🤖 The Agent Workflow

1.  **Repo Analyzer**: Clones the user's repository and detects the tech stack (Python/Node.js).
2.  **Test Runner**: Executes the test suite (e.g., `pytest`) inside a secure Docker sandbox and captures logs.
3.  **Failure Classifier**: Parses logs to classify bugs into categories: `LINTING`, `SYNTAX`, `LOGIC`, `TYPE_ERROR`, `IMPORT`, `INDENTATION`.
4.  **Fix Generator**: An LLM-powered agent (GPT-4o) that:
    *   Retrieves context from the codebase.
    *   Queries the RAG vector DB for similar historical fixes.
    *   Generates a precise JSON patch.
5.  **Patch Validator**: Applies the fix and performs a syntax check (AST parsing) to ensure no new errors are introduced.
6.  **Git Agent**: Commits the changes and pushes to a new branch following the strict format: `TEAM_NAME_LEADER_NAME_AI_Fix`.
7.  **CI Monitor**: Validates the final status and generates a comprehensive report (`results.json`).

---

## 🌟 Key Features

*   **Real-time Progress Visualization**: Watch the agents work step-by-step on the dashboard.
*   **Sandboxed Execution**: Safe testing environment using Docker.
*   **Automated Branch Management**: Creates standard PR-ready branches.
*   **Score Breakdown**: auto-calculates a productivity score based on speed and efficiency.
*   **Supported Bug Types**:
    *   ✅ Linting & Formatting (F401, E302, etc.)
    *   ✅ Syntax Errors
    *   ✅ Import/Module Errors
    *   ✅ Indentation Issues
    *   ✅ Type Errors
    *   ✅ Logic Failures (Test Assertions)

---

## 🛠️ Technology Stack

*   **Frontend**: React.js, Tailwind CSS, Lucide Icons, Vite.
*   **Backend**: Python 3.11, FastAPI, Uvicorn.
*   **AI & Logic**: LangGraph, OpenAI (GPT-4o-mini), LangChain.
*   **Infrastructure**: Docker, Git, FAISS (Vector DB).

---

## 🚦 Installation & Setup

### Prerequisites
*   Docker Desktop (Running)
*   Python 3.11+
*   Node.js 18+
*   Git

### 1. clone the Repository
```bash
git clone https://github.com/Pratiksawant14/autonomous-ci-agent.git
cd autonomous-ci-agent
```

### 2. Backend Setup
```bash
cd backend
python -m venv venv
# Windows
.\venv\Scripts\activate
# Linux/Mac
source venv/bin/activate

pip install -r requirements.txt
```

**Environment Variables**:
Create a `.env` file in the `autonomous-ci-agent` root:
```env
OPENAI_API_KEY=sk-or-v1-...  # Your OpenRouter/OpenAI Key
GITHUB_TOKEN=ghp_...         # GitHub Token for pushing branches
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

### 4. Running the Application

**Start the Backend:**
```bash
# In backend/ directory
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Start the Frontend:**
```bash
# In frontend/ directory
npm run dev
```

**Expose for Public Access (Optional):**
```bash
ngrok http --domain=your-domain.ngrok-free.dev 5173
```

---

## 🧪 Usage Guide

1.  Open the Dashboard (e.g., `http://localhost:5173`).
2.  Enter the **GitHub Repository URL** you want to fix (must contain tests).
3.  Enter your **Team Name** and **Leader Name** (for branch naming).
4.  Click **"Run Agent"**.
5.  Monitor the agents as they analyze, test, and fix your code.
6.  Once complete, view the **Final Score** and **CI/CD Timeline**.
7.  Check your GitHub repository for the new `_AI_Fix` branch!

---

## 📊 Evaluation Criteria & Scoring

The dashboard displays a final score based on:
*   **Base Score**: 100 Points.
*   **Time Bonus**: +10 Points if completed under 5 minutes.
*   **Efficiency Penalty**: -2 Points per commit over 20.
*   **Fix Verification**: Pass/Fail status based on agent success.

---

## 🤝 Team

*   **Team Name**: RIFT ORGANISERS (Placeholder)
*   **Team Leader**: Saiyam Kumar (Placeholder)

---

## ⚠️ Known Limitations

*   Currently supports Python repositories (`pytest`).
*   Requires a valid `requirements.txt` in the target repository.
*   Single-pass fix validation (MVP Version).

---

> Built with ❤️ for RIFT 2026.

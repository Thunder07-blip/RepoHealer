# Hackathon Deployment Guide (Demo Mode)

This guide is for running the entire system locally while exposing it publicly for judges via **ngrok**. This requires NO cloud server and uses your local machine's Docker.

## Prerequisites

1.  **Docker Desktop** running (Using Linux Containers / WSL 2 mode).
2.  **ngrok** installed (`choco install ngrok` or download from website).
3.  **Git** and **Repo** cloned.

## Step 1: Configuration

Ensure your `.env` file has your keys:

```ini
OPENAI_API_KEY=sk-...
GITHUB_TOKEN=ghp_...
```

## Step 2: Build the Sandbox (One-time)

Build the image that the agent uses to run safe tests. This must be done manually once.

```powershell
docker build -t ci-sandbox -f backend/sandbox/Dockerfile backend/sandbox
```

## Step 3: Run the System

Start the full stack (Frontend + Backend) using Docker Compose.

```powershell
docker compose up -d --build
```

- Frontend will be available at `http://localhost:3000`.
- Backend will be internal, but accessible via `http://localhost:3000/api`.

**Verify Local Access:**
Open `http://localhost:3000` in your browser. You should see the UI.

## Step 4: Go Public (ngrok)

Expose port **3000** (the Frontend+Nginx service) to the internet.

```powershell
ngrok http 3000
```

You will get a URL like `https://random-name.ngrok-free.app`.

## Step 5: Important Hackathon Check

**Constraint:** The ngrok free tier shows a "Visit Site" warning page.
**Solution:**
1.  Open the public URL on your phone/laptop.
2.  Click **"Visit Site"**.
3.  Once the App loads, the API calls will work automatically (because they are just `/api/...` on the same domain).

## Step 6: Demo Script

1.  Show the "Empty" dashboard on the public URL.
2.  Copy a GitHub Repo URL (e.g., your separate test case repo).
3.  Click **Run Job**.
4.  Show the logs appearing in real-time (or refresh).
5.  Wait for the "Fixed" green checkmark.
6.  Show the Diff in the UI.
7.  Show the new Branch on GitHub.

## Cleanup

To stop running:
```powershell
docker compose down
```

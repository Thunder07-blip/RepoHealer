# Deployment Guide

This guide explains how to deploy the Autonomous CI Agent to a production environment (VPS like DigitalOcean, AWS EC2, or a dedicated server).

## Prerequisites

- A Linux server (Ubuntu 22.04 LTS recommended). 
- At least 4GB of RAM (for running multiple containers and LLM inference processing).
- **Docker** and **Docker Compose** installed.
- An OpenAI API Key (or OpenRouter key) and a GitHub Token.

## Step-by-Step Deployment

### 1. Provision Server & Install Docker

SSH into your server and install Docker if not already present:

```bash
# Update packages
sudo apt-get update && sudo apt-get upgrade -y

# Install Docker (convenience script)
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Install Docker Compose (if not included in newer docker CLI)
sudo apt-get install -y docker-compose-plugin
```

### 2. Clone the Repository

```bash
git clone https://github.com/your-username/autonomous-ci-agent.git
cd autonomous-ci-agent
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
nano .env
```

Add your secrets:

```ini
OPENAI_API_KEY=sk-or-v1-...
GITHUB_TOKEN=ghp_...
# Optional: Set Log Level
LOG_LEVEL=INFO
```

### 4. Build the Sandbox Image

The agent requires a specialized `ci-sandbox` Docker image to run tests safely. You must build this image on the host machine once (since the agent reuses the host's Docker socket):

```bash
# Build the sandbox image tagged as 'ci-sandbox'
docker build -t ci-sandbox -f backend/sandbox/Dockerfile backend/sandbox
```

> **Note:** If this image is missing, the agent will fail to run jobs.

### 5. Start the Application

Run the application using Docker Compose. This will build the frontend and backend containers and start them.

```bash
# Build and start in detached mode
docker compose up -d --build
```

### 6. Verify Deployment

- **Frontend**: Access `http://<your-server-ip>:3000`.
- **Backend API**: Accessible internally or via `http://<your-server-ip>:3000/api` (proxied).
- **Logs**: Check logs with `docker compose logs -f`.

## Troubleshooting

- **Permission Denied (Docker Socket)**: If the backend complains about permission denied accessing `/var/run/docker.sock`, ensure the user running docker commands (root) owns the socket, or adjust permissions: `sudo chmod 666 /var/run/docker.sock`.
- **DinD issues**: The agent uses "Docker-out-of-Docker" (mounting the socket). Ensure no security policies block this mount.

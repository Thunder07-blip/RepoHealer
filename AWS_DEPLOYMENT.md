# AWS EC2 Deployment Guide

This guide details how to deploy the **Autonomous CI Agent** on Amazon Web Services (AWS) EC2.

## 1. Launching an EC2 Instance

1.  **Log in to AWS Console** and navigate to **EC2**.
2.  Click **Launch Instance**.
3.  **Name**: `autonomous-ci-agent` (or any name).
4.  **Application and OS Images (AMI)**:
    *   Select **Ubuntu**.
    *   Choose **Ubuntu Server 22.04 LTS (HVM)**.
5.  **Instance Type**:
    *   **Recommended**: `t3.medium` (2 vCPU, 4 GiB Memory).
    *   *Warning*: The Free Tier `t2.micro` (1 GiB Memory) may crash during Docker builds or heavy tests.
6.  **Key Pair (Login)**:
    *   Click **Create new key pair**.
    *   Name: `ci-agent-key`.
    *   Type: RSA, Format: `.pem`.
    *   **Download the file** and keep it safe.
7.  **Network Settings (Security Group)**:
    *   Check **Allow SSH traffic from Anywhre** (or My IP).
    *   Check **Allow HTTP traffic from the internet**.
    *   Click **Edit** (top right of Network settings) and **Add Security Group Rule**:
        *   **Type**: Custom TCP
        *   **Port range**: `3000`
        *   **Source**: `0.0.0.0/0` (Anywhere)
    *   *(Optional)*: Add Port `8000` if you want direct API access for debugging.

8.  Click **Launch Instance**.

## 2. Connect to Your Instance

1.  Open your terminal (or Putty on Windows).
2.  Navigate to where you downloaded `ci-agent-key.pem`.
3.  Set permissions (Linux/Mac only):
    ```bash
    chmod 400 ci-agent-key.pem
    ```
4.  Connect via SSH:
    ```bash
    ssh -i "ci-agent-key.pem" ubuntu@<YOUR_INSTANCE_PUBLIC_IP>
    ```

## 3. Install Docker Environment

Once connected to the EC2 terminal, run these commands:

```bash
# Update package list
sudo apt-get update

# Install Docker
sudo apt-get install -y docker.io

# Install Docker Compose (v2)
sudo apt-get install -y docker-compose-plugin

# Start Docker and enable it on boot
sudo systemctl start docker
sudo systemctl enable docker

# Add 'ubuntu' user to docker group (avoids using sudo for docker commands)
sudo usermod -aG docker ubuntu
```

**Action Required**: Log out and log back in for group changes to take effect.
```bash
exit
# Then SSH in again
ssh -i "ci-agent-key.pem" ubuntu@<YOUR_INSTANCE_PUBLIC_IP>
```

## 4. Setup and Run

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/YourGitHubUsername/autonomous-ci-agent.git
    cd autonomous-ci-agent
    ```

2.  **Configure Environment**:
    ```bash
    nano .env
    ```
    Paste your variables:
    ```ini
    OPENAI_API_KEY=sk-...
    GITHUB_TOKEN=ghp_...
    ```
    (Press `Ctrl+X`, then `Y`, then `Enter` to save).

3.  **Build the Sandbox Image**:
    *Critial step*: The agent uses this image to run safe tests.
    ```bash
    docker build -t ci-sandbox -f backend/sandbox/Dockerfile backend/sandbox
    ```

4.  **Start the Application**:
    ```bash
    docker compose up -d --build
    ```

## 5. Access the Application

Open your browser and visit:
`http://<YOUR_INSTANCE_PUBLIC_IP>:3000`

You should see the Autonomous CI Agent dashboard!

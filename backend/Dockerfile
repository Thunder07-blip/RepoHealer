FROM python:3.11

# Install git for repo cloning
RUN apt-get update && apt-get install -y --no-install-recommends \
    git \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install python dependencies
COPY backend/requirements.txt backend/

# OPTIMIZATION: Install CPU-only torch first to avoid downloading 3GB+ CUDA libs
RUN pip install --no-cache-dir torch --index-url https://download.pytorch.org/whl/cpu

RUN pip install --no-cache-dir --default-timeout=1000 -r backend/requirements.txt

# Copy all backend code
COPY backend/ backend/

# Set working directory to root so imports resolve correctly
# (e.g. `import backend.agents`)
ENV PYTHONPATH=/app

# Expose port
EXPOSE 8000

# Start Uvicorn
CMD ["uvicorn", "backend.main:app", "--host", "0.0.0.0", "--port", "8000"]

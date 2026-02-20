from typing import Dict

# Shared in-memory store for job statuses
# This allows agents to update status in real-time without circular imports
jobs: Dict[str, Dict] = {}

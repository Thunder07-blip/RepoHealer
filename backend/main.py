from fastapi import FastAPI, BackgroundTasks, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import uuid
from typing import Dict, List, Optional
from pydantic import BaseModel
import os
from dotenv import load_dotenv

# Load environment variables FIRST
load_dotenv()

from backend.shared_state import jobs
from backend.orchestrator import app as workflow_app
from datetime import datetime
import json

app = FastAPI(title="AI CI Fix Agent")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class JobRequest(BaseModel):
    repo_url: str
    team_name: str
    leader_name: str

class JobStatus(BaseModel):
    job_id: str
    status: str
    current_agent: Optional[str] = None
    progress_pct: int = 0
    partial_fixes: List[Dict] = []
    error: Optional[str] = None

def run_agent_workflow(job_id: str, repo_url: str, team_name: str, leader_name: str):
    print(f"Starting workflow for job {job_id}")

    # Callback to update status from within the agent workflow
    def update_status(agent_name: str):
        print(f"[{job_id}] Status update: {agent_name}")
        if job_id in jobs:
            jobs[job_id]["current_agent"] = agent_name
            # Update progress
            steps = ["Repo Analyzer", "Test Runner", "Failure Classifier", 
                     "Fix Generator", "Patch Validator", "Git Agent", "CI Monitor"]
            try:
                if agent_name in steps:
                    idx = steps.index(agent_name)
                    pct = int(((idx + 1) / len(steps)) * 90)
                    jobs[job_id]["progress_pct"] = max(jobs[job_id].get("progress_pct", 0), pct)
            except:
                pass

    initial_state = {
        "job_id": job_id,
        "repo_url": repo_url,
        "team_name": team_name,
        "leader_name": leader_name,
        "workspace_path": "",
        "failures": [],
        "fixes": [],
        "ci_timeline": [],
        "iteration": 0,
        "status": "started",
        "final_ci_status": "PENDING",
        "start_time": datetime.now().isoformat(),
        "end_time": "",
        "update_status": update_status 
    }
    
    try:
        final_state = workflow_app.invoke(initial_state)
        
        # Calculate Score
        start = datetime.fromisoformat(final_state["start_time"])
        end_time_str = final_state.get("end_time") or datetime.now().isoformat()
        end = datetime.fromisoformat(end_time_str)
        duration = (end - start).total_seconds()
        
        commits = len(final_state.get("fixes", []))
        base_score = 100
        time_bonus = 10 if duration < 300 else 0
        penalty = max(0, (commits - 20) * 2)
        
        # Final Score logic
        final_score = base_score + time_bonus - penalty
        if final_state.get("final_ci_status") == "FAILED":
             final_score = 0 
        
        final_state["score_data"] = {
            "score": final_score,
            "time_seconds": int(duration),
            "commits": commits,
            "base_score": base_score,
            "bonus": time_bonus,
            "penalty": penalty
        }

        # Remove non-serializable objects
        if "update_status" in final_state:
            del final_state["update_status"]

        jobs[job_id]["status"] = "completed"
        jobs[job_id]["results"] = final_state
        jobs[job_id]["progress_pct"] = 100
        
        # Mandatory Requirement: Generate results.json
        with open("results.json", "w") as f:
            json.dump(final_state, f, indent=4)
            
    except Exception as e:
        print(f"Workflow failed: {e}")
        jobs[job_id]["status"] = "failed"
        jobs[job_id]["error"] = str(e)

@app.post("/api/run", response_model=Dict[str, str])
async def run_job(request: JobRequest, background_tasks: BackgroundTasks):
    job_id = str(uuid.uuid4())
    jobs[job_id] = {
        "job_id": job_id,
        "repo_url": request.repo_url,
        "team_name": request.team_name,
        "leader_name": request.leader_name,
        "status": "started",
        "current_agent": "Initializing",
        "progress_pct": 0,
        "partial_fixes": [],
        "results": None
    }
    background_tasks.add_task(run_agent_workflow, job_id, request.repo_url, request.team_name, request.leader_name)
    return {"job_id": job_id, "status": "started"}

@app.get("/api/status/{job_id}", response_model=JobStatus)
async def get_status(job_id: str):
    if job_id not in jobs:
        raise HTTPException(status_code=404, detail="Job not found")
    job = jobs[job_id]
    return JobStatus(
        job_id=job["job_id"],
        status=job["status"],
        current_agent=job.get("current_agent"),
        progress_pct=job.get("progress_pct", 0),
        partial_fixes=job.get("partial_fixes", []),
        error=job.get("error")
    )

@app.get("/api/results/{job_id}")
async def get_results(job_id: str):
    if job_id not in jobs:
        raise HTTPException(status_code=404, detail="Job not found")
    job = jobs[job_id]
    if job["status"] != "completed":
        raise HTTPException(status_code=400, detail="Job not completed yet")
    return job.get("results", {})

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

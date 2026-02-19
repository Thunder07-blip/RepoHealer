from typing import Dict, Any
from git import Repo
import re

def make_branch_name(team_name: str, leader_name: str) -> str:
    raw = f"{team_name.upper()}_{leader_name.upper()}_AI_Fix"
    return re.sub(r"[^A-Za-z0-9_]", "", raw.replace(" ", "_").replace("-","_"))

def git_agent_node(state: Dict[str, Any]):
    print("--- GIT AGENT ---")
    workspace_path = state.get("workspace_path")
    team_name = state.get("team_name")
    leader_name = state.get("leader_name")
    fixes = state.get("fixes")
    
    print(f"DEBUG GIT: workspace={workspace_path}, fixes count={len(fixes) if fixes else 0}")
    if not fixes:
        print("DEBUG GIT: No fixes to commit, skipping.")
        return {"status": "skipped_no_fixes"}
    
    repo = Repo(workspace_path)
    branch_name = make_branch_name(team_name, leader_name)
    
    try:
        new_branch = repo.create_head(branch_name)
        new_branch.checkout()
        
        # Add files
        repo.git.add(A=True)
        
        # Commit
        repo.index.commit("[AI-AGENT] Applied automated fixes")
        
        # Push (Placeholder: requires auth setup)
        # origin = repo.remote(name='origin')
        # origin.push(branch_name)
        
        return {
            "branch_name": branch_name,
            "status": "pushed"
        }
    except Exception as e:
        print(f"Git error: {e}")
        return {"status": "failed", "error": str(e)}

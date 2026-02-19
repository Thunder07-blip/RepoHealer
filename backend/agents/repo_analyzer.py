from typing import Dict, Any
from git import Repo
import os
import shutil

def repo_analyzer_node(state: Dict[str, Any]):
    print("--- REPO ANALYZER ---")
    job_id = state["job_id"]
    repo_url = state["repo_url"]
    
    workspace_path = os.path.abspath(f"workspace/{job_id}")
    if os.path.exists(workspace_path):
        shutil.rmtree(workspace_path)
    os.makedirs(workspace_path)

    print(f"Cloning {repo_url} to {workspace_path}")
    try:
        Repo.clone_from(repo_url, workspace_path, depth=1)
    except Exception as e:
        print(f"Error cloning repo: {e}")
        return {"status": "failed", "error": str(e)}

    # Detect language (assume Python for now as per spec)
    language = "python"
    
    # Detect test dirs
    test_dirs = []
    for root, dirs, files in os.walk(workspace_path):
        if "tests" in dirs:
            test_dirs.append(os.path.join(root, "tests"))
        for file in files:
            if file.startswith("test_") or file.endswith("_test.py"):
                test_dirs.append(root)
    test_dirs = list(set(test_dirs))
    
    # Detect dep file
    dep_file = "requirements.txt"
    if not os.path.exists(os.path.join(workspace_path, "requirements.txt")):
        if os.path.exists(os.path.join(workspace_path, "pyproject.toml")):
            dep_file = "pyproject.toml"
        elif os.path.exists(os.path.join(workspace_path, "setup.py")):
            dep_file = "setup.py"

    return {
        "workspace_path": workspace_path,
        "language": language,
        "test_dirs": test_dirs,
        "dep_file": dep_file,
        "status": "analyzing"
    }

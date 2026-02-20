from typing import Dict, Any, List
import docker
import os
import re
from datetime import datetime

def parse_pytest_output(output: str) -> List[Dict]:
    failures = []
    # Regex patterns
    file_line_pattern = re.compile(r"([\w/\.]+\.py):(\d+)")
    test_name_pattern = re.compile(r"FAILED ([\w/\.]+::[\w]+)")
    
    current_failure = None
    lines = output.splitlines()
    
    for i, line in enumerate(lines):
        # Handle "FAILED test_name"
        if "FAILED" in line and "::" in line:
            match = test_name_pattern.search(line)
            if match:
                if current_failure:
                    # Fallback for previous item
                    if "file" not in current_failure:
                         parts = current_failure["test_name"].split("::")
                         if len(parts) > 0 and parts[0].endswith(".py"):
                             current_failure["file"] = parts[0]
                             current_failure["line"] = 1
                    failures.append(current_failure)
                current_failure = {
                    "test_name": match.group(1),
                    "raw_log": line + "\n",
                    "error_msg": ""
                }
        
        # Handle "ERROR collecting file.py" (e.g. ImportError)
        elif "ERROR collecting" in line:
             match = re.search(r"ERROR collecting (.+)", line)
             if match:
                 if current_failure:
                    if "file" not in current_failure:
                         parts = current_failure["test_name"].split("::")
                         if len(parts) > 0 and parts[0].endswith(".py"):
                             current_failure["file"] = parts[0]
                             current_failure["line"] = 1
                    failures.append(current_failure)
                 current_failure = {
                    "test_name": "Collection Error",
                    "raw_log": line + "\n",
                    "error_msg": "Test Collection Failed",
                    "file": match.group(1),
                    "line": 1
                 }
        
        if current_failure:
            current_failure["raw_log"] += line + "\n"
            if line.strip().startswith("E "):
                current_failure["error_msg"] = line.strip()[2:]
            
            # Try to find file and line from traceback
            fl_match = file_line_pattern.search(line)
            if fl_match and "file" not in current_failure:
                current_failure["file"] = fl_match.group(1)
                current_failure["line"] = int(fl_match.group(2))

    if current_failure:
        if "file" not in current_failure:
             parts = current_failure["test_name"].split("::")
             if len(parts) > 0 and parts[0].endswith(".py"):
                 current_failure["file"] = parts[0]
                 current_failure["line"] = 1
        failures.append(current_failure)
    
    # Fallback if no specific failures found but output indicates error
    if not failures and ("FAILED" in output or "ERROR" in output):
         failures.append({
             "test_name": "Generic Failure",
             "file": "tests/test_main.py",
             "line": 1,
             "raw_log": output[-3000:], 
             "error_msg": "Generic error detected (parsing failed)"
         })

    # Check for 0 tests collected (e.g. empty dir or bad filenames)
    if not failures and ("collected 0 items" in output or "no tests ran" in output):
         failures.append({
             "test_name": "Setup Error",
             "file": "tests/test_main.py",
             "line": 1,
             "raw_log": output[-1000:],
             "error_msg": "Pytest found 0 tests. Check filenames (test_*.py) or Docker volume mount."
         })
         
    return failures

def test_runner_node(state: Dict[str, Any]):
    print("--- TEST RUNNER ---")
    workspace_path = state.get("workspace_path")
    if not workspace_path or not os.path.exists(workspace_path):
        return {"status": "failed", "error": "Workspace not found"}
    
    client = docker.from_env()
    
    # Ensure image exists (build if not, but assuming pre-built for speed in agent)
    # Ideally checking or building here. For safety, let's assume it's built or pullable.
    # docker build -t ci-sandbox ./backend/sandbox/
    
    try:
        container = client.containers.run(
            "ci-sandbox",
            command="bash -c 'if [ -f requirements.txt ]; then pip install -r requirements.txt -q; fi && pytest -q --maxfail=20 --tb=short . 2>&1'",
            volumes={workspace_path: {'bind': '/workspace', 'mode': 'rw'}},
            working_dir="/workspace",
            detach=True,
            network_mode="none",
            mem_limit="512m"
        )
        
        exit_code = container.wait(timeout=180)
        logs = container.logs().decode("utf-8")
        container.remove()
        
        print(f"DEBUG: Docker Logs:\n{logs}")
        failures = parse_pytest_output(logs)
        
        return {
            "failures": failures,
            "status": "running_tests",
            "ci_timeline": state.get("ci_timeline", []) + [{
                "iteration": state.get("iteration", 0) + 1,
                "status": "FAILED" if failures else "PASSED",
                "timestamp": datetime.now().isoformat(),
                "details": f"{len(failures)} failures detected"
            }]
        }

    except Exception as e:
        print(f"Docker error: {e}")
        return {"status": "failed", "error": str(e)}

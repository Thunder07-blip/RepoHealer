from typing import Dict, Any
import shutil
import os
import subprocess

def is_test_file(path: str) -> bool:
    return "test_" in path or "_test" in path or "/tests/" in path or path.startswith("tests/")

def patch_validator_node(state: Dict[str, Any]):
    print("--- PATCH VALIDATOR ---")
    fixes = state.get("fixes", [])
    workspace_path = state.get("workspace_path")
    
    validated_fixes = []
    
    for fix in fixes:
        file_path = os.path.join(workspace_path, fix.get("file"))
        if not os.path.exists(file_path):
             continue
             
        # Create backup
        shutil.copy(file_path, file_path + ".bak")
        
        try:
            # Apply fix (assuming fix has new_content or logic to apply)
            # For now, just a placeholder. Real logic needs to parse patch.
            pass
            
            # Run flake8
            result = subprocess.run(["flake8", file_path], capture_output=True, text=True)
            if result.returncode != 0:
                print(f"Flake8 failed: {result.stdout}")
                shutil.move(file_path + ".bak", file_path) # Restore
                continue
                
            # Run targeted test
            # subprocess.run(["pytest", ...])
            
            validated_fixes.append(fix)
            
        except Exception as e:
            print(f"Validation error: {e}")
            if os.path.exists(file_path + ".bak"):
                shutil.move(file_path + ".bak", file_path)
    
    return {
        "fixes": validated_fixes,
        "status": "validating"
    }

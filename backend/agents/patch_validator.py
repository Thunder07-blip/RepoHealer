from typing import Dict, Any
import shutil
import os
import ast
import difflib

def patch_validator_node(state: Dict[str, Any]):
    print("--- PATCH VALIDATOR ---")
    fixes = state.get("fixes", [])
    workspace_path = state.get("workspace_path")
    
    validated_fixes = []
    
    for fix in fixes:
        file_path = os.path.join(workspace_path, fix.get("file"))
        if not os.path.exists(file_path):
            print(f"DEBUG VALIDATOR: File not found: {file_path}")
            continue
            
        # Create backup
        shutil.copy(file_path, file_path + ".bak")
        
        try:
            # Apply fix
            with open(file_path, 'r') as f:
                lines = f.readlines()
            
            original_lines = list(lines) # Copy for diff
            
            start = fix.get("start", 1) - 1
            end = fix.get("end", 1)
            new_lines = [l + "\n" if not l.endswith("\n") else l for l in fix.get("new_lines", [])]
            
            # Replace lines
            lines[start:end] = new_lines
            
            with open(file_path, 'w') as f:
                f.writelines(lines)
            
            # Use Python's built-in AST parser for syntax check (no flake8 style rejections)
            with open(file_path, 'r') as f:
                source = f.read()
            
            try:
                ast.parse(source)
                print(f"DEBUG VALIDATOR: Syntax OK for {file_path}")
            except SyntaxError as se:
                print(f"Syntax error in patch: {se}")
                shutil.move(file_path + ".bak", file_path)  # Restore
                continue
            
            # Compute diff for frontend
            original_lines_str = [l if l.endswith('\n') else l + '\n' for l in original_lines]
            new_lines_str = [l if l.endswith('\n') else l + '\n' for l in lines]
            diff = "".join(difflib.unified_diff(original_lines_str, new_lines_str, fromfile=fix.get("file"), tofile=fix.get("file")))
            
            fix["status"] = "Fixed"
            fix["diff"] = diff
            if not fix.get("fix_string"):
                 fix["fix_string"] = f"Applied fix to lines {start+1}-{end}"
            
            validated_fixes.append(fix)
            print(f"DEBUG VALIDATOR: Fix accepted for {fix.get('file')}")
            
        except Exception as e:
            print(f"Validation error: {e}")
            if os.path.exists(file_path + ".bak"):
                shutil.move(file_path + ".bak", file_path)
    
    return {
        "fixes": validated_fixes,
        "status": "validating"
    }

from typing import Dict, Any, List
import os
import autopep8
import json
from openai import OpenAI
from backend.rag.index import query_index

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def fix_generator_node(state: Dict[str, Any]):
    print("--- FIX GENERATOR ---")
    failures = state.get("failures", [])
    workspace_path = state.get("workspace_path")
    iteration = state.get("iteration", 0)
    
    fixes = state.get("fixes", [])
    
    for f in failures:
        bug_type = f.get("bug_type")
        file_path = f.get("file")
        if not file_path:
            continue
            
        full_path = os.path.join(workspace_path, file_path)
        if not os.path.exists(full_path):
            continue
            
        # Deterministic fixes (Part A)
        if bug_type == "LINTING":
             # Placeholder for F401 removal logic
             pass
        elif bug_type == "INDENTATION":
             try:
                 autopep8.fix_file(full_path, options=autopep8.parse_args(['--select=E1,W1', '--in-place', full_path]))
                 fixes.append({"file": file_path, "status": "proposed", "bug_type": bug_type, "fix_string": "INDENTATION error fixed by autopep8"})
                 continue
             except Exception as e:
                 print(f"Autopep8 failed: {e}")
        
        # RAG + LLM (Part B)
        # 1. Retrieve similar fixes
        error_msg = f.get("error_msg", "")
        # query_index needs index path and corpus path
        # Assuming index is built at startup or exists
        
        # 2. Prepare prompt
        with open(full_path, 'r') as source_file:
            lines = source_file.readlines()
            
        start_line = max(0, f.get("line", 1) - 10)
        end_line = min(len(lines), f.get("line", 1) + 10)
        code_slice = "".join(lines[start_line:end_line])
        
        prompt = f"""Fix this Python error with a minimal patch. Return ONLY valid JSON.
Error type: {bug_type}
Error message: {error_msg}
Code:
{code_slice}

Return JSON: {{"patches":[{{"file":"{file_path}","start":{start_line+1},"end":{end_line},"new_lines":["line1"]}}],"confidence":0.0-1.0}}
"""
        
        try:
            response = client.chat.completions.create(
                model="gpt-4o",
                messages=[{"role": "system", "content": "You are a code-fixing assistant. Return ONLY JSON."},
                          {"role": "user", "content": prompt}]
            )
            content = response.choices[0].message.content
            # Clean possible markdown code blocks
            if content.startswith("```json"):
                content = content[7:-3]
            elif content.startswith("```"):
                content = content[3:-3]
                
            data = json.loads(content)
            if data.get("confidence", 0) >= 0.7:
                fixes.append(data["patches"][0])
                
        except Exception as e:
            print(f"LLM generation failed: {e}")
        
    return {
        "fixes": fixes,
        "status": "generating_fixes",
        "iteration": iteration + 1
    }


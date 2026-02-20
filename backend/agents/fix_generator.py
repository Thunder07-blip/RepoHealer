from typing import Dict, Any, List
import os
import autopep8
import json
from openai import OpenAI
from backend.rag.index import query_index

def get_client():
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        print("WARNING: OPENAI_API_KEY not found in environment.")
        return None
    base_url = "https://openrouter.ai/api/v1" if api_key.startswith("sk-or-v1-") else None
    return OpenAI(api_key=api_key, base_url=base_url)

def fix_generator_node(state: Dict[str, Any]):
    print("--- FIX GENERATOR ---")
    client = get_client()
    if not client:
        return {"status": "failed", "error": "OPENAI_API_KEY missing"}
        
    failures = state.get("failures", [])
    workspace_path = state.get("workspace_path")
    iteration = state.get("iteration", 0)
    
    fixes = state.get("fixes", [])
    
    for f in failures:
        print(f"DEBUG: Processing failure: {f}")
        bug_type = f.get("bug_type")
        file_path = f.get("file")
        if not file_path:
            print("DEBUG: No file path in failure")
            continue
            
        full_path = os.path.join(workspace_path, file_path)
        if not os.path.exists(full_path):
            print(f"DEBUG: File not found: {full_path}")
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
        
        # 2. Prepare prompt - read the failing test file and try to find the source file
        with open(full_path, 'r') as source_file:
            test_code = source_file.read()
        
        # Try to find source file - look for main.py or src/main.py
        src_code = ""
        src_file_path = ""
        for candidate in ["main.py", "src/main.py", "app.py", "src/app.py"]:
            candidate_full = os.path.join(workspace_path, candidate)
            if os.path.exists(candidate_full):
                with open(candidate_full, 'r') as sf:
                    src_code = sf.read()
                src_file_path = candidate
                break
        
        prompt = f"""You are a Python debugging assistant. Tests are failing. The bug is likely in the SOURCE FILE, not the test file.
Failing test file ({file_path}):
{test_code}

Source file ({src_file_path if src_file_path else 'not found'}):
{src_code if src_code else 'not found'}

Error type: {bug_type}
Test failure: {f.get('raw_log', '')}

Identify the bug (most likely in the source file) and return a minimal fix as JSON.
Return ONLY valid JSON in this exact format:
{{"patches":[{{"file":"<relative file path>","start":<start line number>,"end":<end line number>,"new_lines":["<line1>","<line2>"]}}],"confidence":<0.0-1.0>}}

Fix the SOURCE file if the logic is wrong there. Only fix the test file if the test itself is wrong."""
        
        try:
            response = client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "system", "content": "You are a code-fixing assistant. Return ONLY JSON."},
                          {"role": "user", "content": prompt}]
            )
            content = response.choices[0].message.content
            # Clean possible markdown code blocks
            if content.startswith("```json"):
                content = content[7:-3]
            elif content.startswith("```"):
                content = content[3:-3]
                
            print(f"DEBUG: LLM Response: {content}")
            data = json.loads(content)
            if data.get("confidence", 0) >= 0.7:
                fixes.append(data["patches"][0])
            else:
                print(f"DEBUG: Low confidence: {data.get('confidence')}")
                
        except Exception as e:
            print(f"LLM generation failed: {e}")
        
    return {
        "fixes": fixes,
        "status": "generating_fixes",
        "iteration": iteration + 1
    }


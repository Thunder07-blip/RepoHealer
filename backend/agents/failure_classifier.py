from typing import Dict, Any, List
import re

def classify_failure(msg: str) -> str:
    if re.search(r"F401.*imported but unused", msg):
        return "LINTING"
    elif re.search(r"E302|E303|W291|W293|E501", msg):
        return "LINTING"
    elif re.search(r"SyntaxError", msg):
        return "SYNTAX"
    elif re.search(r"IndentationError|unexpected indent", msg):
        return "INDENTATION"
    elif re.search(r"ModuleNotFoundError|ImportError", msg):
        return "IMPORT"
    elif re.search(r"TypeError", msg):
        return "TYPE_ERROR"
    else:
        return "LOGIC"

def failure_classifier_node(state: Dict[str, Any]):
    print("--- FAILURE CLASSIFIER ---")
    failures = state.get("failures", [])
    
    classified_failures = []
    for f in failures:
        bug_type = classify_failure(f.get("error_msg", ""))
        f["bug_type"] = bug_type
        classified_failures.append(f)
        
    return {
        "failures": classified_failures,
        "status": "classifying"
    }

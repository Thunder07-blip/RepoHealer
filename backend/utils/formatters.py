def format_fix_string(bug_type: str, file: str, line: int, detail: str = "") -> str:
    if bug_type == "LINTING":
        return f"LINTING error in {file} line {line} → Fix: remove the import statement"
    elif bug_type == "SYNTAX":
        return f"SYNTAX error in {file} line {line} → Fix: added missing colon"
    elif bug_type == "IMPORT":
        return f"IMPORT error in {file} → Fix: corrected module import path"
    elif bug_type == "INDENTATION":
        return f"INDENTATION error in {file} line {line} → Fix: corrected indentation"
    elif bug_type == "TYPE_ERROR":
        return f"TYPE_ERROR in {file} line {line} → Fix: corrected type mismatch"
    elif bug_type == "LOGIC":
        return f"LOGIC error in {file} line {line} → Fix: corrected logic in {detail}"
    return f"{bug_type} error in {file}"

def format_commit_message(bug_type: str, file: str, line: int) -> str:
    return f"[AI-AGENT] Fix {bug_type} error in {file} line {line}"

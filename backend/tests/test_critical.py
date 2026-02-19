import pytest
import sys
import os
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "../..")))

from backend.agents.git_agent import make_branch_name
from backend.utils.formatters import format_commit_message, format_fix_string
from backend.agents.patch_validator import is_test_file

def test_branch_name_format():
    assert make_branch_name("Rift Organisers", "Saiyam Kumar") == "RIFT_ORGANISERS_SAIYAM_KUMAR_AI_Fix"
    assert make_branch_name("team-a", "john doe") == "TEAM_A_JOHN_DOE_AI_Fix"

def test_commit_prefix():
    msg = format_commit_message("LINTING", "src/utils.py", 15)
    assert msg.startswith("[AI-AGENT]")

def test_fix_strings():
    assert format_fix_string("LINTING","src/utils.py",15) == "LINTING error in src/utils.py line 15 → Fix: remove the import statement"
    assert format_fix_string("SYNTAX","src/main.py",42) == "SYNTAX error in src/main.py line 42 → Fix: added missing colon"

def test_never_modifies_tests():
    assert is_test_file("tests/test_utils.py") == True
    assert is_test_file("src/utils.py") == False

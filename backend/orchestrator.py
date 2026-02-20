from typing import TypedDict, List, Dict, Any, Annotated
from langgraph.graph import StateGraph, END
import operator

class AgentState(TypedDict):
    job_id: str
    repo_url: str
    team_name: str
    leader_name: str
    workspace_path: str
    failures: List[Dict]
    fixes: List[Dict]
    ci_timeline: List[Dict]
    iteration: int
    status: str
    final_ci_status: str
    start_time: str
    end_time: str
    update_status: Any # Callable[[str], None]

from backend.agents.repo_analyzer import repo_analyzer_node
from backend.agents.test_runner import test_runner_node
from backend.agents.failure_classifier import failure_classifier_node
from backend.agents.fix_generator import fix_generator_node
from backend.agents.patch_validator import patch_validator_node
from backend.agents.git_agent import git_agent_node
from backend.agents.ci_monitor import ci_monitor_node

# Build graph
workflow = StateGraph(AgentState)

import time

def create_wrapper(node_func, display_name):
    def wrapper(state: AgentState):
        # Use simple callback approach - strongest guarantee of shared state
        updater = state.get("update_status")
        if updater and callable(updater):
            try:
                updater(display_name)
            except Exception as e:
                print(f"Error updating status: {e}")
        
        # DEMO MODE: Sleep to allow UI to catch the status update
        time.sleep(2)
                
        return node_func(state)
    return wrapper

workflow.add_node("repo_analyzer", create_wrapper(repo_analyzer_node, "Repo Analyzer"))
workflow.add_node("test_runner", create_wrapper(test_runner_node, "Test Runner"))
workflow.add_node("failure_classifier", create_wrapper(failure_classifier_node, "Failure Classifier"))
workflow.add_node("fix_generator", create_wrapper(fix_generator_node, "Fix Generator"))
workflow.add_node("patch_validator", create_wrapper(patch_validator_node, "Patch Validator"))
workflow.add_node("git_agent", create_wrapper(git_agent_node, "Git Agent"))
workflow.add_node("ci_monitor", create_wrapper(ci_monitor_node, "CI Monitor"))

workflow.set_entry_point("repo_analyzer")
workflow.add_edge("repo_analyzer", "test_runner")
workflow.add_edge("test_runner", "failure_classifier")
workflow.add_edge("failure_classifier", "fix_generator")
workflow.add_edge("fix_generator", "patch_validator")
workflow.add_edge("patch_validator", "git_agent")
workflow.add_edge("git_agent", "ci_monitor")
workflow.add_edge("ci_monitor", END)

app = workflow.compile()

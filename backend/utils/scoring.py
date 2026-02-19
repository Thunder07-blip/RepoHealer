from datetime import datetime

def calc_score(start_time: str, end_time: str, commits_used: int, base: int = 100) -> dict:
    try:
        start_dt = datetime.fromisoformat(start_time)
        end_dt = datetime.fromisoformat(end_time)
        elapsed = (end_dt - start_dt).seconds
    except ValueError:
        elapsed = 0

    score = base
    if elapsed < 300:
        score += 10  # speed bonus for under 5 minutes
    
    score -= max(0, (commits_used - 20)) * 2  # 2 point penalty per commit over 20
    
    return {"score": score, "time_seconds": elapsed, "commits": commits_used}

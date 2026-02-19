# AI CI Fix Agent Tasks

- [x] Build the `ci-sandbox` Docker image <!-- id: 0 -->
- [x] Fix `test_runner.py` to handle missing `requirements.txt` <!-- id: 1 -->
- [x] Fix `test_runner.py` to find tests recursively (`pytest .`) <!-- id: 2 -->
- [x] Fix `test_runner.py` regex to extract file paths from test names <!-- id: 3 -->
- [x] Fix `fix_generator.py` to handle OpenRouter API keys <!-- id: 4 -->
- [x] Switch `fix_generator.py` to `gpt-4o-mini` to avoid credit limits <!-- id: 5 -->
- [x] Verify full end-to-end repair flow <!-- id: 6 -->
- [x] Improve `fix_generator` to consider source files, not just test files <!-- id: 7 -->
- [x] Replace `flake8` with `ast` validation to accept valid fixes <!-- id: 8 -->
- [x] Fix Git Agent to commit and push changes (checked out new branch `API_CALLERS__PRATIK_AI_Fix`) <!-- id: 9 -->
- [x] Fix UI status to display "Fixed" and show diffs correctly <!-- id: 10 -->
- [x] Verified success with user verification (Fix applied and diff shown) <!-- id: 11 -->
- [x] Improve test runner robustness with generic fallback for collection errors <!-- id: 12 -->

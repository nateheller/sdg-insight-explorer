from pathlib import Path
import sys
r=Path(__file__).parent
h=(r/"index.html").read_text();a=(r/"app.js").read_text()
checks={
"legacy scatter call removed":'getElementById("scatter")' not in a,
"state-progress canvas exists":'id="svpChart"' in h,
"third data file fetched":'sdg7_state_vs_progress_v0.1.json' in a,
"state data assigned":'STATE_PROGRESS_DATA=svpdata;' in a,
"new explorer initialized":'initStateProgress();' in a,
"valid geography jump target":'getElementById("geography")' not in a,
}
for k,v in checks.items():print(("PASS" if v else "FAIL"),"-",k)
if not all(checks.values()):sys.exit(1)
print("PASS: v0.4.2 runtime wiring")

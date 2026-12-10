from pathlib import Path
import json,re,sys
r=Path(__file__).parent
a=(r/"app.js").read_text()
d=json.loads((r/"data/sdg7_explorer_v0.1.json").read_text())
by={g["display_name"]:g for g in d["geographies"]}
cr=by["Costa Rica"]; me=by["Montenegro"]
checks={
"new status vocabulary":all(x in a for x in ["Benchmark reached","On pace for 2030","More progress needed for 2030"]),
"old status vocabulary removed":all(x not in a for x in ['return "At analytical benchmark"','return "Recent pace is sufficient"','return "Recent pace is insufficient"']),
"signed-zero cleanup":"cleanZero" in a,
"adaptive pace precision":"pacePairDisplay" in a and "digits=2" in a,
"Costa Rica edge values":cr["derived"]["recent_pace_2020_2024_pp_per_year"]==-0.025 and cr["derived"]["required_pace_2024_2030_pp_per_year"]==0.03333333333333333 and cr["derived"]["recent_pace_sufficient_for_2030"] is False,
"Montenegro benchmark":me["state"]["current_2024_percent"]==100.0 and me["derived"]["remaining_gap_to_100_pp"]==0.0,
}
for k,v in checks.items():print(("PASS" if v else "FAIL"),"-",k)
if not all(checks.values()):sys.exit(1)
print("PASS: v0.4.4 2030 language and precision contract")

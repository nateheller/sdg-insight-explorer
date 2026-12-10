from pathlib import Path
import json,sys
d=json.loads((Path(__file__).parent/"data/sdg7_state_vs_progress_v0.1.json").read_text())
checks={"251 records":len(d["records"])==251,"no rank fields":all(not any("rank" in k.lower() or "score" in k.lower() for k in r) for r in d["records"]),"explicit no-ranking policy":"No ranks" in d["contract"]["ranking_policy"],"descriptive boundary":"not rankings" in d["semantics"]["interpretation_boundary"],"eligible plot":sum(r["eligible_for_plot"] for r in d["records"])>200,"Rwanda values":any(r["presentation_name"]=="Rwanda" and r["access_2024_percent"]==72.0 and r["change_2015_2024_pp"]==49.2 for r in d["records"]),"global retained":any(r["source_area_name"]=="World" and r["presentation_name"]=="Global" for r in d["records"])}
for k,v in checks.items():print(("PASS" if v else "FAIL"),"-",k)
print("Eligible plotted:",sum(r["eligible_for_plot"] for r in d["records"]))
if not all(checks.values()):sys.exit(1)
print("PASS: deterministic non-ranking State vs. Progress contract")
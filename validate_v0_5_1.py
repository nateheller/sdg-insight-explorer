from pathlib import Path
import json,sys
r=Path(__file__).parent
h=(r/"index.html").read_text()
a=(r/"app.js").read_text()
c=(r/"styles.css").read_text()
d=json.loads((r/"data/sdg7_2030_discovery_v0.1.json").read_text())
checks={
 "03 uses standard step":'<span class="step">03</span><h2>Progress toward 2030</h2>' in h,
 "no section-num 03":'<span class="section-num">03</span>' not in h,
 "stable active sizing":'.p2030-status-card.active{border-color:#0f766e;outline-color:#0f766e;background:#f4fbfa}' in c,
 "no active padding shift":'.p2030-status-card.active{border:2px solid #0f766e;padding:15px' not in c,
 "no pace-test reader language":"deterministic pace test" not in h.lower() and "deterministic pace test" not in a.lower(),
 "no pace-arithmetic reader language":"deterministic pace arithmetic" not in h.lower(),
 "plain language on pace":"fast enough to close the remaining gap" in a,
 "plain language more needed":"would need to accelerate" in a,
 "classification counts unchanged":d["counts"]=={"BENCHMARK_REACHED":134,"ON_PACE_FOR_2030":20,"MORE_PROGRESS_NEEDED":96,"ASSESSMENT_UNAVAILABLE":1},
}
for k,v in checks.items():print(("PASS" if v else "FAIL"),"-",k)
if not all(checks.values()):sys.exit(1)
print("PASS: v0.5.1 comprehension and styling pass")

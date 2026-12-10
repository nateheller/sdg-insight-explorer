from pathlib import Path
import json,sys
r=Path(__file__).parent
d=json.loads((r/"data/sdg7_2030_discovery_v0.1.json").read_text())
h=(r/"index.html").read_text();a=(r/"app.js").read_text()
checks={
"251 ALLAREA records":len(d["records"])==251,
"counts sum":sum(d["counts"].values())==251,
"benchmark count":d["counts"]["BENCHMARK_REACHED"]==134,
"on-pace count":d["counts"]["ON_PACE_FOR_2030"]==20,
"more-progress count":d["counts"]["MORE_PROGRESS_NEEDED"]==96,
"unavailable count":d["counts"]["ASSESSMENT_UNAVAILABLE"]==1,
"no ranking policy":"No ranks" in d["contract"]["ranking_policy"],
"not forecast":"not forecasts" in d["interpretation_boundary"],
"section present":'id="progress-2030"' in h,
"story renumbered":'<span class="step">04</span><h2>Explore the story</h2>' in h,
"method renumbered":'<span class="step">05</span><h2>How was this determined?</h2>' in h,
"2030 artifact loaded":"sdg7_2030_discovery_v0.1.json" in a,
"handoff wired":"p2030Explore" in a and 'getElementById("geoSelect")' in a,
}
for k,v in checks.items():print(("PASS" if v else "FAIL"),"-",k)
if not all(checks.values()):sys.exit(1)
print("PASS: v0.5 deterministic non-ranking 2030 discovery")

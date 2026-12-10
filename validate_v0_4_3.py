from pathlib import Path
import sys
r=Path(__file__).parent
h=(r/"index.html").read_text();a=(r/"app.js").read_text()
checks={
"Explore the story label":"Explore the story" in h,
"hover tooltip":'id="svpTooltip"' in h and "showSVPHover" in a,
"zoom reset":'id="svpResetZoom"' in h and "applySVPZoom" in a,
"two-point selection":"svpComparison" in a and "svpCompareMode" in a,
"persistent selection":'id="svpSelectionSummary"' in h,
"compare another control":'id="svpCompareAnother"' in h,
"single handoff":"Explore this area" in a,
"comparison handoff":"Explore comparison" in a,
"existing comparison toggle wired":'getElementById("compareToggle")' in a,
"existing comparison selector wired":'getElementById("compareSelect")' in a,
"non-ranking language":"curiosity, not competition" in a,
}
for k,v in checks.items():print(("PASS" if v else "FAIL"),"-",k)
if not all(checks.values()):sys.exit(1)
print("PASS: v0.4.3 discovery interaction contract")

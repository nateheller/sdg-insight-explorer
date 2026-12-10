from pathlib import Path
import re, sys

root=Path(__file__).parent
app=(root/"app.js").read_text(encoding="utf-8")
css=(root/"styles.css").read_text(encoding="utf-8")
readme=(root/"README.md").read_text(encoding="utf-8")

checks = {
    "semantic layer declared": "Semantic Translation Layer v0.1" in app,
    "formal subject vocabulary": all(x in app for x in ['GEOGRAPHY:"GEOGRAPHY"','GLOBAL:"GLOBAL"','REGION:"REGION"','SUBREGION:"SUBREGION"','ANALYTICAL_GROUP:"ANALYTICAL_GROUP"']),
    "global level phrasing": "global electricity-access level" in app,
    "geography peer phrasing": '"ahead of"' in app and '"behind"' in app,
    "comparison narrative centralized": "function comparisonNarrative" in app,
    "comparison product visually distinct": ".comparison-product{" in css,
    "caution separated": ".comparison-caution{" in css and "border-bottom" in css,
    "architecture documented": "Semantic translation" in readme,
    "sixth-grade comprehension test documented": "sixth grader" in readme,
    "no legacy Global peer sentence": "behind ${displayName(compare)}" not in app,
}
failed=[k for k,v in checks.items() if not v]
for k,v in checks.items():
    print(("PASS" if v else "FAIL"), "-", k)
if failed:
    print("\nFAILED:", ", ".join(failed))
    sys.exit(1)
print("\nPASS: v0.3.2 semantic/comprehension hardening checks")

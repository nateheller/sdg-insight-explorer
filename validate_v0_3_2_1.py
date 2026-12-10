from pathlib import Path
import sys
root=Path(__file__).parent
app=(root/"app.js").read_text(encoding="utf-8")
css=(root/"styles.css").read_text(encoding="utf-8")
checks={
 "meaning function exists":"function comparisonMeaning" in app,
 "meaning precedes evidence":"comparisonMeaning(primary,comparison,c)" in app,
 "causal note inside comparison product":'It does not explain why these changes occurred.' in app,
 "asterisk qualification":'caution-mark' in app,
 "qualification visually integrated":".comparison-caution{" in css and "border-top" in css,
 "global meaning language":"gap with the global level" in app,
}
for k,v in checks.items(): print(("PASS" if v else "FAIL"), "-", k)
if not all(checks.values()): sys.exit(1)
print("\nPASS: v0.3.2.1 Meaning → Evidence → Interpretation refinement")

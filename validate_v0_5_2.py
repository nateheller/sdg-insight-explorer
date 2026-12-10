from pathlib import Path
import sys
r=Path(__file__).parent
c=(r/"styles.css").read_text()
checks={
 "global section subtitle rule":".section-title > p{" in c,
 "bounded desktop width":"width:min(430px,42%)" in c,
 "right aligned wrapped lines":"text-align:right" in c,
 "mobile returns left":"text-align:left" in c,
 "pretty wrapping":"text-wrap:pretty" in c,
}
for k,v in checks.items(): print(("PASS" if v else "FAIL"),"-",k)
if not all(checks.values()): sys.exit(1)
print("PASS: v0.5.2 reusable section-header alignment")

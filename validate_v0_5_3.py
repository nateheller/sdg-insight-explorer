from pathlib import Path
import sys
c=(Path(__file__).parent/"styles.css").read_text()
last=c.rfind("/* v0.5.3")
tail=c[last:]
checks={
 "v0.5.3 override present":last>=0,
 "block stays right positioned":"margin-left:auto" in tail,
 "wrapped text left aligned":"text-align:left" in tail,
 "bounded width":"width:min(430px,42%)" in tail,
}
for k,v in checks.items(): print(("PASS" if v else "FAIL"),"-",k)
if not all(checks.values()): sys.exit(1)
print("PASS: subtitle block right-positioned; wrapped lines share left edge")

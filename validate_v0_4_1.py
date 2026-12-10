from pathlib import Path
import sys
r=Path(__file__).parent
h=(r/"index.html").read_text();c=(r/"styles.css").read_text();a=(r/"app.js").read_text()
checks={"single state-progress section":h.count('id="state-progress"')==1,"section inside html":h.find('id="state-progress"')<h.find("</main>"),"state before geography":h.find('id="state-progress"')<h.find('id="geoSelect"'),"nothing after html":h.strip().endswith("</html"),"canvas contained":"Math.max(600" not in a,"integrated grid":"State vs Progress integrated layout" in c}
for k,v in checks.items():print(("PASS" if v else "FAIL"),"-",k)
if not all(checks.values()):sys.exit(1)
print("PASS: v0.4.1 DOM placement and layout containment")
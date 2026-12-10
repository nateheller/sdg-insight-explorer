from pathlib import Path
import json,re
root=Path(__file__).parent
html=(root/'index.html').read_text()
js=(root/'app.js').read_text()
d=json.loads((root/'data/sdg7_equity_access_contract_v0.2.json').read_text())
checks={
'v0.6 title':'SDG Insight Explorer v0.6' in html,
'equity section':'id="equity-access"' in html and 'Is access shared?' in html,
'section numbering':all(x in html for x in ['<span class="step">04</span><h2>Is access shared?</h2>','<span class="step">05</span><h2>Explore the story</h2>','<span class="step">06</span><h2>How was this determined?</h2>']),
'equity contract promoted':d['contract']['status']=='PROMOTED_AFTER_ACCEPTANCE',
'251 areas':len(d['areas'])==251,
'global validated':d['global_summary']['gap_change_2015_2024_pp']==-6.4,
'js loads equity':'sdg7_equity_access_contract_v0.2.json' in js and 'initEquityAccess()' in js,
'no ranking':'Their order is not a ranking.' in html,
'causal caution':'A narrower urban-rural difference does not automatically mean rural access improved.' in html,
}
for k,v in checks.items():print(('PASS' if v else 'FAIL'),k)
assert all(checks.values())
print('PASS v0.6 static validation')

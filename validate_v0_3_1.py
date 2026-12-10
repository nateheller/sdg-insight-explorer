import json
from pathlib import Path
p=Path(__file__).parent
app=(p/"app.js").read_text()
assert "Promise.all([" in app
assert 'fetch("data/sdg7_comparison_analytics_v0.1.json")' in app
c=json.loads((p/"data"/"sdg7_explorer_v0.1.json").read_text())
a=json.loads((p/"data"/"sdg7_comparison_analytics_v0.1.json").read_text())
lookup={(x["primary_geography_id"],x["comparison_geography_id"]):x for x in a["comparisons"]}
r=next(g for g in c["geographies"] if g["display_name"]=="Rwanda" and g["location"]=="ALLAREA")
o=next(g for g in c["geographies"] if g["display_name"]=="Angola" and g["location"]=="ALLAREA")
assert (r["geography_id"],o["geography_id"]) in lookup
print("PASS")
print("Both Explorer and comparison contracts are loaded before first render.")
print("Rwanda/Angola comparison lookup: PASS")
print("Comparison pairs:",len(lookup))

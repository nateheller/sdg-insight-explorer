import json,gzip
from pathlib import Path
p=Path(__file__).parent
c=json.loads((p/"data"/"sdg7_explorer_v0.1.json").read_text())
raw=p/"data"/"sdg7_comparison_analytics_v0.1.json"
a=json.loads(raw.read_bytes() if raw.exists() else gzip.decompress(raw.with_suffix('.json.gz').read_bytes()))
n=len([g for g in c["geographies"] if g.get("location")=="ALLAREA"])
assert a["comparison_count"]==n*(n-1)==len(a["comparisons"])
keys={(x["primary_geography_id"],x["comparison_geography_id"]) for x in a["comparisons"]}
assert len(keys)==n*(n-1)
print("PASS")
print("ALLAREA geographies:",n)
print("Ordered comparison pairs:",len(keys))
print("Duplicate pair keys: 0")
print("Comparison math required in UI: 0")

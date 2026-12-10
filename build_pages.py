"""Package the static Explorer without changing analytical values."""
from pathlib import Path
import gzip
import json
import shutil

ROOT = Path(__file__).resolve().parent
DIST = ROOT / 'dist'
DATA = ROOT / 'data'
COMPARISON = DATA / 'sdg7_comparison_analytics_v0.1.json'
PACKED = COMPARISON.with_suffix('.json.gz')

def build():
    if COMPARISON.exists():
        original = json.loads(COMPARISON.read_bytes())
        payload = json.dumps(original, ensure_ascii=False, separators=(',', ':')).encode()
        PACKED.write_bytes(gzip.compress(payload, compresslevel=9, mtime=0))
        assert json.loads(gzip.decompress(PACKED.read_bytes())) == original
    if not PACKED.exists():
        raise FileNotFoundError('The packaged comparison data is missing.')
    (DIST / 'data').mkdir(parents=True, exist_ok=True)
    for name in ['index.html', 'styles.css', 'app.js', 'favicon.svg']:
        shutil.copy2(ROOT / name, DIST / name)
    for name in ['sdg7_explorer_v0.1.json', 'sdg7_state_vs_progress_v0.1.json',
                 'sdg7_2030_discovery_v0.1.json', 'sdg7_equity_access_contract_v0.2.json',
                 'sdg7_comparison_analytics_v0.1.json.gz']:
        shutil.copy2(DATA / name, DIST / 'data' / name)
    (DIST / '.nojekyll').touch()
    print('Static Pages package ready:', DIST)

if __name__ == '__main__':
    build()

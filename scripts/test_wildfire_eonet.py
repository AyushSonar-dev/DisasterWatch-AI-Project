import sys
from pathlib import Path
from pathlib import Path
import importlib.util

pkg_path = Path(__file__).resolve().parent.parent / "Functions" / "Wildlife-predictor" / "main.py"
spec = importlib.util.spec_from_file_location("wildfire_predictor_main", pkg_path)
mod = importlib.util.module_from_spec(spec)
assert spec and spec.loader
spec.loader.exec_module(mod)
main = mod.main


# Add project root to sys.path so Python can find 'functions'
sys.path.append(str(Path(__file__).resolve().parent.parent))



class DummyRes:
    def json(self, data, status=200):
        print("Status:", status)
        print(data)

res = DummyRes()
main({}, res)

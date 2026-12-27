"""Start a new Short: check that its plan is different enough, then make its folder with empty drawing files.

    python tools/make-short/new_short.py short-<slug>

Needs scripts/short-<slug>/plan.csv first (copy tools/make-short/plan.csv). See design/make-a-short.md.
"""
import shutil, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
if len(sys.argv) != 2 or not sys.argv[1].startswith('short-'): sys.exit(__doc__)
target = HERE.parents[1] / 'episodes' / sys.argv[1]
if target.exists(): sys.exit(f'{target} is already there')
if subprocess.run([sys.executable, str(HERE / 'check_variety.py'), sys.argv[1]]).returncode: sys.exit('change the plan first')
shutil.copytree(HERE / 'starter', target)
print(f'made episodes/{sys.argv[1]}')

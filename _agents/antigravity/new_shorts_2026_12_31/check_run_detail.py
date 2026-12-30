import json, urllib.request

def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'knitter-check'})
    return json.loads(urllib.request.urlopen(req, timeout=20).read().decode())

for rid in [52825337053, 52831827991, 52831843364, 52831859482]:
    r = get(f'https://api.github.com/repos/aneesibrahim95/knitter-videos/actions/runs/{rid}')
    jobs = get(r['jobs_url']).get('jobs', [])
    print(f"\nRUN {rid} ({r['head_branch']}): status={r['status']} conclusion={r['conclusion']} updated={r['updated_at']}")
    for j in jobs:
        print(f"  job {j['id']}: status={j['status']} conclusion={j['conclusion']} runner={j['runner_name']} started={j['started_at']}")
        for s in j.get('steps', []):
            print(f"    step {s['number']} {s['name']}: {s['status']} / {s['conclusion']}")

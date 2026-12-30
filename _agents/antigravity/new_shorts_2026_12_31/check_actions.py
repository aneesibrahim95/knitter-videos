import json, urllib.request

url = 'https://api.github.com/repos/aneesibrahim95/knitter-videos/actions/runs?per_page=40'
req = urllib.request.Request(url, headers={'User-Agent': 'knitter-check'})
data = json.loads(urllib.request.urlopen(req, timeout=20).read().decode())
runs = data.get('workflow_runs', [])
print(f'Total runs returned: {len(runs)}')
for r in runs:
    print(f"{r['id']}  {r['status']:11}  {str(r['conclusion']):10}  {r['head_branch']:46}  {r['created_at']}")

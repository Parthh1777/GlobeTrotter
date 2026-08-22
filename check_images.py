import urllib.request
import re

with open('frontend/src/data.ts', 'r', encoding='utf-8') as f:
    content = f.read()

ids = re.findall(r'img\([\'"](.*?)[\'"]', content)
for i in ids:
    url = f'https://images.unsplash.com/photo-{i}?w=800&h=600&fit=crop&auto=format'
    try:
        req = urllib.request.Request(url, method='HEAD')
        res = urllib.request.urlopen(req)
        print(f'OK: {i}')
    except Exception as e:
        print(f'FAIL: {i} - {e}')

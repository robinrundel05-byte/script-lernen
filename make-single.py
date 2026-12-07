#!/usr/bin/env python3
"""Baut skript-lernen.html (alles in einer Datei, ohne externe Anfragen) und skript-lernen.zip aus dem Quellordner."""
import base64, re, urllib.parse, os, zipfile
os.chdir(os.path.dirname(os.path.abspath(__file__)))
html = open('index.html').read()
html = html.replace('<link rel="stylesheet" href="styles.css">', '<style>\n' + open('styles.css').read() + '\n</style>')
def b64(f): return base64.b64encode(open(f, 'rb').read()).decode()
for ic in ['apple-touch-icon.png', 'icon-192.png']:
    html = html.replace('href="icons/' + ic + '"', 'href="data:image/png;base64,' + b64('icons/' + ic) + '"')
man = open('manifest.webmanifest').read().replace('"icons/icon-192.png"', '"data:image/png;base64,' + b64('icons/icon-192.png') + '"').replace('"icons/icon-512.png"', '"data:image/png;base64,' + b64('icons/icon-512.png') + '"')
html = html.replace('<link rel="manifest" href="manifest.webmanifest">', '<link rel="manifest" href="data:application/manifest+json,' + urllib.parse.quote(man) + '">')
html = re.sub(r'<script src="([^"]+)"></script>', lambda m: '<script>\n' + open(m.group(1)).read().replace('</script', '<\\/script') + '\n</script>', html)
open('skript-lernen.html', 'w').write(html)
files = ['.nojekyll','index.html','styles.css','manifest.webmanifest','sw.js','README.md','make-single.py','skript-lernen.html'] + ['js/'+f for f in sorted(os.listdir('js'))] + ['icons/'+f for f in sorted(os.listdir('icons'))]
with zipfile.ZipFile('skript-lernen.zip', 'w', zipfile.ZIP_DEFLATED) as z:
    for f in files: z.write(f, 'skript-lernen/' + f)
print('ok', len(html))

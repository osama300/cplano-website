"""Build the portable preview without external libraries."""
from pathlib import Path
from base64 import b64encode
import json

root = Path(__file__).parent
def embed(name):
    asset = root / 'assets' / name
    mime = 'font/woff2' if name.endswith('.woff2') else 'image/webp'
    return 'data:' + mime + ';base64,' + b64encode(asset.read_bytes()).decode()

html = (root / 'index.html').read_text()
css = (root / 'style.css').read_text()
js = (root / 'main.js').read_text()
html = '\n'.join(line for line in html.splitlines() if 'rel="preload"' not in line)
for weight in ('Regular','Bold'):
    asset = 'thmanyahsans-'+weight+'.woff2'
    css = css.replace('assets/'+asset, embed(asset))

# Share one embedded copy of each photo between HTML, CSS and the studio.
photos = {p.stem: embed(p.name) for p in (root/'assets').glob('*.webp')}
for stem in photos:
    path = 'assets/'+stem+'.webp'
    html = html.replace('src="'+path+'"', 'data-photo="'+stem+'"')
    css = css.replace('url('+path+')','var(--photo-'+stem+')')
init = """
for(const [key,path] of Object.entries(photos)){
  document.documentElement.style.setProperty('--photo-'+key,'url("'+path+'")');
}
for(const el of document.querySelectorAll('[data-photo]')) el.src=photos[el.dataset.photo];
"""
js = js.replace("'assets/'+materials[i][2]+'.webp'",'photos[materials[i][2]]')
js = js.replace("assets/'+src+'.webp","'+photos[src]+'")
js = js.replace("'assets/'+scenes[room][0]+'.webp'", 'photos[scenes[room][0]]')
js = 'const photos='+json.dumps(photos)+';'+init+js
html = html.replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>')
html = html.replace('<script defer src="main.js"></script>','').replace('</body>','<script>'+js+'</script></body>')
assert 'assets/' not in html
(root.parent/'cPlano.html').write_text(html)

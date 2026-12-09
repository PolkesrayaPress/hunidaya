from pathlib import Path
from zipfile import ZipFile
from bs4 import BeautifulSoup
import hashlib,json,subprocess,sys,re,tempfile
p=Path(__file__).resolve().parents[1]; base=Path(sys.argv[1]); expected='9ed938342f45a152d1a5be08009b7ae3f4e015244264666ffbd07f1b5e63ad53'
checks=[]
def ck(name,cond):
 assert cond,name
 checks.append(name);print('PASS',name)
ck('baseline identity',hashlib.sha256(base.read_bytes()).hexdigest()==expected)
with ZipFile(base) as z:
 old=z.read('index.html').decode();new=(p/'index.html').read_text();a=BeautifulSoup(old,'html.parser');b=BeautifulSoup(new,'html.parser')
 norm=lambda s:s.replace('1.8.0-alpha1','1.7.0-beta1')
 inline=lambda soup:[t.get_text() for t in soup.find_all('script') if not t.get('src')]
 ck('legacy inline scripts unchanged except version',[norm(x) for x in inline(b)]==inline(a))
 ck('inline CSS unchanged',[t.get_text() for t in a('style')]==[t.get_text() for t in b('style')])
 for n in ['assets/ux.css','assets/planning.js','assets/reserve.js','assets/Housing.webp','assets/hero-fallback.svg','manifest.webmanifest','PHOTO_LICENSE.md']+[n for n in z.namelist() if n.startswith('icons/')]:
  ck('unchanged '+n,(p/n).read_bytes()==z.read(n))
 ck('route-only ux.js',(p/'assets/ux.js').read_text()==z.read('assets/ux.js').decode().replace("['panduan','keamanan','beranda']","['panduan','keamanan','beranda','persiapan']"))
 ck('footer identities preserved', [norm(str(t)) for t in b('footer')]==[str(t) for t in a('footer')])
 ids=lambda soup:[t['id'] for t in soup.find_all(id=True)]
 from collections import Counter
 c0=Counter(ids(a));c1=Counter(ids(b));ck('legacy IDs preserved, no added duplicate IDs',all(c1[k]==v for k,v in c0.items()) and all(v==1 for k,v in c1.items() if k not in c0))
 ck('new route and legacy views',set(t['data-huni-view'] for t in b.select('[data-huni-view]'))==set(t['data-huni-view'] for t in a.select('[data-huni-view]'))|{'persiapan'} and b.select_one('[data-huni-page=persiapan]')['href']=='#persiapan')
 ck('new controls count',len(b.select('#hr-home [data-hr-check]'))==12 and len(b.select('#hr-doc [data-hr-check]'))==12 and len(b.select('[data-hr-cost]'))==17 and len(b.select('.hr-question'))==10)
 ck('new labels target existing IDs',all(b.find(id=t['for']) for t in b.select('#huni-persiapan label[for]')))
 sw=(p/'sw.js').read_text();ck('precache only additions and version',sw==z.read('sw.js').decode().replace('1.7.0-beta1','1.8.0-alpha1').replace("'./assets/reserve.js',","'./assets/reserve.js', './assets/readiness.js', './assets/readiness.css',"))
 ck('precache paths exist',all((p/x).exists() for x in re.findall(r"'\./([^']*)'",sw)))
 ck('new script and style references',bool(b.select_one('script[src="assets/readiness.js"]')) and bool(b.select_one('link[href="assets/readiness.css"]')))
 ck('new module no storage/network APIs',not re.search(r'\b(localStorage|sessionStorage|fetch|XMLHttpRequest|indexedDB|sendBeacon)\b',(p/'assets/readiness.js').read_text()))
 with tempfile.TemporaryDirectory() as td:
  for i,s in enumerate(inline(b)):
   x=Path(td)/f'inline{i}.js';x.write_text(s);ck('syntax inline '+str(i),subprocess.run(['node','--check',str(x)],capture_output=True).returncode==0)
 for x in list((p/'assets').glob('*.js'))+[p/'sw.js']:
  ck('syntax '+x.name,subprocess.run(['node','--check',str(x)],capture_output=True).returncode==0)
(p/'tests/READINESS_STATIC_RESULTS.json').write_text(json.dumps({'candidate':'1.8.0-alpha1','checks':checks,'count':len(checks)},indent=2))

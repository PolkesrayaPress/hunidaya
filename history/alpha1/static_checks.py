"""Read-only diff and syntax checks. Usage: python tests/static_checks.py /path/to/extracted/baseline"""
from pathlib import Path
from bs4 import BeautifulSoup
import hashlib,json,subprocess,collections,tempfile,sys
base=Path(sys.argv[1]); new=Path(__file__).resolve().parents[1]; b=(base/'index.html').read_text();n=(new/'index.html').read_text();s=BeautifulSoup(n,'html.parser'); sb=BeautifulSoup(b,'html.parser');checks=[]
def check(id,desc,ok):
 checks.append({'id':id,'criterion':desc,'actual':bool(ok),'status':'PASS' if ok else 'FAIL'}); assert ok,(id,desc)
check('S01','Baseline runtime matches manifest',all(hashlib.sha256((base/k).read_bytes()).hexdigest()==v['sha256'] for k,v in json.loads((base/'RELEASE_MANIFEST.json').read_text())['runtime_files'].items()))
check('S02','Core engine from REGIONS to safeCsvText byte-equivalent',b[b.index('const REGIONS='):b.index('function safeCsvText')]==n[n.index('const REGIONS='):n.index('function safeCsvText')])
check('S03','Safe price function unchanged',b[b.index('function renderSafe'):b.index('function renderPlan')]==n[n.index('function renderSafe'):n.index('function renderPlan')])
check('S04','Original inline CSS exact',sb.style.string==s.style.string)
check('S05','Original external UX CSS exact prefix',(new/'assets/ux.css').read_bytes().startswith((base/'assets/ux.css').read_bytes()))
check('S06','Existing assets unchanged',all((new/f).read_bytes()==(base/f).read_bytes() for f in ['assets/ux.js','assets/Housing.webp','assets/hero-fallback.svg','manifest.webmanifest','PHOTO_LICENSE.md']+[str(p.relative_to(base)) for p in (base/'icons').glob('*')]))
bids=collections.Counter(t['id'] for t in sb.select('[id]'));nids=collections.Counter(t['id'] for t in s.select('[id]'));check('S07','Existing ID counts retained; new IDs unique',all(nids[k]==v for k,v in bids.items()) and all(v==1 for k,v in nids.items() if k not in bids))
check('S08','Six new number inputs excluded from existing binding and labeled',all('nc' in t.get('class',[]) and s.select_one('label[for="'+t['id']+'"]') for t in s.select('input[id^=hp]')) and len(s.select('input[id^=hp]'))==6)
check('S09','Script paths resolve; planning loads before core',all((new/t['src']).exists() for t in s.select('script[src]')) and n.index('src="assets/planning.js"')<n.index('const REGIONS='))
check('S10','PWA precache addition and version only',"'./assets/planning.js'" in (new/'sw.js').read_text() and (new/'sw.js').read_text().replace('1.7.0-alpha1','1.6.8').replace(" './assets/planning.js',",'')==(base/'sw.js').read_text())
check('S11','Legacy CSV header retained', 'cicilan_flpp,bulan_biasa,bulan_terendah' in n)
check('S12','Footer markup unchanged aside from version',all(str(x).replace('1.6.8','1.7.0-alpha1')==str(y) for x,y in zip(sb.select('footer'),s.select('footer'))) and len(sb.select('footer'))==len(s.select('footer')))
check('S13','Reset hooks for new in-memory fields at profile transitions',all(x in n for x in ['function applyPreset(id,silent=false){HuniPlanning.reset();','function blankForm(){HuniPlanning.reset();','function setForm(c){HuniPlanning.reset();']))
check('S14','Glossary code differs only by clarification of one label',b[b.index("['keuangan','paceklik'"):b.index("['keuangan','paceklik'")+400].replace("'Bulan pemasukan terendah','Bulan sepi atau paceklik'","'Skenario ekstrem gabungan','Bulan pemasukan terendah, bulan sepi atau paceklik'") in n)
with tempfile.TemporaryDirectory() as tmp:
 scripts=[(f'inline-{i}',t.string or t.get_text()) for i,t in enumerate(s.find_all('script')) if not t.get('src')]+[(f,(new/f).read_text()) for f in ['sw.js','assets/ux.js','assets/planning.js']]
 for i,(name,code) in enumerate(scripts):
  path=Path(tmp)/f'{i}.js';path.write_text(code);r=subprocess.run(['node','--check',str(path)],capture_output=True,text=True);check(f'JS{i+1:02}',f'node --check {name}',r.returncode==0)
(new/'tests/STATIC_RESULTS.json').write_text(json.dumps(checks,indent=2));print('Static/syntax checks',len(checks))

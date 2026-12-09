"""Read-only package checks. Run from anywhere with baseline zip path. No app execution."""
from pathlib import Path, PurePosixPath
from collections import Counter
from urllib.parse import urlsplit
import hashlib,json,re,sys,zipfile,subprocess,tempfile
from html.parser import HTMLParser
root=Path(__file__).resolve().parents[1]; z=zipfile.ZipFile(sys.argv[1]); old=z.read('index.html').decode(); new=(root/'index.html').read_text(); sw=(root/'sw.js').read_text(); result=[]
def check(id,condition):
 result.append((id,bool(condition)));print(id, 'PASS' if condition else 'FAIL')
class Scan(HTMLParser):
 def __init__(self,s):self.ids=[];self.refs=[];self.scripts=[];self.inscript=False;self.buf='';super().__init__();self.feed(s)
 def handle_starttag(self,t,attrs):
  a=dict(attrs)
  if 'id'in a:self.ids.append(a['id'])
  if t in ('script','img','link'):
   u=a.get('src') or a.get('href');
   if u and not urlsplit(u).scheme and not u.startswith('//'):self.refs.append(u)
  if t=='script':self.inscript=not a.get('src');self.buf=''
 def handle_data(self,d):
  if self.inscript:self.buf+=d
 def handle_endtag(self,t):
  if t=='script' and self.inscript:self.scripts.append(self.buf);self.inscript=False
check('S01 baseline SHA256',hashlib.sha256(Path(sys.argv[1]).read_bytes()).hexdigest()=='71de8f8b27d1df723fdd87cf810ae6c5827bf47be9096abdcd688c7f76abba9c')
check('S02 baseline CRC',z.testzip() is None)
m=json.loads(z.read('RELEASE_MANIFEST.json'));check('S03 baseline runtime hashes',all(hashlib.sha256(z.read(p)).hexdigest()==v['sha256'] for p,v in m['runtime_files'].items()))
allowed={'index.html','sw.js','backup.html'}
check('S04 unchanged other 20 runtime files',all((root/p).read_bytes()==z.read(p) for p in m['runtime_files'] if p not in allowed))
check('S05 backup only version change',(root/'backup.html').read_text()==z.read('backup.html').decode().replace('1.9.0-alpha3','1.9.0-beta1'))
# Compare entire HTML outside exactly two modified module ranges, plus new script and version.
def norm(s):
 s=s.replace('1.9.0-beta1','1.9.0-alpha3').replace('\n<script src="assets/test-store.js"></script>','')
 for a,b in [('/* ---------- UJI PENGGUNA ---------- */','/* ---------- BAGIKAN ---------- */'),('/* ===== v1.6.1: bilah panduan sesi uji ===== */','/* ===== v1.6.2:')]:
  x=s.index(a);y=s.index(b,x);s=s[:x]+a+'[scope]\n'+s[y:]
 return s
check('S06 complete HTML outside approved scopes identical',norm(new)==norm(old))
check('S07 inline CSS unchanged',re.findall(r'<style[^>]*>(.*?)</style>',old,re.S)==re.findall(r'<style[^>]*>(.*?)</style>',new,re.S))
check('S08 no silent save or raw test-code HTML interpolation', 'function save(){try{localStorage.setItem(KEY,JSON.stringify(mem));}catch(e){}}' not in new and '${p.kode}' not in new and "'+p.kode+':" not in new)
check('S09 no bypass of test-store in test bar', 'function persist(m)' not in new and "window.JC_TEST.toPost()" in new)
check('S10 legacy not deleted', 'localStorage.removeItem(OLD_KEY)' not in new)
check('S11 storage keys preserved',"KEY='hunidaya.uji.v1',OLD_KEY='jejakcicil.uji.v1'" in new and "MKEY='hunidaya.dampingan.v1'" in new)
check('S12 no eager activation and no network-first shell', 'skipWaiting' not in sw and 'fetch(req)' not in sw and 'installed(INDEX)' in sw and 'installed(BACKUP)' in sw)
check('S13 same-scope cache deletion', 'k.startsWith(PREFIX) && k !== CACHE' in sw)
refs=set();scans=[]
for name in ['index.html','backup.html']:
 p=Scan((root/name).read_text());scans.append(p);refs.update(p.refs)
 check(name+' unique IDs',len(p.ids)==len(set(p.ids)))
 check(name+' local refs resolve',all((root/urlsplit(r).path).is_file() for r in p.refs))
check('S14 existing IDs unchanged',Counter(Scan(old).ids)==Counter(scans[0].ids))
shell=re.findall(r"'\./([^']*)'",sw.split('const SHELL =',1)[1].split('.map(',1)[0]);check('S15 all shell paths exist',all((root/p).exists() for p in shell));check('S16 all local HTML refs in precache',refs.issubset(set(shell)))
check('S17 runtime shell manifest coverage',set(shell)-{''}==set(m['runtime_files'])-{'sw.js'}|{'assets/test-store.js'})
check('S18 no version mismatch in runtime surfaces',all('1.9.0-beta1'in (root/p).read_text() and '1.9.0-alpha3' not in (root/p).read_text() for p in ['index.html','sw.js','backup.html']))
with tempfile.TemporaryDirectory() as d:
 for i,script in enumerate(scans[0].scripts+scans[1].scripts,1):
  p=Path(d)/f'inline-{i}.js';p.write_text(script);r=subprocess.run(['node','--check',str(p)],capture_output=True,text=True);check(f'JS inline {i}',r.returncode==0);print(r.stderr,end='')
 for p in sorted(list((root/'assets').glob('*.js'))+[root/'sw.js']):
  r=subprocess.run(['node','--check',str(p)],capture_output=True,text=True);check('JS '+p.relative_to(root).as_posix(),r.returncode==0);print(r.stderr,end='')
print('TOTAL',sum(v for _,v in result),'PASS;',sum(not v for _,v in result),'FAIL')
sys.exit(0 if all(v for _,v in result) else 1)

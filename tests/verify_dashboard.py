from pathlib import Path
import hashlib,zipfile,json,re,subprocess,tempfile,sys
from bs4 import BeautifulSoup
root=Path(__file__).resolve().parents[1]
base=Path(sys.argv[1]) if len(sys.argv)>1 else Path('/mnt/data/HUNIDAYA_v1.9.0-alpha2_Privacy_Hardening_CANDIDATE.zip')
z=zipfile.ZipFile(base);n=0
sha=lambda b:hashlib.sha256(b).hexdigest()
def check(i,c):
 global n
 assert c,i;n+=1;print('PASS '+i)
check('S01 baseline archive',sha(base.read_bytes())=='95f2c82f8ae91b390cd5369437d6fee988d329176008d69d46322d7c45047bba')
m=json.loads(z.read('RELEASE_MANIFEST.json'));check('S02 baseline manifest runtime hashes',all(sha(z.read(p))==v['sha256'] for p,v in m['runtime_files'].items()))
for p in m['runtime_files']:
 if p not in ['index.html','sw.js','backup.html']:check('S03 identical '+p,(root/p).read_bytes()==z.read(p))
old=z.read('index.html').decode();new=(root/'index.html').read_text()
norm=new.replace('1.9.0-alpha3','1.9.0-alpha2').replace('\n<link rel="stylesheet" href="assets/mentor-dashboard.css">','').replace('\n<script src="assets/mentor-dashboard.js"></script>','')
norm=re.sub(r'<section class="huni-note"><h2>Ringkasan pendampingan</h2>.*?</section>','',norm,count=1)
a='function renderMentor(){';b="window.addEventListener('storage',e=>"
check('S04 exact index outside mentor, approved guide/assets/version',norm.split(a)[0]==old.split(a)[0] and norm.split(b)[1]==old.split(b)[1])
check('S05 all static HTML IDs preserved',set(re.findall(r'\bid="([\w-]+)"',old))<=set(re.findall(r'\bid="([\w-]+)"',new)))
check('S06 backup only version',(root/'backup.html').read_text().replace('1.9.0-alpha3','1.9.0-alpha2')==z.read('backup.html').decode())
sw=(root/'sw.js').read_text();check('S07 SW exact except approved version and assets',sw.replace('1.9.0-alpha3','1.9.0-alpha2').replace(", './assets/mentor-dashboard.js', './assets/mentor-dashboard.css'",'')==z.read('sw.js').decode())
check('S08 precache paths exist',all((root/p[2:]).exists() for p in re.findall(r"'(\./[^']*)'",sw) if p!='./'))
js=(root/'assets/mentor-dashboard.js').read_text()
check('S09 no storage or network API',not re.search(r'\b(localStorage|sessionStorage|indexedDB|fetch|XMLHttpRequest|WebSocket|sendBeacon)\b',js))
check('S10 no HTML injection sink',not re.search(r'innerHTML|outerHTML|insertAdjacentHTML|\beval\(',js))
check('S11 filter uses original index and guard',all(x in new for x in ['data-mindex="${i}"','row.hidden=!show[Number(row.dataset.mindex)]','if(!mFresh())return false;resetExport();']))
check('S12 previous data mutation and export functions unchanged',all(x in norm for x in re.findall(r"^ (?:g\('mSave'\)|root\.querySelectorAll\('\[data-m(?:open|del)\]'\)|if\(g\('mClear'\)\)|const exportAllowed=).*",old,re.M)))
check('S13 consent and whole-profile export unchanged',all(x in new for x in ['const L=MS.profiles.map','profil:MS.profiles','msave({...MS,profiles:[]})','Unduh semua rekap']))
check('S14 mount and fail-closed',all(x in new for x in ['id="mDashboard"','HuniMentorDashboard.mount','Profil tidak dapat dibaca','if(state!==\'ready\')']))
check('S15 approved existing CSS identical',re.findall(r'<style>(.*?)</style>',old,re.S)==re.findall(r'<style>(.*?)</style>',new,re.S))
for p in sorted([*root.glob('assets/*.js'),root/'sw.js']):check('S16 syntax '+p.relative_to(root).as_posix(),subprocess.run(['node','--check',str(p)],capture_output=True).returncode==0)
with tempfile.TemporaryDirectory() as tmp:
 for i,s in enumerate(BeautifulSoup(new,'html.parser').find_all('script')):
  if s.get('src'):continue
  p=Path(tmp)/f'{i}.js';p.write_text(s.string or s.get_text());check('S17 inline syntax '+str(i),subprocess.run(['node','--check',str(p)],capture_output=True).returncode==0)
print('TOTAL',n)

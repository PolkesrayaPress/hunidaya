from pathlib import Path
import hashlib,zipfile,json,re,subprocess,tempfile
root=Path(__file__).resolve().parents[1];base=Path('/mnt/data/HUNIDAYA_v1.9.0-alpha1_Community_Mentoring_CANDIDATE.zip')
# source comparison only; never execute existing application scripts
z=zipfile.ZipFile(base);n=0
def check(i,cond):
 global n
 assert cond,i;n+=1;print('PASS '+i)
check('S01 baseline digest',hashlib.sha256(base.read_bytes()).hexdigest()=='d9651eba900c1a6b08704fdc7e7917159fd704617c18c0828a71a65b5d040434')
manifest=json.loads(z.read('RELEASE_MANIFEST.json'));check('S02 baseline runtime hashes',all(hashlib.sha256(z.read(p)).hexdigest()==v['sha256'] for p,v in manifest['runtime_files'].items()))
for p in manifest['runtime_files']:
 if p not in ('index.html','sw.js'):check('S03 unchanged '+p,(root/p).read_bytes()==z.read(p))
old=z.read('index.html').decode();new=(root/'index.html').read_text();addition='<section class="huni-note"><h2>Lindungi file cadangan</h2><p>Gunakan alat terpisah untuk membuat salinan terkunci dari JSON hasil ekspor. Tidak mengubah data di browser, tidak memulihkan profil secara otomatis, dan tidak menghapus file asli. Uji dahulu dengan data contoh.</p><a class="btn btn-primary" href="backup.html">Buka alat cadangan file</a></section>'
check('S04 index exact except approved link and version',new.replace(addition,'').replace('1.9.0-alpha2','1.9.0-alpha1')==old)
sw=(root/'sw.js').read_text();check('S05 SW exact except version and precache',sw.replace(", './backup.html', './assets/backup.css', './assets/backup-crypto.js', './assets/backup-ui.js'",'').replace('1.9.0-alpha2','1.9.0-alpha1')==z.read('sw.js').decode())
for p in ('backup.html','assets/backup.css','assets/backup-crypto.js','assets/backup-ui.js'):check('S06 local precache '+p,(root/p).is_file() and "'./"+p+"'" in sw)
page=(root/'backup.html').read_text();js='\n'.join((root/p).read_text() for p in ('assets/backup-crypto.js','assets/backup-ui.js'))
check('S07 no third-party resource on backup page',not re.search(r'(?:src|href)="https?://',page))
check('S08 CSP',all(x in page for x in ["default-src 'none'","connect-src 'none'","form-action 'none'","script-src 'self'"]))
check('S09 no storage/network calls in new code',not re.search(r'\b(localStorage|sessionStorage|indexedDB|fetch|XMLHttpRequest|WebSocket|sendBeacon)\b',js))
check('S10 no HTML insertion in new code',not re.search(r'innerHTML|outerHTML|insertAdjacentHTML|\beval\(',js))
check('S11 no automatic download click',not re.search(r'\bdownload\.click\(',js))
for p in ['assets/backup-crypto.js','assets/backup-ui.js','sw.js']:
 check('S12 syntax '+p,subprocess.run(['node','--check',str(root/p)],capture_output=True).returncode==0)
print('TOTAL',n)

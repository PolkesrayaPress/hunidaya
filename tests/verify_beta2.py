from pathlib import Path
import sys,ast,re,json,hashlib,zipfile,subprocess,tempfile,stat,collections
from bs4 import BeautifulSoup
import tinycss2
R=Path(__file__).resolve().parents[1]; B=Path(sys.argv[1]); Z=zipfile.ZipFile(B); results=[]
def check(id,ok,actual):results.append({'id':id,'status':'PASS' if ok else 'FAIL','actual':actual})
def sha(b):return hashlib.sha256(b).hexdigest()
def g(s):return ast.literal_eval(re.search(r'const G=(\[.*?\]);\s*const GROUPS=',s,re.S)[1])
old=Z.read('index.html').decode(); new=(R/'index.html').read_text(); og,ng=g(old),g(new); manifest=json.loads(Z.read('RELEASE_MANIFEST.json'))
check('S01 baseline hash',sha(B.read_bytes())=='5f2c477281cd08d9e056acb792ad4aa3593936cb3d0ea671967788d93dad4f5d',sha(B.read_bytes()))
check('S02 baseline CRC',Z.testzip() is None,'CRC')
check('S03 baseline runtime manifest',all(sha(Z.read(k))==v['sha256'] and len(Z.read(k))==v['bytes'] for k,v in manifest['runtime_files'].items()),len(manifest['runtime_files']))
check('S04 glossary identity and aliases',len(ng)==114 and [a[:4] for a in og]==[a[:4] for a in ng] and len(set(a[1] for a in ng))==114,len(ng))
words=[len(a[4].split()) for a in ng];check('S05 every definition expanded',min(words)>=50 and len(set(a[4] for a in ng))==114 and all(a[4]!=b[4] for a,b in zip(og,ng)),{'min':min(words),'max':max(words),'total':sum(words)})
check('S06 category preservation',collections.Counter(a[0] for a in og)==collections.Counter(a[0] for a in ng),dict(collections.Counter(a[0] for a in ng)))
check('S07 glossary help references',set(re.findall(r'data-glossary="([\w]+)"',new))<=set(a[1] for a in ng),sorted(set(re.findall(r'data-glossary="([\w]+)"',new))))
# Exact comparison outside approved glossary/title, version and added CSS/JS.
strip=lambda s:re.sub(r'const G=\[.*?\];\s*const GROUPS=','const G=GLOSSARY;const GROUPS=',s,flags=re.S).replace('1.9.0-beta2','1.9.0-beta1').replace('<h2 id="glTitle">HUNIDAYA Pedia</h2>','<h2 id="glTitle">Bantuan istilah</h2>').replace('<link rel="stylesheet" href="assets/action-ui.css">\n','').replace('<script src="assets/action-icons.js"></script>\n','')
check('S08 index exact outside approved edits',strip(old)==strip(new),'includes all original financial/storage code and inline CSS')
backup=(R/'backup.html').read_text().replace('1.9.0-beta2','1.9.0-beta1').replace('<link rel="stylesheet" href="assets/action-ui.css"><script defer src="assets/action-icons.js"></script>','')
check('S09 backup exact outside assets/version',backup==Z.read('backup.html').decode(),'CSP preserved')
worker=(R/'sw.js').read_text(); check('S10 worker exact except version and new precache',worker.replace('1.9.0-beta2','1.9.0-beta1').replace(" './assets/action-ui.css', './assets/action-icons.js',",'')==Z.read('sw.js').decode(),'no worker logic change')
for k,v in manifest['runtime_files'].items():
 if k not in ('index.html','backup.html','sw.js'):check('PRESERVE '+k,sha((R/k).read_bytes())==v['sha256'],v['sha256'])
paths=re.findall(r"'\./([^']+)'",worker); check('S11 complete precache',all((R/p).is_file() for p in paths) and {'assets/action-ui.css','assets/action-icons.js'}<=set(paths),len(paths))
for name in ('index.html','backup.html'):
 soup=BeautifulSoup((R/name).read_text(),'html.parser'); ids=[x['id'] for x in soup.find_all(id=True)];check('S12 '+name+' duplicate ids',len(ids)==len(set(ids)),len(ids));check('S13 '+name+' new assets linked',soup.select_one('link[href="assets/action-ui.css"]') is not None and soup.select_one('script[src="assets/action-icons.js"]') is not None,'both')
 for i,script in enumerate(soup.find_all('script')):
  if script.get('src') or not script.get_text().strip():continue
  with tempfile.NamedTemporaryFile(suffix='.js') as t:
   t.write(script.get_text().encode());t.flush();p=subprocess.run(['node','--check',t.name],capture_output=True,text=True);check(f'LINT {name} inline {i}',p.returncode==0,p.stderr[:500] or 'syntax valid')
for p in [R/'sw.js',*sorted((R/'assets').glob('*.js'))]:
 v=subprocess.run(['node','--check',str(p)],capture_output=True,text=True);check('LINT '+str(p.relative_to(R)),v.returncode==0,v.stderr[:500] or 'syntax valid')
# CSS parse recursively inside media rules (syntax only).
def errors(rules):
 out=[]
 for r in rules:
  if r.type=='error':out.append(r.message)
  elif r.type=='at-rule' and r.content is not None and r.lower_at_keyword in ['media','supports','layer']:out+=errors(tinycss2.parse_rule_list(r.content,skip_whitespace=True,skip_comments=True))
  elif r.type=='qualified-rule':out += [x.message for x in tinycss2.parse_declaration_list(r.content,skip_comments=True,skip_whitespace=True) if x.type=='error']
 return out
errs=errors(tinycss2.parse_stylesheet((R/'assets/action-ui.css').read_text(),skip_comments=True,skip_whitespace=True));check('S14 new CSS parse',not errs,errs)
# Validate core search semantics against new data; independent data-level smoke (not runtime JS).
import unicodedata
def norm(v):return re.sub(r'[^a-z0-9]+',' ',''.join(c for c in unicodedata.normalize('NFKD',v.lower()) if not unicodedata.combining(c))).strip()
for query,wanted in [('uang muka','dp'),('SLIK OJK','slik'),('bulan pemasukan terendah','paceklik'),('OTP','otp'),('hak guna bangunan','hgb'),('bunga tetap','fixed')]:
 ids=[a[1] for a in ng if all(w in norm(' '.join(a[1:])) for w in norm(query).split())];check('SEARCH '+query,wanted in ids,ids)
print(json.dumps(results,ensure_ascii=False,indent=2));sys.exit(any(r['status']=='FAIL' for r in results))

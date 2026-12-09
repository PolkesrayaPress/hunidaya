from pathlib import Path
import hashlib,json,re,subprocess,tempfile,sys
B=Path(sys.argv[1]); C=Path(sys.argv[2]); old=(B/'index.html').read_text(); new=(C/'index.html').read_text(); results=[]
def ck(i,name,v):
 results.append({'id':i,'criterion':name,'actual':bool(v),'status':'PASS' if v else 'FAIL'})
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
manifest=json.loads((B/'RELEASE_MANIFEST.json').read_text())
ck('S01','baseline runtime hash match',all(sha(B/k)==v['sha256'] for k,v in manifest['runtime_files'].items()))
ck('S02','domain engine (REGIONS to safeCsvText) identical',old.split('const REGIONS=')[1].split('function safeCsvText')[0]==new.split('const REGIONS=')[1].split('function safeCsvText')[0])
expected={'jawa':(166,4),'mentawai':(173,4),'nt':(185,4),'kalimantan':(182,4),'kalimantan_khusus':(185,4),'sulawesi':(173,4),'kepri':(173,4),'anambas':(185,4),'bali_maluku':(185,4),'jabodetabek':(185,4),'papua':(240,10)}
actual={k:(int(a),int(b)) for k,a,b in re.findall(r"id:'([^']+)',label:'[^']+',zona:\d,cap:(\d+)e6,sbum:(\d+)e6",new)}
ck('S03','all 11 model price and SBUM values equal manually transcribed appendix values',actual==expected)
ck('S04','inline CSS unchanged',re.findall(r'<style[^>]*>(.*?)</style>',old,re.S)==re.findall(r'<style[^>]*>(.*?)</style>',new,re.S))
ck('S05','all other existing runtime files except index/sw unchanged',all(sha(C/k)==v['sha256'] for k,v in manifest['runtime_files'].items() if k not in ['index.html','sw.js']))
ck('S06','existing HTML element IDs preserved; only one new id',sorted(re.findall(r'\bid="([^"]+)"',new))==sorted(re.findall(r'\bid="([^"]+)"',old)+['reserveReport']))
ck('S07','all 114 glossary entries intact',old.split('const G=')[1].split('const MAP=')[0]==new.split('const G=')[1].split('const MAP=')[0])
ck('S08','reserve loaded before first inline script',new.index('src="assets/reserve.js"')<new.index('<script>'))
ck('S09','reserve used in simulations and both report paths',new.count('HuniReserve.runway(')==3 and '${runwayNote(f)}' in new and "$('reserveReport').textContent" in new)
ck('S10','cache scope/policy unchanged apart from version/new local asset', (B/'sw.js').read_text().replace('1.7.0-alpha1','1.7.0-beta1').replace("'./assets/planning.js',","'./assets/planning.js', './assets/reserve.js',")== (C/'sw.js').read_text())
ck('S11','new official source links present; wrong KPP link removed','kepmen-1722kptsm2026-2026' in new and 'produk-hukum/permen-13-2025' in new and 'Permenkopolkam-no-13-tahun-2025' not in new)
ck('S12','version updated in runtime','1.7.0-alpha1' not in new and '1.7.0-beta1' in new)
with tempfile.TemporaryDirectory() as t:
 for i,src in enumerate(re.findall(r'<script>(.*?)</script>',new,re.S),1):
  p=Path(t)/f'{i}.js';p.write_text(src);r=subprocess.run(['node','--check',str(p)],capture_output=True);ck('JS'+str(i),'inline syntax '+str(i),r.returncode==0)
 for f in ['sw.js','assets/ux.js','assets/planning.js','assets/reserve.js']:
  r=subprocess.run(['node','--check',str(C/f)],capture_output=True);ck('JS-'+f,'syntax '+f,r.returncode==0)
print(json.dumps(results,indent=2));assert all(r['actual'] for r in results)

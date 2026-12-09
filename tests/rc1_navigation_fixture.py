from pathlib import Path
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
import json,base64,re
w=Path('/tmp/huni_rc1_work').read_text(); w=Path(w)
results=[]
def html(root,theme):
 s=BeautifulSoup((root/'index.html').read_text(),'html.parser')
 for x in s.select('script, link'): x.decompose()
 for name in ['ux.css','mentor-dashboard.css','readiness.css','action-ui.css']:
  t=s.new_tag('style');t.string=(root/'assets'/name).read_text();s.head.append(t)
 s.html['data-huni-theme']=theme
 for a in s.select('.huni-header nav a'):
  key={'beranda':'home','panduan':'book','keamanan':'shield','persiapan':'home','app':'calc'}[a['data-huni-page']]
  path=re.search(r'\b'+key+r":'([^']+)'",(root/'assets/action-icons.js').read_text()).group(1)
  svg=BeautifulSoup('<svg class="huni-action-icon" viewBox="0 0 24 24" aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-8 9 8v10H3z M9 21v-7h6v7"/></svg>','html.parser').svg;svg.path['d']=path;a.insert(0,svg)
 s.select_one('.huni-header nav a')['aria-current']='page'
 for img in s.select('img[src]'):
  p=root/img['src'];
  if p.is_file(): img['src']='data:image/'+('webp' if p.suffix=='.webp' else 'png')+';base64,'+base64.b64encode(p.read_bytes()).decode()
  else: img.attrs.pop('src',None)
 return str(s)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  page=b.new_page(viewport={'width':1440,'height':900}); page.route('**/*',lambda route:route.abort());
  for version in ['baseline','candidate']:
   for width in ([1440] if version=='baseline' else [360,390,768,1440]):
    for theme in (['dark'] if version=='baseline' else ['light','dark']):
     page.set_viewport_size({'width':width,'height':900});page.set_content(html(w/version,theme),wait_until='domcontentloaded');
     vals=page.locator('.huni-header nav a').evaluate_all('els=>els.map(e=>({gap:parseFloat(getComputedStyle(e).columnGap)||0,row:parseFloat(getComputedStyle(e).rowGap)||0,direction:getComputedStyle(e).flexDirection,decoration:getComputedStyle(e).textDecorationLine,width:e.getBoundingClientRect().width,scroll:e.scrollWidth,client:e.clientWidth,icon:e.querySelector("svg").getBoundingClientRect().width,fg:getComputedStyle(e).color,bg:getComputedStyle(e).backgroundColor}))')
     overflow=page.locator('.huni-header').evaluate('e=>e.scrollWidth>e.clientWidth+1');
     ok=all((v['row']>=5 if v['direction']=='column' else v['gap']>=8) and v['decoration']=='none' and v['scroll']<=v['client']+1 for v in vals) and not overflow
     results.append({'version':version,'width':width,'theme':theme,'status':'PASS' if ok else 'FAIL','values':vals,'header_overflow':overflow}); print(version,width,theme,ok,[(v['gap'],v['row'],v['scroll'],v['client']) for v in vals],flush=True)
     if width==1440 and theme=='dark': page.locator('.huni-header').screenshot(path=f'/mnt/data/HUNIDAYA_RC1_{version}_Nav.png')
     if version=='candidate' and width==390 and theme=='dark':page.locator('.huni-header').screenshot(path='/mnt/data/HUNIDAYA_RC1_Mobile_Nav.png')
  b.close()
except Exception as e: results.append({'status':'BLOCKED','reason':str(e)[:1500]});print(str(e)[:1500])
(w/'ui.json').write_text(json.dumps(results,indent=2))

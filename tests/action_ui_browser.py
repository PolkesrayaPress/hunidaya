# Isolated UI: original markup and CSS only, no legacy JS; new authored module loaded explicitly.
from pathlib import Path
import re, json, sys, ast
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
JS=(ROOT/'assets/action-icons.js').read_text()
results=[]
def check(name,cond,actual=None):
    results.append({'test':name,'status':'PASS' if cond else 'FAIL','actual':actual})
def fixture(name):
    s=BeautifulSoup((ROOT/name).read_text(),'html.parser')
    styles=[]
    for node in list(s.find_all(['script','link','style','meta'])):
        if node.name=='style':styles.append(node.get_text())
        elif node.name=='link' and 'stylesheet' in node.get('rel',[]) and node.get('href','').startswith('assets/'):
            styles.append((ROOT/node['href']).read_text())
        node.decompose()
    for el in s.find_all(True):
        for k in list(el.attrs):
            if k.startswith('on'):del el.attrs[k]
        if el.name=='img':el.attrs.pop('src',None);el.attrs.pop('srcset',None)
    return str(s), '\n'.join(styles)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
    page=browser.new_page(viewport={'width':1440,'height':900});page.route('**/*',lambda r:r.abort())
    html,css=fixture('index.html');page.set_content(html,wait_until='domcontentloaded');page.add_style_tag(content=css);page.add_script_tag(content=JS)
    coverage=page.evaluate('''()=>{const controls=[...document.querySelectorAll('button,a[href],a.btn,a.download,[role="button"]')];return {total:controls.length,missing:controls.filter(e=>!e.querySelector('svg,img')).map(e=>e.textContent),dupes:controls.filter(e=>e.querySelectorAll('svg.huni-action-icon').length>1).length}}''')
    check('UI01 all static controls have icon',coverage['total']>60 and not coverage['missing'] and coverage['dupes']==0,coverage)
    check('UI02 decorative aria and focus',page.evaluate("()=>[...document.querySelectorAll('svg.huni-action-icon')].every(e=>e.getAttribute('aria-hidden')==='true'&&e.getAttribute('focusable')==='false')"))
    check('UI03 all links/buttons no underline',page.evaluate("()=>[...document.querySelectorAll('button,a[href]')].every(e=>getComputedStyle(e).textDecorationLine==='none')"))
    page.evaluate("()=>{const el=document.createElement('button');el.id='ui-dynamic';el.className='btn';el.textContent='Simpan data';el.onclick=()=>el.dataset.clicked='yes';document.body.append(el)}")
    page.wait_for_function("document.querySelector('#ui-dynamic svg')?.getAttribute('data-icon')==='download'")
    page.evaluate("()=>document.querySelector('#ui-dynamic').click()")
    check('UI04 dynamic button icon and handler preserved',page.locator('#ui-dynamic').get_attribute('data-clicked')=='yes')
    page.evaluate("()=>document.querySelector('#ui-dynamic').textContent='Tutup'")
    page.wait_for_function("document.querySelector('#ui-dynamic svg')?.getAttribute('data-icon')==='close'")
    check('UI05 relabel restores icon and text',page.locator('#ui-dynamic').inner_text()=='Tutup' and page.locator('#ui-dynamic svg').count()==1)
    page.evaluate("()=>document.querySelector('#huniTheme').textContent='Mode terang'")
    page.wait_for_function("document.querySelector('#huniTheme svg')?.getAttribute('data-icon')==='sun'")
    check('UI06 theme icon updates',True)
    page.evaluate("()=>{document.querySelector('#ui-dynamic').remove();document.querySelector('#glossary').setAttribute('open','');document.querySelector('#glChips').innerHTML='<button aria-pressed=\"true\" data-g=\"program\">Program</button><button data-g=\"semua\">Semua</button>';document.querySelector('#glBody').innerHTML='<article class=\"gl-item\"><h3>KPR</h3><p>KPR membantu orang membeli rumah tanpa harus membayar seluruh harga sekaligus. Bank memberikan pinjaman sesuai perjanjian, lalu peminjam mengembalikannya melalui angsuran selama jangka waktu tertentu.</p></article>'}")
    page.wait_for_function("document.querySelectorAll('#glChips svg').length===2")
    check('UI07 regenerated glossary chips',True)
    page.evaluate("()=>document.querySelector('#glossary').removeAttribute('open')")
    # Test actual rendered CSS hover on public nav and CTA at desktop and mobile, both themes.
    for theme in ['light','dark']:
        page.evaluate('(v)=>document.documentElement.dataset.huniTheme=v',theme)
        for width in [360,390,1440]:
            page.set_viewport_size({'width':width,'height':900})
            page.wait_for_timeout(70)
            result=page.evaluate("()=>{const n=document.querySelector('.huni-header nav');return {width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,nav:n.scrollWidth,navClient:n.clientWidth}}")
            check(f'UI08 {theme} {width} header no horizontal overflow',result['nav']<=result['navClient']+1,result)
        for selector in ['.huni-header nav a:first-child','.huni-header nav a.huni-app-link','#huniTheme','.huni-cta .btn-primary']:
            el=page.locator(selector).first
            if not el.is_visible():check(f'UI09 {theme} {selector} hover',False,'not visible');continue
            page.mouse.move(0,899);page.wait_for_timeout(220)
            before=el.evaluate('(e)=>[getComputedStyle(e).backgroundColor,getComputedStyle(e).color,getComputedStyle(e).textDecorationLine]')
            el.hover();page.wait_for_timeout(250)
            after=el.evaluate('(e)=>[getComputedStyle(e).backgroundColor,getComputedStyle(e).color,getComputedStyle(e).textDecorationLine]')
            check(f'UI09 {theme} {selector} hover',before[:2]!=after[:2] and after[2]=='none',{'before':before,'after':after})
    # Real Pedia definitions with original dialog markup and new icons/CSS; no legacy JS executed.
    g=json.loads(re.search(r'const G=(\[.*?\]);\s*const GROUPS=',(ROOT/'index.html').read_text(),re.S)[1]); terms=[x for x in g if x[1] in ('kpr','flpp','dp')]
    page.set_viewport_size({'width':390,'height':900});page.evaluate("()=>document.documentElement.dataset.huniTheme='dark'")
    page.evaluate("""terms=>{const dlg=document.querySelector('#glossary');document.querySelector('#glCount').textContent='114 dari 114 istilah';const chips=document.querySelector('#glChips');chips.replaceChildren();for(const [k,l] of [['semua','Semua'],['program','Program'],['cicilan','Cicilan'],['keuangan','Keuangan'],['hasil','Hasil'],['dokumen','Dokumen'],['umum','Umum'],['properti','Properti'],['privasi','Privasi & digital']]){const b=document.createElement('button');b.type='button';b.dataset.g=k;b.setAttribute('aria-pressed',String(k==='semua'));b.textContent=l;chips.append(b)}const body=document.querySelector('#glBody');body.replaceChildren();for(const g of terms){const art=document.createElement('article');art.className='gl-item';const h=document.createElement('h3');h.textContent=g[2]+' '+g[3];const p=document.createElement('p');p.textContent=g[4];art.append(h,p);if(g[5]){const ex=document.createElement('p');ex.className='gl-app';ex.textContent='Contoh / kaitan: '+g[5];art.append(ex)}body.append(art)}dlg.showModal()}""",terms)
    page.wait_for_timeout(250)
    gl=page.locator('#glBody').evaluate("e=>({scroll:e.scrollWidth,width:e.clientWidth,bg:getComputedStyle(e).backgroundColor,fg:getComputedStyle(e.querySelector('.gl-item p')).color,font:getComputedStyle(e.querySelector('.gl-item p')).fontSize})")
    check('UI13 expanded Pedia mobile dark',gl['scroll']<=gl['width']+1 and gl['font']=='16px',gl)
    def lum(c):
        rgb=[int(x)/255 for x in re.findall(r'\d+',c)[:3]];return sum(w*(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4) for w,v in zip([.2126,.7152,.0722],rgb))
    contrast=(max(lum(gl['bg']),lum(gl['fg']))+.05)/(min(lum(gl['bg']),lum(gl['fg']))+.05)
    check('UI14 Pedia dark paragraph contrast',contrast>=4.5,round(contrast,2))
    close=page.locator('#glClose').evaluate('e=>({w:e.clientWidth,scroll:e.scrollWidth,h:e.getBoundingClientRect().height})')
    check('UI15 close button text fits',close['scroll']<=close['w']+1 and close['h']>=44,close)
    if len(sys.argv)>1:page.screenshot(path=sys.argv[1])
    page.evaluate("()=>document.querySelector('#glossary').close()")
    # Backup markup with original CSP removed only for isolated harness injection. Runtime CSP remains unchanged.
    h,c=fixture('backup.html');page.set_content(h,wait_until='domcontentloaded');page.add_style_tag(content=c);page.add_script_tag(content=JS)
    check('UI10 backup all controls icon',page.evaluate("()=>[...document.querySelectorAll('button,a[href],a.download')].every(e=>e.querySelector('svg,img'))"))
    check('UI11 disabled action remains disabled',page.locator('#process').is_disabled())
    page.evaluate("()=>{document.documentElement.dataset.theme='dark';document.querySelector('#process').disabled=false}")
    page.set_viewport_size({'width':390,'height':900});page.mouse.move(0,899);page.wait_for_timeout(220)
    e=page.locator('#process');before=e.evaluate('(e)=>getComputedStyle(e).backgroundColor');e.hover();page.wait_for_timeout(250);after=e.evaluate('(e)=>getComputedStyle(e).backgroundColor')
    check('UI12 backup hover changes',before!=after,{'before':before,'after':after})
    browser.close()
print(json.dumps(results,ensure_ascii=False,indent=2));sys.exit(1 if any(r['status']=='FAIL' for r in results) else 0)

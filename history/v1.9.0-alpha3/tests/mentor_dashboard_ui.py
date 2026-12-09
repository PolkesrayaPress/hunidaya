from pathlib import Path
from playwright.sync_api import sync_playwright
import re
R=Path(__file__).resolve().parents[1]
# Only new authored module runs. Existing CSS read as data; no old JS.
css=re.search(r'<style>(.*?)</style>',(R/'index.html').read_text(),re.S).group(1)+(R/'assets/ux.css').read_text()+(R/'assets/mentor-dashboard.css').read_text()
html='<html lang="id"><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+css+'</style></head><body><main class="content"><div id="mentorRoot"><div class="card" id="mDashboard"></div><table><tbody><tr data-mindex="0"><td>A01</td></tr><tr data-mindex="1"><td>A02</td></tr></tbody></table></div></main></body></html>'
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
    page=browser.new_page();page.route('**/*',lambda route:route.abort());page.set_content(html);page.add_script_tag(content=(R/'assets/mentor-dashboard.js').read_text())
    page.evaluate('''()=>{const D=HuniMentorDashboard;const f=(status,normal,reserve)=>({status,normal,reserve});const rec=[D.describe({flpp:f('good',1,1),kpp:f('warn',1,1),docsIndex:75}),D.describe({flpp:f('bad',-1,0),kpp:null,docsIndex:30})];D.mount(document.querySelector('#mDashboard'),rec,show=>{document.querySelectorAll('tr[data-mindex]').forEach(r=>r.hidden=!show[+r.dataset.mindex]);return true;});}''')
    assert page.locator('tr:visible').count()==2;print('PASS initial two visible')
    page.select_option('#mDashFilter','flpp:bad');assert page.locator('tr:visible').inner_text()=='A02';print('PASS filter stable row')
    page.select_option('#mDashFilter','reserve');assert page.locator('tr:visible').inner_text()=='A02';print('PASS action filter')
    page.select_option('#mDashFilter','flpp:warn');assert page.locator('tr:visible').count()==0;assert '0 dari 2' in page.locator('#mDashboard [role=status]').inner_text();print('PASS empty filter')
    page.select_option('#mDashFilter','all');assert page.locator('tr:visible').count()==2;print('PASS restore rows')
    for theme in ['light','dark']:
      page.evaluate('(t)=>document.documentElement.dataset.huniTheme=t',theme)
      for width in [360,390,1440]:
        page.set_viewport_size({'width':width,'height':900});assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');print('PASS no overflow',theme,width)
    page.set_viewport_size({'width':390,'height':1050});page.screenshot(path='/mnt/data/HUNIDAYA_v1.9.0-alpha3_Dashboard_Mobile_Dark.png',full_page=True)
    page.evaluate('''()=>HuniMentorDashboard.mount(document.querySelector('#mDashboard'),[],()=>true)''');assert page.locator('#mDashFilter').is_disabled();print('PASS empty group disabled filter')
    browser.close()

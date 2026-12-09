# Only newly authored readiness.js executed; baseline HTML, CSS are inert fixture.
from pathlib import Path
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
p=Path(__file__).resolve().parents[1]
s=BeautifulSoup((p/'index.html').read_text(),'html.parser')
for t in s(['script','link']):t.decompose()
# only header and new view plus existing inline CSS, no existing app handlers
header=str(s.select_one('.huni-header')); panel=s.select_one('#huni-persiapan');del panel['hidden']; styles='\n'.join(t.get_text() for t in s('style'))+'\n'+(p/'assets/ux.css').read_text()+'\n'+(p/'assets/readiness.css').read_text()
html=f'<!doctype html><html lang="id"><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>{styles}</style></head><body>{header}<main class="huni-public">{panel}</main></body></html>'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']); pg=b.new_page(viewport={'width':390,'height':844});pg.route('**/*',lambda r:r.abort());pg.set_content(html);pg.add_script_tag(path=str(p/'assets/readiness.js'))
 def check(name,expr):
  assert expr,name; print('PASS',name)
 check('home default', '12 belum diperiksa' in pg.locator('#hr-home-summary').inner_text())
 pg.locator('#hr-home-0').select_option('checked');pg.locator('#hr-home-1').select_option('issue');check('home counts', '1 sudah' in pg.locator('#hr-home-summary').inner_text() and '1 bermasalah' in pg.locator('#hr-home-summary').inner_text())
 pg.locator('#hr-doc-0').select_option('checked');pg.locator('[data-hr-reset=hr-home]').click();check('independent reset',pg.locator('#hr-home-0').input_value()=='pending' and pg.locator('#hr-doc-0').input_value()=='checked')
 pg.locator('#hr-cost-0').fill('1.000.000');pg.locator('#hr-cost-1').fill('0');pg.locator('#hr-cost-11').fill('500000');pg.locator('#hr-cost-form button[type=submit]').click();t=pg.locator('#hr-cost-result').inner_text();check('cost split and unknown','Rp1.000.000' in t and 'Rp500.000' in t and 'belum lengkap' in t)
 pg.locator('#hr-cost-0').fill('-1');pg.locator('#hr-cost-form button[type=submit]').click();check('cost reject',pg.locator('#hr-cost-0').get_attribute('aria-invalid')=='true' and 'Periksa nominal' in pg.locator('#hr-cost-result').inner_text())
 pg.locator('#hr-cost-form button[type=reset]').click();check('cost reset',pg.locator('#hr-cost-0').input_value()=='' and 'Isi biaya' in pg.locator('#hr-cost-result').inner_text())
 pg.locator('input[name=hr-q0][value="1"]').check();pg.locator('#hr-quiz-form button[type=submit]').click();check('quiz score and unanswered','1 benar dari 10' in pg.locator('#hr-quiz-result').inner_text() and '9 belum dijawab' in pg.locator('#hr-quiz-result').inner_text())
 check('quiz explanation',pg.locator('#hr-feedback-0').is_visible() and 'Benar.' in pg.locator('#hr-feedback-0').inner_text())
 pg.locator('#hr-quiz-form button[type=reset]').click();check('quiz reset',not pg.locator('#hr-feedback-0').is_visible() and not pg.locator('input[name=hr-q0][value="1"]').is_checked())
 pg.locator('[data-hr-jump=hr-cost]').click();check('jump focus',pg.evaluate('document.activeElement.textContent').startswith('CostCheck'))
 for w in [360,390,1440]:
  for theme in ['light','dark']:
   pg.set_viewport_size({'width':w,'height':844});pg.evaluate('(t)=>document.documentElement.dataset.huniTheme=t',theme)
   check(f'no overflow {w} {theme}',pg.evaluate('document.documentElement.scrollWidth <= innerWidth'))
 pg.set_viewport_size({'width':390,'height':844});pg.evaluate("document.documentElement.dataset.huniTheme='dark';window.scrollTo({top:0,behavior:'instant'})");pg.screenshot(path='/mnt/data/HUNIDAYA_v1.8_Persiapan_Mobile_Dark.png')
 b.close()

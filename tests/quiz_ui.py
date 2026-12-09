# Execute only newly authored quiz.js; existing HTML/CSS treated as inert fixtures.
from pathlib import Path
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
import json,re,sys
p=Path(__file__).resolve().parents[1]
s=BeautifulSoup((p/'index.html').read_text(),'html.parser')
for t in s(['script','link']):t.decompose()
header=str(s.select_one('.huni-header')); panel=s.select_one('#huni-persiapan');del panel['hidden']; styles='\n'.join(t.get_text() for t in s('style'))+'\n'+(p/'assets/ux.css').read_text()+'\n'+(p/'assets/readiness.css').read_text()
html=f'<!doctype html><html lang="id"><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>{styles}</style></head><body>{header}<main class="huni-public">{panel}</main></body></html>'
bank=json.loads(re.search(r'const bank = (\[.*?\]);\n', (p/'assets/quiz.js').read_text(),re.S).group(1))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']); pg=b.new_page(viewport={'width':390,'height':844}); pg.route('**/*',lambda r:r.abort()); errors=[];pg.on('pageerror',lambda e:errors.append(str(e)));pg.set_content(html);pg.add_script_tag(path=str(p/'assets/quiz.js'))
 def check(name,expr):
  assert expr,name; print('PASS',name,flush=True)
 def radio(q,correct=True):return pg.locator(f'input[name="hr-{q["id"]}"][value="{q["correct"] if correct else (q["correct"]+1)%3}"]')
 def choose(c):pg.locator('#hr-quiz-category').select_option(c)
 def submit():pg.locator('#hr-quiz-form button[type=submit]').click()
 def reset():pg.locator('#hr-quiz-reset').click()
 def summary():return pg.locator('#hr-quiz-result').inner_text()
 def count():return pg.locator('.hr-question:visible').count()
 check('default eight visible, empty progress',count()==8 and '0 dari 8' in pg.locator('#hr-quiz-progress').inner_text())
 radio(bank[0]).check();radio(bank[1],False).check();submit();check('one correct, one wrong, six unanswered',all(x in summary() for x in ['1 benar dari 8','1 belum tepat','6 belum dijawab','13/100']))
 check('feedback text and answer key',all(pg.locator(f'#hr-feedback-{q["id"]}').is_visible() for q in bank[:8]) and 'Jawaban benar:' in pg.locator('#hr-feedback-q01').inner_text())
 radio(bank[1]).check();check('answer change invalidates score',not pg.locator('#hr-feedback-q01').is_visible() and 'Jawab pertanyaan' in summary())
 choose('kpr');radio(bank[8]).check();submit();check('category score isolated', '1 benar dari 8' in summary() and '7 belum dijawab' in summary())
 choose('keuangan');check('answer preserved on switch',radio(bank[0]).is_checked() and radio(bank[1]).is_checked())
 reset();choose('kpr');check('category reset preserves other category',radio(bank[8]).is_checked());choose('keuangan');check('reset active clears answers',not radio(bank[0]).is_checked())
 pg.locator('#hr-quiz-next').click();check('next category and focus',pg.locator('#hr-quiz-category').input_value()=='kpr' and pg.evaluate('document.activeElement.id')=='hr-quiz-category')
 choose('all');check('all 48 visible',count()==48 and '1 dari 48' in pg.locator('#hr-quiz-progress').inner_text());submit();check('all score one correct', '1 benar dari 48' in summary() and '47 belum dijawab' in summary())
 reset();check('explicit all reset',pg.locator('#hr-quiz-reset').inner_text()=='Ulangi semua 48 soal' and pg.locator('#hr-quiz-form input:checked').count()==0)
 for q in bank:radio(q).check()
 submit();check('all 48 correct', '48 benar dari 48' in summary() and '100/100' in summary());choose('keamanan');check('last category hides next',not pg.locator('#hr-quiz-next').is_visible())
 for w in [360,390,1440]:
  for theme in ['light','dark']:
   pg.set_viewport_size({'width':w,'height':844});pg.evaluate('(t)=>document.documentElement.dataset.huniTheme=t',theme)
   check(f'no horizontal overflow {w} {theme}',pg.evaluate('document.documentElement.scrollWidth <= innerWidth'))
 check('no quiz script errors',not errors)
 choose('keuangan');reset();pg.set_viewport_size({'width':390,'height':844});pg.evaluate("document.documentElement.dataset.huniTheme='dark'");pg.locator('#hr-quiz').scroll_into_view_if_needed();pg.evaluate("window.scrollTo({top:document.querySelector('#hr-quiz').getBoundingClientRect().top+scrollY-110,behavior:'instant'})")
 if len(sys.argv)>1:pg.screenshot(path=sys.argv[1])
 b.close()

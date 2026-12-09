# Test only the newly authored backup page; all requests fulfilled from candidate or blocked.
from pathlib import Path
from playwright.sync_api import sync_playwright
import json, tempfile
root=Path(__file__).resolve().parents[1]
base='https://hunidaya-backup-test.invalid/'
allowed={'backup.html':'text/html','assets/backup.css':'text/css','assets/backup-crypto.js':'application/javascript','assets/backup-ui.js':'application/javascript','icons/icon-192.png':'image/png'}
fixture=b'{"aplikasi":"HUNIDAYA","profil":[{"kode":"SYNTHETIC"}]}\n'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 c=b.new_context(accept_downloads=True,viewport={'width':390,'height':844},color_scheme='light'); unexpected=[]
 def route(r):
  path=r.request.url.removeprefix(base)
  if path in allowed:r.fulfill(status=200,content_type=allowed[path],body=(root/path).read_bytes())
  else:unexpected.append(r.request.url);r.abort()
 c.route('**/*',route); p=c.new_page(); p.goto(base+'backup.html',timeout=8000)
 def ck(name,cond):
  assert cond,name;print('PASS '+name,flush=True)
 ck('B01 secure context and Web Crypto available',p.evaluate('isSecureContext && !!crypto.subtle'))
 ck('B02 no action before consent',p.locator('#process').is_disabled())
 def load(data,name):p.locator('#source').set_input_files({'name':name,'mimeType':'application/octet-stream','buffer':data})
 def fill(pw,confirm=False):
  p.locator('#pass').fill(pw)
  if confirm:p.locator('#confirm').fill(pw)
  p.locator('#consent').check()
 phrase='synthetic phrase for test only'
 load(fixture,'test.json');fill(phrase,True);p.locator('#consent').uncheck();ck('B03 selected file still gated by consent',p.locator('#process').is_disabled());p.locator('#consent').check()
 p.locator('#confirm').fill('different phrase for test');p.locator('#process').click();ck('B04 mismatch rejected',p.locator('#download').is_hidden() and 'belum sama' in p.locator('#status').inner_text());p.locator('#confirm').fill(phrase);p.locator('#process').click();p.locator('#download').wait_for(state='visible',timeout=10000)
 ck('B05 password cleared',p.locator('#pass').input_value()=='' and p.locator('#confirm').input_value()=='')
 with p.expect_download() as d:p.locator('#download').click()
 enc=d.value.path().read_bytes();ck('B06 encrypted download',enc[:8]==b'HUNIBAK1' and fixture not in enc)
 p.locator('input[value=decrypt]').check();ck('B07 old output revoked on mode change',p.locator('#download').is_hidden());load(enc,'test.hunibak');fill('wrong phrase for test');p.locator('#process').click();p.wait_for_function("document.querySelector('#status').textContent.includes('salah atau file rusak')",timeout=10000);ck('B08 wrong password no download',p.locator('#download').is_hidden());fill(phrase);p.locator('#process').click();p.locator('#download').wait_for(state='visible',timeout=10000)
 with p.expect_download() as d:p.locator('#download').click()
 ck('B09 byte-identical JSON download',d.value.path().read_bytes()==fixture);p.locator('#clear').click();ck('B10 clear invalidates output and selection',p.locator('#download').is_hidden() and p.locator('#process').is_disabled() and p.locator('#source').input_value()=='')
 for w in (360,390,1440):
  p.set_viewport_size({'width':w,'height':844})
  for theme in ('light','dark'):
   if p.locator('html').get_attribute('data-theme')!=theme:p.locator('#theme').click()
   ck('B11 layout '+str(w)+' '+theme,p.evaluate('document.documentElement.scrollWidth<=innerWidth'))
 ck('B12 no unexpected network requests',not unexpected)
 b.close()

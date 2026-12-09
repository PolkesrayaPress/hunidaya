# Isolated fixture: only newly authored guard JS executes. No existing application source.
from pathlib import Path
from playwright.sync_api import sync_playwright
p=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 c=b.new_context();c.route('**/*',lambda r:r.fulfill(status=200,content_type='text/html',body='<!doctype html><title>Isolated mentor guard</title>') if r.request.url=='http://localhost:8765/' else r.abort())
 a=c.new_page();d=c.new_page()
 for page in (a,d):
  page.goto('http://localhost:8765/');page.add_script_tag(path=str(p/'assets/mentor-guard.js'));page.evaluate("window.guard=HuniMentorGuard.create(localStorage,'synthetic-mentor-test',navigator.locks)")
 def check(name,x):
  assert x,name;print('PASS '+name,flush=True)
 check('B01 both tabs support Web Locks',all(x.evaluate('guard.coordinated') for x in (a,d)))
 # Hold lock externally until both guards request it. Release after first and second queued.
 a.evaluate("window.held=new Promise(resolve=>window.release=resolve); navigator.locks.request('hunidaya:write:synthetic-mentor-test',()=>held); undefined")
 # Wait until actual holder observed.
 a.wait_for_function("async()=> (await navigator.locks.query()).held.some(x=>x.name==='hunidaya:write:synthetic-mentor-test')")
 a.evaluate("window.result=guard.write({profiles:[{kode:'A01'}]}); undefined")
 d.evaluate("window.result=guard.write({profiles:[{kode:'A02'}]}); undefined")
 a.wait_for_function("async()=> (await navigator.locks.query()).pending.filter(x=>x.name==='hunidaya:write:synthetic-mentor-test').length===2")
 a.evaluate('release()')
 check('B02 actual queued tabs: first writes, second refuses stale',a.evaluate('result')=='ok' and d.evaluate('result')=='stale')
 check('B03 first record preserved in both views',all(x.evaluate("JSON.parse(localStorage.getItem('synthetic-mentor-test')).profiles[0].kode")=='A01' for x in (a,d)))
 check('B04 stale tab detects conflict',d.evaluate('guard.status()')=='stale')
 d.reload();d.add_script_tag(path=str(p/'assets/mentor-guard.js'));d.evaluate("window.guard=HuniMentorGuard.create(localStorage,'synthetic-mentor-test',navigator.locks)")
 check('B05 reload reads saved profile without mutation',d.evaluate('guard.initial.profiles[0].kode')=='A01' and d.evaluate('guard.status()')=='ready')
 check('B06 next write after reload succeeds',d.evaluate("guard.write({profiles:[{kode:'A02'}]})")=='ok' and a.evaluate('guard.status()')=='stale')
 b.close()

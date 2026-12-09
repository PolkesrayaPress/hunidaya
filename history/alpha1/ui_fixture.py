"""Isolated new UI only: no legacy JS, no network, synthetic profile + mock engine."""
from pathlib import Path
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]
soup=BeautifulSoup((base/'index.html').read_text(),'html.parser')
html='<html><head><style>'+soup.style.string+'\n'+(base/'assets/ux.css').read_text()+'</style></head><body><main class="content">'+str(soup.select_one('#hpCompare'))+str(soup.select_one('#hpGoal'))+'</main></body></html>'
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=browser.new_page(viewport={'width':390,'height':844});page.route('**/*',lambda r:r.abort());errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content(html);page.add_script_tag(content=(base/'assets/planning.js').read_text())
 page.evaluate('''() => {const d={price:182000000,flppDp:1,flppTerm:20,closingCosts:0,region:{cap:182000000},oldRent:0,newCosts:150000,maintenance:100000,savings:3200000,rows:[[5200000,3300000],[4100000,3100000],[6000000,3600000],[3600000,3000000],[5500000,3400000],[4800000,3200000]].map(([income,expense])=>({income,expense}))};const m={valid:true,history:{meaningful:true},flpp:{},dataOrigin:'Data sintetis'};HuniPlanning.init(()=>({d,m}),{amortization:p=>p/180,classifyFinancial:(d,h,p,dp)=>({payment:p,upfront:dp,reserve:d.savings-dp,normal:1000000-p,low:-250000-p})});}''')
 page.locator('#hpCompare summary').click();page.locator('#hpCompareRun').click();assert 'Isi harga A dan B' in page.locator('#hpCompareMsg').inner_text();print('UI01 invalid blank comparison PASS')
 page.locator('#hpUsePrice').click();assert page.locator('#hpPriceA').input_value()=='182000000';page.locator('#hpPriceB').fill('120000000');page.locator('#hpCompareRun').click();assert page.locator('#hpCompareResult article').count()==2;print('UI02 two comparisons / copy price PASS (mock engine)')
 page.locator('#hpPriceC').fill('190000000');assert page.locator('#hpCompareResult article').count()==0;page.locator('#hpCompareRun').click();assert page.locator('#hpCompareResult article').count()==3;assert 'Di atas batas' in page.locator('#hpCompareResult article').last.inner_text();print('UI03 three comparisons, cap flag, stale results cleared PASS')
 page.evaluate('HuniPlanning.invalidate()');assert page.locator('#hpCompareResult article').count()==0;print('UI04 core invalidation hook PASS')
 page.locator('#hpGoal summary').click();page.locator('#hpTarget').fill('15000000');page.locator('#hpSaved').fill('3000000');page.locator('#hpMonthly').fill('500000');page.locator('#hpGoalRun').click();assert '24 bulan' in page.locator('#hpGoalResult').inner_text();print('UI05 goal result PASS')
 page.locator('#hpMonthly').fill('0');page.locator('#hpGoalRun').click();assert 'Belum dapat tercapai' in page.locator('#hpGoalResult').inner_text();print('UI06 zero monthly PASS')
 for mode in ['light','dark']:
  page.evaluate('(v)=>document.documentElement.dataset.huniTheme=v',mode);assert page.evaluate('document.documentElement.scrollWidth <= innerWidth');print('UI07 '+mode+' 390px no horizontal overflow PASS (fixture only)')
 page.evaluate('HuniPlanning.reset()');assert page.locator('#hpTarget').input_value()=='' and page.locator('#hpPriceA').input_value()=='';assert page.locator('#hpGoalResult').inner_text()=='';assert not errors,errors;print('UI08 reset, no fixture pageerror PASS')
 browser.close()

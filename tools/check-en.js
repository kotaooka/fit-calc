// 英語版の画面の確認（Playwright）。日本語版と英語版に同じ入力を入れて数値が一致すること、
// 全部の選択肢・図の種類・不正な入力・ボタンのあとで英語版に日本語が残らないこと、言語のリンクを確かめる
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { JA } = require('./make-en');

const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const KEY = 'fit-calc-inputs';

function serve() {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
    res.end(fs.readFileSync(f));
  });
  return new Promise(r => srv.listen(0, '127.0.0.1', () => r(srv)));
}

const FIT = { D: '25', hl: 'H', hg: '7', sl: 'g', sg: '6', th0: '0', th1: '0', ts0: '10', ts1: '20', creq: '0', sweep: 's', list: 'hole' };
const THR = { sel: '8|1.25', d: '', P: '', q: 'medium', len: 'N', fp: 'Hg', ic: '6H', ec: '6g', ti0: '0', ti1: '0', te0: '5', te1: '8', creq: '0', sweep: 'e', zone: 'shape' };
const CASES = [
  { mode: 'fit', fit: FIT, thr: THR },
  { mode: 'fit', fit: { ...FIT, D: '1234.5' }, thr: THR },
  { mode: 'fit', fit: { ...FIT, D: '80', hl: 'H', hg: '7', sl: 'p', sg: '6', ts0: '0', ts1: '0', th0: '3', th1: '5', creq: '2', list: 'shaft' }, thr: THR },
  { mode: 'fit', fit: { ...FIT, D: '400', hl: 'K', hg: '7', sl: 'h', sg: '6', ts0: '0', ts1: '0' }, thr: THR },
  { mode: 'fit', fit: { ...FIT, D: '10', hl: 'H', hg: '7', sl: 'u', sg: '6', creq: '5' }, thr: THR },
  { mode: 'fit', fit: { ...FIT, D: '20', sl: 't' }, thr: THR },
  { mode: 'fit', fit: { ...FIT, D: '20', hl: 'J', hg: '9' }, thr: THR },
  { mode: 'fit', fit: { ...FIT, D: '3', sl: 'e', ts1: '2' }, thr: THR },
  { mode: 'fit', fit: { ...FIT, ts0: '30', ts1: '10' }, thr: THR },
  { mode: 'thr', fit: FIT, thr: THR },
  { mode: 'thr', fit: FIT, thr: { ...THR, zone: 'pitch', te0: '0', te1: '0', ti0: '4', ti1: '6' } },
  { mode: 'thr', fit: FIT, thr: { ...THR, zone: 'all', te1: '40', creq: '10' } },
  { mode: 'thr', fit: FIT, thr: { ...THR, sel: 'custom', d: '100', P: '3', q: 'coarse', len: 'L', fp: 'Hg', ic: '8H', ec: '9g8g' } },
  { mode: 'thr', fit: FIT, thr: { ...THR, sel: 'custom', d: '8', P: '2' } },
  { mode: 'thr', fit: FIT, thr: { ...THR, sel: '3|0.5', q: 'coarse', ic: '7H', ec: '8g' } },
  { mode: 'thr', fit: FIT, thr: { ...THR, sel: '2|0.4', q: '', ic: '6H', ec: '6e' } },
  { mode: 'thr', fit: FIT, thr: { ...THR, q: '', ic: '6G', ec: '8g', te0: '0', te1: '0' } },
  { mode: 'explain', fit: FIT, thr: THR },
];

async function state(page) {
  return page.evaluate(() => {
    const txt = sel => [...document.querySelectorAll(sel)].map(e => e.textContent.replace(/,/g, '').replace(/ /g, ' ').match(/[−+-]?\d+(\.\d+)?/g) || []);
    return {
      kpi: txt('#fKpi b, #tKpi b'),
      res: txt('#fRes td, #tRes td, #tRoom td'),
      msgs: [...document.querySelectorAll('#fMsgs .msg, #tMsgs .msg')].map(m => m.className),
      bad: [...document.querySelectorAll('.bad')].map(e => e.id),
      rows: document.querySelectorAll('#fListFig .pick, #tListFig .pick').length,
      title: document.getElementById('fListTitle').textContent.match(/[A-Za-z]+\d+/g),
    };
  });
}

async function leftovers(page) {
  return page.evaluate(re => {
    const ja = new RegExp(re);
    const out = [];
    const text = document.body.innerText.replace('日本語', '');
    text.split('\n').forEach(l => { if (ja.test(l)) out.push(l); });
    document.querySelectorAll('[aria-label],[title],[placeholder],[alt],optgroup[label]').forEach(el => {
      for (const a of ['aria-label', 'title', 'placeholder', 'alt', 'label']) { const v = el.getAttribute(a); if (v && ja.test(v)) out.push(`${a}=${v}`); }
    });
    document.querySelectorAll('option, svg text, svg title').forEach(o => { if (ja.test(o.textContent)) out.push(o.textContent); });
    if (ja.test(document.title)) out.push(document.title);
    return out;
  }, JA.source);
}

(async () => {
  const srv = await serve();
  const base = `http://127.0.0.1:${srv.address().port}/`;
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ serviceWorkers: 'block', viewport: { width: 1100, height: 900 } });
  await ctx.addInitScript(() => {
    window.__copied = [];
    try { Object.defineProperty(navigator, 'clipboard', { value: { writeText: t => { window.__copied.push(t); return Promise.resolve(); } } }); } catch (e) { }
  });
  const errors = [];
  const problems = [];
  const open = async (url, st) => {
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(`${url}: ${e.message}`));
    page.on('console', m => { if (m.type() === 'error') errors.push(`${url}: ${m.text()}`); });
    await page.goto(base);
    await page.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [KEY, st]);
    await page.goto(base + url);
    return page;
  };
  const check = async (page, where) => {
    const left = await leftovers(page);
    if (left.length) problems.push(`英語版に日本語が残る（${where}）: ${[...new Set(left)].join(' | ')}`);
  };
  let compared = 0;
  for (const st of CASES) {
    const ja = await open('', st), en = await open('en/', st);
    const a = await state(ja), b = await state(en);
    if (JSON.stringify(a) !== JSON.stringify(b)) problems.push(`数値が違う ${JSON.stringify(st)}\n  ja ${JSON.stringify(a)}\n  en ${JSON.stringify(b)}`);
    compared++;
    await check(en, JSON.stringify({ mode: st.mode, fit: st.mode === 'fit' ? st.fit : undefined, thr: st.mode === 'thr' ? st.thr : undefined }));
    await ja.close(); await en.close();
  }

  const en = await open('en/', CASES[0]);
  let shown = 0;
  const each = async (sel, where) => {
    const vals = await en.evaluate(s => [...document.querySelectorAll(s + ' option')].filter(o => !o.disabled).map(o => o.value), sel);
    for (const v of vals) { await en.selectOption(sel, v); shown++; await check(en, `${where} ${v}`); }
    return vals.length;
  };
  // はめあい：よく使うはめあい・穴と軸の全部の記号と等級
  await each('#fPreset', 'よく使うはめあい');
  await each('#fHl', '穴の記号'); await en.selectOption('#fHl', 'H');
  await each('#fHg', '穴の等級'); await en.selectOption('#fHg', '7');
  await each('#fSl', '軸の記号'); await en.selectOption('#fSl', 'g');
  await each('#fSg', '軸の等級'); await en.selectOption('#fSg', '6');
  for (const b of ['#fSweep button[data-v="h"]', '#fList button[data-v="shaft"]', '#fListFig .pick', '#fSweep button[data-v="s"]', '#fList button[data-v="hole"]', '#fClearCoat', '#fExample', '#fCopy']) {
    await en.click(b); shown++; await check(en, `${b} の後`);
  }
  for (const [id, v] of [['#fD', '0'], ['#fD', 'abc'], ['#fD', '600'], ['#fD', '25'], ['#fTs0', '-1'], ['#fTs0', '30'], ['#fTs0', '10'], ['#fCreq', 'x'], ['#fCreq', '30'], ['#fCreq', '0'], ['#fTh1', '5']]) {
    await en.fill(id, v); shown++; await check(en, `${id}=${v}`);
  }
  await en.fill('#fD', 'x'); await en.click('#fCopy'); await check(en, '不正な入力でコピー'); await en.fill('#fD', '25');
  // ねじ
  await en.click('nav.tabs button[data-tab="thr"]');
  await each('#tQ', '精度の区分'); await en.selectOption('#tQ', 'medium');
  await each('#tL', 'はめあい長さ'); await en.selectOption('#tL', 'N');
  await each('#tFp', '位置の組み合わせ'); await en.selectOption('#tFp', 'Hg');
  await each('#tIc', 'めねじ'); await en.selectOption('#tIc', '6H');
  await each('#tEc', 'おねじ'); await en.selectOption('#tEc', '6g');
  for (const z of ['shape', 'pitch', 'all']) {
    await en.click(`#tZoneSel button[data-v="${z}"]`);
    const n = await each('#tSel', `図 ${z}・ねじ`);
    if (!n) problems.push('ねじの選択肢が無い');
    await en.selectOption('#tSel', '8|1.25');
  }
  await en.selectOption('#tSel', 'custom');
  for (const [id, v] of [['#tD', ''], ['#tD', '8'], ['#tP', '2'], ['#tP', '0.3'], ['#tD', '400'], ['#tD', '10'], ['#tP', '1.5'], ['#tTe1', '40'], ['#tTe0', '50'], ['#tTe0', '5'], ['#tCreq', '20'], ['#tCreq', '0'], ['#tTi1', '3']]) {
    await en.fill(id, v); shown++; await check(en, `${id}=${v}`);
  }
  for (const b of ['#tSweep button[data-v="i"]', '#tListFig .pick', '#tSweep button[data-v="e"]', '#tClearCoat', '#tExample', '#tCopy', '#themeBtn', '#themeBtn', '#themeBtn']) {
    await en.click(b); shown++; await check(en, `${b} の後`);
  }
  await en.click('nav.tabs button[data-tab="explain"]'); await check(en, '解説');
  const copied = await en.evaluate(() => window.__copied);
  if (copied.length < 2) problems.push(`コピーした回数が足りない: ${copied.length}`);
  copied.forEach(c => { if (JA.test(c)) problems.push('コピーした文に日本語が残る: ' + c.split('\n').filter(l => JA.test(l)).join(' | ')); });
  const link = await en.evaluate(() => { const a = document.querySelector('a.lang'); return [a.getAttribute('href'), a.textContent, document.querySelector('a.home').getAttribute('href'), document.documentElement.lang]; });
  if (link[0] !== '../' || link[1] !== '日本語' || link[2] !== 'https://kotaooka.github.io/qc-workbench/en/' || link[3] !== 'en') problems.push('言語のリンクが違う: ' + link);
  const jaPage = await open('', CASES[0]);
  const jaLink = await jaPage.evaluate(() => { const a = document.querySelector('a.lang'); return [a.getAttribute('href'), a.textContent, a.getAttribute('hreflang')]; });
  if (jaLink.join() !== 'en/,English,en') problems.push('日本語版の言語のリンクが違う: ' + jaLink);

  const PRE = ['fKpi', 'fMsgs', 'fRes', 'fListTitle'];
  const grab = p => p.evaluate(ids => ids.map(i => document.getElementById(i).innerHTML.replace(/&nbsp;|\s/g, '')), PRE);
  for (const lang of ['', 'en/']) {
    const c0 = await browser.newContext({ javaScriptEnabled: false });
    const p0 = await c0.newPage(); await p0.goto(base + lang); const html = await grab(p0); await c0.close();
    const c1 = await browser.newContext({ serviceWorkers: 'block' });
    const p1 = await c1.newPage(); await p1.goto(base + lang); await p1.waitForTimeout(50); const js = await grab(p1); await c1.close();
    PRE.forEach((id, i) => { if (html[i] !== js[i]) problems.push(`最初の表示の #${id} が既定の入力の結果と違う（${lang || 'ja/'}）\n  HTML ${html[i].slice(0, 300)}\n  JS   ${js[i].slice(0, 300)}`); });
  }
  const clsLog = [];
  for (const lang of ['', 'en/']) for (const width of [390, 1280]) {
    const c = await browser.newContext({ serviceWorkers: 'block', viewport: { width, height: 800 } });
    const p = await c.newPage();
    await p.route(/\/js\/[^/]*\.js$/, async r => { await new Promise(z => setTimeout(z, 400)); await r.continue(); });
    await p.addInitScript(() => { window.__cls = 0; new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
    await p.goto(base + lang, { waitUntil: 'networkidle' }); await p.waitForTimeout(500);
    const cls = await p.evaluate(() => window.__cls);
    clsLog.push(`${lang || 'ja/'}${width}px ${cls.toFixed(3)}`);
    if (cls > 0.1) problems.push(`JS を 400 ms 遅らせると開いた直後に画面がずれる（${lang || 'ja/'} ${width}px、CLS ${cls.toFixed(3)}）`);
    await c.close();
  }
  console.log('JS を 400 ms 遅らせたときの CLS：' + clsLog.join('、'));
  await browser.close();
  srv.close();
  errors.forEach(e => problems.push('コンソールのエラー ' + e));
  console.log(`日英の数値の比較 ${compared} 組、英語版の表示の確認 ${shown} 回、コピー ${copied.length} 回`);
  if (problems.length) { problems.forEach(p => console.log('✕ ' + p)); process.exit(1); }
  console.log('問題なし');
})();

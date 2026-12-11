from playwright.sync_api import sync_playwright
from qcw_shot import FONT_CHECK, OUT, open_page, serve

URL = serve()


def open_at(b, path='index.html', **ctx):
    probe = 'Fit' if path.startswith('en/') else 'はめあい'
    pg = open_page(b, URL + path, probe, '+21', **ctx)
    pg.evaluate("localStorage.removeItem('fit-calc-inputs')"); pg.reload(); pg.wait_for_load_state('networkidle')
    ok = pg.evaluate(FONT_CHECK, [probe, '+21'])
    assert all(ok), f'フォント未読込: {ok}'
    pg.wait_for_timeout(300)
    return pg


def scroll_to(pg, sel):
    pg.evaluate(f"window.scrollTo(0, document.querySelector('{sel}').getBoundingClientRect().top + scrollY - document.querySelector('header.top').offsetHeight - 12)")
    pg.wait_for_timeout(200)


def shoot(b, path, prefix):
    pg = open_at(b, path, viewport={'width': 1100, 'height': 1000}, color_scheme='light')
    pg.screenshot(path=str(OUT / f'{prefix}main.png'), full_page=False)
    scroll_to(pg, '#fSweepFig')
    pg.screenshot(path=str(OUT / f'{prefix}sweep.png'), full_page=False)
    pg.click('nav.tabs button[data-tab="thr"]'); pg.wait_for_timeout(300)
    scroll_to(pg, '#thrPanel')
    pg.screenshot(path=str(OUT / f'{prefix}thread.png'), full_page=False)
    m = open_at(b, path, viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True, color_scheme='dark')
    scroll_to(m, '#fZone')
    m.screenshot(path=str(OUT / f'{prefix}mobile.png'))


with sync_playwright() as p:
    b = p.chromium.launch()
    shoot(b, 'index.html', '')
    shoot(b, 'en/index.html', 'en-')
    b.close()
print('docs/screenshots/ に保存しました（英語版は en-*.png）')

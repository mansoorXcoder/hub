"""Run with a development server and a production preview already running."""
from pathlib import Path
from shutil import which
from sys import argv
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright, expect

dev = 'http://127.0.0.1:5173/'
base = argv[1] if len(argv) > 1 else 'http://127.0.0.1:4173/hub/'
pages = ['', 'about', 'projects', 'portfolio', 'credentials', 'connections']
upload = Path(__file__).resolve().parents[1] / 'src/assets/profile/mansoor.png'


def visit(name, root=base):
    path = f'pages/{name}/' if name else ''
    assert page.goto(root + path).ok
    page.locator('main h1').wait_for()
    page.evaluate('document.fonts.ready')


def button(label):
    return page.get_by_role('button', name=label, exact=True)


def routes():
    for width in [1366, 768, 360]:
        page.set_viewport_size(dict(width=width, height=850))
        for name in pages:
            visit(name)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (width, name)
            for link in page.locator('a[href^="http"]').all():
                url = urlparse(link.get_attribute('href'))
                assert url.scheme == 'https' and url.hostname and link.get_attribute('target') == '_blank'
            for image in page.locator('main img:visible').all():
                image.scroll_into_view_if_needed()
                page.wait_for_function('img => img.complete && img.naturalWidth > 0', arg=image.element_handle())
    page.set_viewport_size(dict(width=1366, height=850))
    visit('')
    page.locator('nav[aria-label="Main navigation"]').get_by_text('About', exact=True).click()
    expect(page.locator('main h1')).to_have_text('About Me')
    assert page.url == base + 'pages/about/'
    for old, target in [('resumes', 'credentials/#resumes'), ('social', 'connections/#social'),
                        ('pages/tech', 'connections/#tech-hub'), ('showcase', 'portfolio/')]:
        assert page.goto(base + old + '/').ok
        page.wait_for_url(base + 'pages/' + target)
        page.locator('main h1').wait_for()
    print('Routes, links, image loading, viewport widths and aliases passed')


def appearance():
    visit('')
    expect(page.locator('.welcome-dock a')).to_have_count(4)
    slides = page.locator('.welcome-message')
    for event, x in [('touchstart', 180), ('touchend', 70)]:
        slides.dispatch_event(event, dict(changedTouches=[dict(identifier=1, clientX=x, clientY=10)]))
    expect(button('Show About Me')).to_have_attribute('aria-current', 'true')
    button('Show Welcome').click()
    button('Next message').click()
    expect(button('Show About Me')).to_have_attribute('aria-current', 'true')
    button('Previous message').click()
    expect(button('Show Welcome')).to_have_attribute('aria-current', 'true')
    button('Appearance').click()
    for label in ['Light', 'Dark', 'System']:
        page.locator('.hub-theme-options label').get_by_text(label).click()
        assert page.evaluate("localStorage.getItem('hub_theme_mode')") == label.lower()
    page.emulate_media(color_scheme='dark')
    expect(page.locator('html')).to_have_attribute('data-mode', 'dark')
    button('Customize appearance').click()
    page.locator('input[type=range]').last.fill('2')
    button('Close panel').click()
    page.mouse.move(2, 2)
    expect(button('Show About Me')).to_have_attribute('aria-current', 'true', timeout=4000)
    button('Customize appearance').click()
    button('Accent #bd9aff').click()
    page.get_by_label('Enable animations').uncheck()
    button('Wallpaper and portrait').click()
    for name in ['Background', 'Portrait']:
        button(name).click()
        page.locator('input[type=file]').set_input_files(upload)
        expect(button('My upload')).to_be_enabled()
    button('Apply images').click()
    expect(page.locator('#welcome-control-panel')).to_have_count(0)
    page.reload()
    for kind in ['wallpaper', 'portrait']:
        page.wait_for_selector(f'.welcome-{kind} img[src^="blob:"]')
    expect(page.locator('.hub-welcome')).to_have_attribute('data-motion', 'off')
    assert page.locator('.hub-welcome').evaluate("e => e.style.getPropertyValue('--welcome-accent')") == '#bd9aff'
    button('Customize appearance').click()
    button('Reset appearance').click()
    expect(page.locator('.hub-welcome')).to_have_attribute('data-motion', 'on')
    button('Wallpaper and portrait').click()
    button('Default images').click()
    button('Apply images').click()
    expect(page.locator('.welcome-portrait img[src^="blob:"]')).to_have_count(0)
    print('Carousel, themes, uploads, reload and resets passed')


def catalogs():
    visit('projects')
    button('List').click()
    page.get_by_placeholder('Search projects').fill('android')
    expect(page.locator('.dash-project')).to_have_count(1)
    button('Web').click()
    expect(page.locator('.dash-project')).to_have_count(0)
    expect(button('Add custom project')).to_have_count(0)
    page.get_by_placeholder('Search projects').fill('')
    button('All').click()
    page.evaluate('''localStorage.setItem('hub_projects_v1', JSON.stringify([{
        id:'legacy', name:'Local test', description:'', demoUrl:'', type:'Academic', status:'Planned'
    }]))''')
    page.reload()
    expect(page.locator('.dash-project').first).to_contain_text('Academic · Planned')
    button('Carousel').click()
    button('Next project').click()
    page.wait_for_function("document.querySelector('.dash-carousel-track').scrollLeft > 0")
    visit('connections')
    links = page.locator('.dash-account a').evaluate_all('links => links.map(a => a.href)')
    assert len(set(links)) == len(links) >= 7
    button('Gaming').click()
    expect(page.locator('.dash-account')).to_have_count(1)
    button('All').click()
    page.get_by_placeholder('Search connections').fill('github')
    expect(page.locator('.dash-account')).to_have_count(1)
    print('Project layouts, filters, browser storage and connections passed')


def documents():
    visit('credentials')
    page.get_by_role('tab', name='Resumes').click()
    expect(page.locator('.dash-credential')).to_have_count(3)
    for card in page.locator('.dash-credential').all():
        card.get_by_text('Preview').click()
        preview = page.locator('dialog iframe')
        expect(preview).to_be_visible()
        assert page.request.get(preview.evaluate('el => el.src')).body().startswith(b'%PDF')
        button('Close').click()
        with page.expect_download() as event:
            card.get_by_text('Download').click()
        assert event.value.path().read_bytes().startswith(b'%PDF')
    print('Résumé previews and downloads passed')


def certificate_fixture(route):
    response = route.fetch()
    body = response.text().replace('export const certificates = owner.Certificates ?? [];', """
    export const certificates = Array.from({length: 7}, (_, i) => ({
      id: 'test-' + i, organization: 'Fixture', title: 'Fixture ' + i,
      category: i ? 'Design' : 'Code', issued: '2025-01-01',
      viewUrl: '/src/assets/profile/mansoor.png', verificationUrl: 'https://example.org/'
    }));""")
    route.fulfill(response=response, body=body)


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=which('chromium'))
    page = browser.new_page()
    page.set_default_timeout(5000)
    errors = []
    page.on('pageerror', lambda err: errors.append(str(err)))
    page.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
    page.on('response', lambda res: errors.append(res.url) if res.status >= 400 else None)
    routes()
    appearance()
    catalogs()
    documents()
    page.route('**/src/data/credentials.js*', certificate_fixture)
    visit('credentials', dev)
    button('Next credential').click()
    page.wait_for_function("document.querySelector('.dash-carousel-track').scrollLeft > 0")
    button('Code').click()
    expect(page.locator('.dash-credential')).to_have_count(1)
    button('Preview').click()
    expect(page.locator('dialog img')).to_be_visible()
    page.keyboard.press('Escape')
    expect(page.locator('dialog')).to_have_count(0)
    print('Development certificate fixture passed')
    assert not errors, errors
    browser.close()

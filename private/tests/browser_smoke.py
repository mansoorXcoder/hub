"""Run with a development server and a production preview already running."""
from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory
from shutil import which
from sys import argv
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright, expect

dev = 'http://127.0.0.1:5173/'
base = argv[1] if len(argv) > 1 else 'http://127.0.0.1:4173/hub/'
pages = ['', 'about', 'projects', 'portfolio', 'credentials', 'connections']
root = Path(__file__).resolve().parents[2]
upload = root / 'assets/dp/mansoor.png'


def visit(name, root=base):
    path = f'pages/{name}/' if name else ''
    assert page.goto(root + path).ok
    page.locator('main h1').wait_for()
    page.evaluate('document.fonts.ready')


def button(label):
    return page.get_by_role('button', name=label, exact=True)


def routes():
    # Keep the looping dock stationary while Playwright checks each image.
    page.emulate_media(reduced_motion='reduce')
    for width in [1366, 768, 360]:
        page.set_viewport_size(dict(width=width, height=850))
        for name in pages:
            visit(name)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (width, name)
            expect(page.locator('.dash-rail')).to_have_count(0)
            if name:
                expect(page.locator('.dash-nav a')).to_have_count(6)
                assert page.evaluate("document.querySelector('.dash-main > :first-child').getBoundingClientRect().top - document.querySelector('.dash-header').getBoundingClientRect().bottom >= 24"), (width, name)
            elif width == 360:
                button('Pages').click()
                expect(page.locator('.welcome-menu a')).to_have_count(6)
                page.keyboard.press('Escape')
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
    expect(page.locator('.about-facts dt')).to_have_count(4)
    expect(page.locator('.dash-contacts a')).to_have_count(4)
    page.get_by_text('Study details', exact=True).click()
    expect(page.locator('.dash-study dl')).to_be_visible()
    for old, target in [('resumes', 'credentials/#resumes'), ('social', 'connections/#social'),
                        ('pages/tech', 'connections/#tech-hub'), ('showcase', 'portfolio/')]:
        assert page.goto(base + old + '/').ok
        page.wait_for_url(base + 'pages/' + target)
        page.locator('main h1').wait_for()
    page.emulate_media(reduced_motion='no-preference')
    print('Routes, links, image loading, viewport widths and aliases passed')


def appearance():
    visit('')
    expect(page.locator('main h1')).to_have_text('P. Mansoor Ali Khan')
    expect(page.locator('.welcome-dock, .scene-picker, .welcome-play, .welcome-message .welcome-circle')).to_have_count(0)
    expect(page.locator('.welcome-pagination button')).to_have_count(7)
    assert page.locator('.welcome-lines').evaluate('el => el.getAnimations().length === 1')
    slides = page.locator('.welcome-message')
    box = slides.bounding_box()
    assert box['width'] <= 420 and box['height'] < 195
    for event, x in [('touchstart', 180), ('touchend', 70)]:
        slides.dispatch_event(event, dict(changedTouches=[dict(identifier=1, clientX=x, clientY=10)]))
    expect(button('Show About Me')).to_have_attribute('aria-current', 'true')
    button('Show Welcome').click()
    button('Show Welcome').press('ArrowRight')
    expect(button('Show About Me')).to_have_attribute('aria-current', 'true')
    button('Show Welcome').click()
    settings = button('Customize appearance')
    before = settings.bounding_box()
    expect(button('Appearance')).to_have_count(0)
    settings.click()
    assert before == settings.bounding_box()
    for icon in page.locator('.welcome-controls svg').all():
        expect(icon).to_be_visible()
    button('Appearance').click()
    for label in ['Light', 'Dark', 'System']:
        page.locator('.hub-theme-options label').get_by_text(label).click()
        assert page.evaluate("localStorage.getItem('hub_theme_mode')") == label.lower()
    page.emulate_media(color_scheme='dark')
    expect(page.locator('html')).to_have_attribute('data-mode', 'dark')
    button('Customize appearance').click()
    settings.click()
    page.get_by_label('Message direction').select_option('vertical')
    expect(page.locator('.welcome-slide-track')).to_have_attribute('data-direction', 'vertical')
    page.locator('input[type=range]').last.fill('2')
    button('Close panel').click()
    page.mouse.move(2, 2)
    expect(button('Show About Me')).to_have_attribute('aria-current', 'true', timeout=4000)
    button('Customize appearance').click()
    button('Accent #bd9aff').click()
    page.get_by_label('Enable animations').uncheck()
    button('Wallpaper and portrait').click()
    for name in ['Image', 'Portrait']:
        button(name).click()
        page.locator('input[type=file]').set_input_files(upload)
        expect(button('My upload')).to_be_enabled()
    button('Apply').click()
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
    button('Reset media').click()
    button('Apply').click()
    expect(page.locator('.welcome-portrait img[src^="blob:"]')).to_have_count(0)
    print('Carousel, themes, uploads, reload and resets passed')


def video_wallpapers():
    visit('')
    player = page.locator('.welcome-wallpaper video')
    settings = button('Customize appearance')
    settings.click()
    page.get_by_label('Wallpaper type').select_option('video')
    file_input = page.locator('input[type=file]')
    file_input.set_input_files(dict(name='invalid.webm', mimeType='video/webm', buffer=b'invalid'))
    expect(page.get_by_role('alert')).to_contain_text('could not open')
    expect(player).to_have_count(0)
    with TemporaryDirectory() as folder:
        for ext in ['mp4', 'webm']:
            clip = Path(folder) / ('sample.' + ext)
            run(['ffmpeg', '-loglevel', 'error', '-f', 'lavfi', '-i', 'color=c=blue:s=160x90:d=1', '-an', str(clip)], check=True)
            file_input.set_input_files(clip)
            expect(player).to_be_visible()
            assert player.evaluate('e => e.muted && e.loop && !e.controls && !e.paused && e.playsInline')
            assert page.evaluate("JSON.parse(localStorage.hub_welcome_preferences_v1).wallpaperType") == 'image'
            if ext == 'mp4':
                button('Close panel').click()
                expect(player).to_have_count(0)
                settings.click()
                button('Wallpaper and portrait').click()
                button('Video').click()
        button('Apply').click()
        expect(page.locator('#welcome-control-panel')).to_have_count(0)
    page.reload()
    expect(player).to_be_visible()
    page.emulate_media(reduced_motion='reduce')
    expect(player).to_have_count(0)
    expect(page.locator('.welcome-wallpaper img')).to_be_visible()
    assert not page.locator('.welcome-lines').evaluate('el => el.getAnimations().length')
    page.emulate_media(reduced_motion='no-preference')
    expect(player).to_be_visible()
    settings.click()
    page.get_by_label('Wallpaper type').select_option('image')
    expect(player).to_have_count(0)
    page.get_by_label('Wallpaper type').select_option('video')
    expect(player).to_be_visible()
    button('Reset appearance').click()
    expect(player).to_have_count(0)
    print('Video validation, preview, cancel, playback, persistence, reduced motion and reset passed')


def catalogs():
    visit('projects')
    expect(button('Carousel')).to_have_attribute('aria-pressed', 'true')
    page.mouse.move(1, 1)
    page.wait_for_function("document.querySelector('.dash-carousel-track').scrollLeft > 30", timeout=7500)
    page.wait_for_function("document.querySelector('.dash-carousel-track').scrollLeft < 2", timeout=7500)
    button('Grid').click()
    expect(page.locator('.dash-projects')).to_have_attribute('data-view', 'Grid')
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
    expect(button('Wallpaper')).to_have_count(0)
    expect(button('Artwork')).to_have_count(0)
    links = page.locator('.cx-side div:first-child a').evaluate_all('links => links.map(a => a.href)')
    assert len(set(links)) == len(links) >= 7
    select = page.locator('.cx-select select')
    active = page.locator('.cx-card a[aria-hidden=false]')
    categories = select.locator('option').all_text_contents()
    assert set(categories) == {'Social', 'Developer', 'Learning', 'Gaming', 'Tools', 'Communities'}
    for name in categories:
        select.select_option(name)
        for icon in page.locator('.cx-bottom button').all():
            icon.click()
            expect(icon).to_have_attribute('aria-pressed', 'true')
            expect(active.locator('strong')).to_have_text(icon.get_attribute('title'))
            assert active.evaluate('a => a.href') in links
    select.select_option('Gaming')
    expect(page.locator('.cx-bottom button')).to_have_count(1)
    expect(active).to_contain_text('Free Fire')
    select.select_option('Social')
    page.locator('.cx-bottom button[title=Instagram]').click()
    expect(active).to_have_attribute('href', links[2])
    page.mouse.move(0,0)
    page.locator('.cx-bottom button[title=Instagram]').blur()
    expect(active).to_contain_text('Snapchat', timeout=6000)
    side = page.locator('.cx-side')
    side.hover()
    page.wait_for_timeout(150)
    before = side.evaluate('e=>e.scrollTop')
    page.wait_for_timeout(300)
    assert before == side.evaluate('e=>e.scrollTop')
    page.mouse.move(0,0)
    page.wait_for_timeout(300)
    assert before != side.evaluate('e=>e.scrollTop')
    assert page.locator('.cx-pane time').evaluate('''e=>e.innerText.startsWith(new Intl.DateTimeFormat('en-IN',
      {timeZone:'Asia/Kolkata',hourCycle:'h23',hour:'2-digit',minute:'2-digit'}).format(new Date(e.dateTime)))''')
    page.emulate_media(reduced_motion='reduce')
    expect(page.locator('.cx')).to_have_attribute('data-motion','false')
    button('Appearance settings').click()
    button('Artwork').click()
    artwork = page.locator('.cx-art img')
    original = artwork.get_attribute('src')
    page.get_by_label('artwork preset').select_option('coastal-portrait')
    assert artwork.get_attribute('src') != original
    button('Cancel').click()
    expect(artwork).to_have_attribute('src', original)
    for kind in ['Wallpaper','Artwork']:
        button('Appearance settings').click()
        button(kind).click()
        page.locator('dialog input[type=file]').set_input_files(upload)
        if kind=='Artwork':
            page.get_by_label('Scale').fill('110')
        button('Apply').click()
        expect(page.locator('dialog')).not_to_be_visible()
    page.reload()
    for selector in ['.cx-wall','.cx-art img']:
        page.wait_for_selector(selector+'[src^="blob:"]')
    assert '1.1' in page.locator('.cx-art img').get_attribute('style')
    for kind in ['Wallpaper','Artwork']:
        button('Appearance settings').click()
        button(kind).click()
        button('Reset').click()
        button('Apply').click()
        expect(page.locator('dialog')).not_to_be_visible()
    expect(page.locator('.cx img[src^="blob:"]')).to_have_count(0)
    page.emulate_media(reduced_motion='no-preference')
    print('Project layouts, filters, browser storage and connections passed')


def documents():
    visit('portfolio')
    expect(page.locator('#portfolio img')).to_have_count(1)
    expect(page.locator('.portfolio-skills li')).to_have_count(4)
    expect(page.locator('.dash-work-grid a')).to_have_count(4)
    with page.expect_download() as event:
        page.get_by_role('link', name='Résumé', exact=True).click()
    assert event.value.path().read_bytes() == (root / 'assets/resumes/resume.pdf').read_bytes()
    visit('credentials')
    button('Badges').click()
    button('Preview').click()
    expect(page.locator('dialog img')).to_be_visible()
    button('Close').click()
    with page.expect_download() as event:
        page.get_by_text('Download', exact=True).click()
    assert event.value.path().read_bytes() == (root / 'assets/certificates/py.png').read_bytes()
    page.get_by_role('tab', name='Resumes').click()
    expect(page.locator('.dash-credential')).to_have_count(4)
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
    body = response.text().replace('export const certificateRecords = owner.Certificates ?? badges;', """
    export const certificateRecords = Array.from({length: 7}, (_, i) => ({
      id: 'test-' + i, organization: 'Fixture', title: 'Fixture ' + i,
      category: i ? 'Design' : 'Code', issued: '2025-01-01',
      viewUrl: '/src/assets/illustrations/leaf.png', verificationUrl: 'https://example.org/'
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
    video_wallpapers()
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

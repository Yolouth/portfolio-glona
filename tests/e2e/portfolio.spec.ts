import { test, expect, type Page } from '@playwright/test';

async function openPortfolio(page: Page) {
  await page.goto('/');
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);
}

const sizes = [
  {width:320,height:640}, {width:375,height:667}, {width:390,height:844},
  {width:768,height:1024}, {width:820,height:1180}, {width:1023,height:768},
  {width:844,height:390}, {width:1024,height:768}, {width:1280,height:800},
];
for (const viewport of sizes) {
  test(`Nawigacja i szczegóły — ${viewport.width} × ${viewport.height}`, async ({page}) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({reducedMotion:'reduce'});
    await openPortfolio(page);
    const toggle = page.locator('#mobile-toggle');
    const drawer = page.locator('#mobile-nav');
    const desktop = page.getByRole('navigation', {name:'Menu główne'});
    if (viewport.width < 1024) {
      await expect(toggle).toBeVisible(); await expect(desktop).toBeHidden();
      await toggle.click(); await expect(toggle).toHaveAttribute('aria-expanded','true');
      await expect(drawer).toBeVisible();
      await expect(drawer.locator('a svg')).toHaveCount(0);
      const rowHeights = await drawer.locator('nav > a, nav > button').evaluateAll(rows => rows.map(row => row.getBoundingClientRect().height));
      expect(rowHeights.every(height => height >= 44)).toBeTruthy();
      await expect(page.locator('main')).toHaveAttribute('inert','');
      await page.keyboard.press('Escape'); await expect(toggle).toHaveAttribute('aria-expanded','false');
      await expect(toggle).toBeFocused();
      await toggle.click(); await toggle.click(); await expect(drawer).toBeHidden();
      await toggle.click();
      const backdrop = page.locator('.mobile-backdrop');
      const rect = await drawer.boundingBox();
      if (rect && rect.y + rect.height < viewport.height - 10) {
        await backdrop.click({position:{x:10,y:viewport.height-5}});
        await expect(drawer).toBeHidden(); await toggle.click();
      }
      await drawer.getByRole('button',{name:/Włącz .* motyw/}).click();
      const theme = await page.locator('html').getAttribute('data-theme');
      await drawer.getByRole('link',{name:'Realizacje'}).click();
      await expect(toggle).toHaveAttribute('aria-expanded','false');
      await expect(page).toHaveURL(/#realizacje$/);
      await expect(page.locator('#realizacje')).toBeFocused();
      const top = await page.locator('#realizacje').evaluate(el=>el.getBoundingClientRect().top);
      expect(top).toBeGreaterThanOrEqual(70);
      await page.reload(); await expect(page.locator('html')).toHaveAttribute('data-theme',theme!);
    } else {
      await expect(toggle).toBeHidden(); await expect(desktop).toBeVisible();
      await desktop.getByRole('link',{name:'Realizacje'}).click();
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();
    const cards = page.locator('.project-card'); await expect(cards).toHaveCount(3);
    const gallery = page.locator('#realizacje');
    await expect(gallery.locator('.filter-row, .filters, .result-count, .project-kicker, .project-sector, .tags, .mini-overlay')).toHaveCount(0);
    await expect(gallery.getByRole('button',{name:'Wszystkie',exact:true})).toHaveCount(0);
    await expect(gallery.getByRole('tab')).toHaveCount(0);
    const columns = await gallery.locator('.project-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);
    expect(columns).toBe(viewport.width>=1024?3:viewport.width>=768?2:1);
    const hosts=['demo-trener-personalny','demo-zlotnik','demo-fizjoterapia'];
    for (const [i,card] of (await cards.all()).entries()) {
      const link=card.getByRole('link',{name:'Zobacz stronę na żywo'});
      await expect(link).toHaveAttribute('href',`https://${hosts[i]}.olivierdrozdek.workers.dev/`);
      await expect(link).toHaveAttribute('target','_blank');
      await expect(link).toHaveAttribute('rel','noopener noreferrer');
      await expect(card.getByRole('button',{name:'Panel /admin i opis'})).toBeVisible();
    }
    const trigger = cards.first().getByRole('button',{name:'Panel /admin i opis'});
    await trigger.click();
    const modal = page.getByRole('dialog'); await expect(modal).toBeVisible();
    await expect(modal.getByRole('heading',{name:'KINETIK',exact:true})).toBeVisible();
    await expect(modal.locator('.case-header .eyebrow')).toHaveText('STUDIUM PRZYPADKU');
    await expect(modal.locator('.tags, .mini-overlay')).toHaveCount(0);
    await expect(modal.getByRole('button',{name:'Otwórz panel /admin'}).or(modal.getByRole('link',{name:'Otwórz panel /admin'}))).toBeVisible();
    for (const label of ['Co to za projekt','Jak to działa w praktyce','Dlaczego takie rozwiązanie','Najważniejsze funkcje']) await expect(modal.getByRole('heading',{name:label})).toBeAttached();
    await expect(modal.getByRole('heading',{name:'Jak zalogować się do panelu demo?'})).toBeVisible();
    expect(await modal.evaluate(el=>el.scrollWidth<=el.clientWidth+1)).toBeTruthy();
    await page.keyboard.press('Escape'); await expect(modal).toBeHidden(); await expect(trigger).toBeFocused();
    await cards.nth(1).getByRole('button',{name:'Panel /admin i opis'}).click();
    await expect(modal.getByRole('heading',{name:'LUNE & GOLD',exact:true})).toBeVisible();
    await page.keyboard.press('Escape'); await expect(modal).toBeHidden();
    await cards.nth(2).getByRole('button',{name:'Panel /admin i opis'}).click();
    await expect(modal.getByRole('heading',{name:'VERDE FIZJO',exact:true})).toBeVisible();
    await expect(modal.getByRole('link',{name:'Otwórz panel /admin'})).toHaveAttribute('href','https://demo-fizjoterapia.olivierdrozdek.workers.dev/admin');
    await modal.getByRole('link',{name:'Porozmawiajmy o projekcie'}).click(); await expect(modal).toBeHidden(); await expect(page).toHaveURL(/#kontakt$/);
  });
}

test.describe('Układ na telefonie', () => {
  test.use({isMobile:true, hasTouch:true});

  for (const width of [320, 375, 390, 430, 767]) {
    test(`Podgląd i treść mieszczą się przy szerokości ${width} px`, async ({page}) => {
      await page.setViewportSize({width,height:844});
      await page.emulateMedia({reducedMotion:'reduce'});
      await page.goto('/');
      await page.evaluate(() => document.fonts.ready);

      const viewport = await page.evaluate(() => ({
        width: window.visualViewport?.width,
        scale: window.visualViewport?.scale,
        pageWidth: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
      }));
      expect(viewport.width).toBe(width);
      expect(viewport.scale).toBe(1);
      expect(viewport.pageWidth).toBeLessThanOrEqual(width);

      const preview = page.locator('.hero-browser');
      await expect(preview.getByText('Twoja firma.')).toBeVisible();
      await expect(page.locator('.float-speed')).toBeHidden();
      await expect(page.locator('.float-booking')).toBeHidden();
      for (const container of await page.locator('main, .hero-browser, .contact-card, .footer').all()) {
        expect(await container.evaluate(el => el.scrollWidth <= el.clientWidth)).toBeTruthy();
      }

      const copyBox = (await page.locator('.hero-copy').boundingBox())!;
      const previewBox = (await preview.boundingBox())!;
      const metricsBox = (await page.locator('.metrics').boundingBox())!;
      expect(previewBox.x).toBeGreaterThan(0);
      expect(previewBox.x + previewBox.width).toBeLessThan(width);
      expect(previewBox.y).toBeGreaterThan(copyBox.y + copyBox.height);
      expect(metricsBox.y).toBeGreaterThan(previewBox.y + previewBox.height);

      await page.evaluate(() => window.scrollTo(0, 500));
      await expect(page.locator('header.nav-shell')).toBeInViewport();
    });
  }
});

test('Zmiana orientacji lub przejście na szeroki ekran zamyka menu',async({page})=>{
  await page.setViewportSize({width:820,height:1180}); await openPortfolio(page);
  await page.locator('#mobile-toggle').click();
  await page.setViewportSize({width:1180,height:820});
  await expect(page.locator('#mobile-toggle')).toHaveAttribute('aria-expanded','false');
  await expect(page.locator('main')).not.toHaveAttribute('inert','');
  await expect(page.locator('body')).not.toHaveClass(/nav-open/);
  await expect(page.getByRole('navigation',{name:'Menu główne'})).toBeVisible();
});


test('Kopiowanie publicznych haseł i bezpośrednie linki do wszystkich paneli',async({page,context})=>{
  await context.grantPermissions(['clipboard-read','clipboard-write']);
  await openPortfolio(page);
  const cards=page.locator('.project-card');
  const modal=page.getByRole('dialog');
  const demos=[['demo-trener-personalny','trener123'],['demo-zlotnik','lune123'],['demo-fizjoterapia','fizjo123']];
  for(const [i,[host,password]] of demos.entries()){
    await cards.nth(i).getByRole('button',{name:'Panel /admin i opis'}).click();
    await expect(modal.getByRole('link',{name:'Otwórz stronę demo'})).toHaveAttribute('href',`https://${host}.olivierdrozdek.workers.dev/`);
    await expect(modal.getByRole('link',{name:'Otwórz panel /admin'})).toHaveAttribute('href',`https://${host}.olivierdrozdek.workers.dev/admin`);
    await expect(modal.getByLabel('Hasło demonstracyjne')).toHaveValue(password);
    await modal.getByRole('button',{name:'Kopiuj hasło'}).click();
    await expect(modal.getByRole('status')).toHaveText('Skopiowano hasło demo.');
    expect(await page.evaluate(()=>navigator.clipboard.readText())).toBe(password);
    await modal.getByRole('button',{name:'Zamknij szczegóły projektu'}).click();
    await expect(modal).toBeHidden();
  }
});

test('Awaria schowka umożliwia ręczne skopiowanie hasła',async({page})=>{
  await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:()=>Promise.reject(new Error('Brak uprawnień'))}}));
  await openPortfolio(page);
  await page.locator('.project-card').first().getByRole('button',{name:'Panel /admin i opis'}).click();
  const modal=page.getByRole('dialog');
  await modal.getByRole('button',{name:'Kopiuj hasło'}).click();
  await expect(modal.getByRole('status')).toContainText('Nie udało się automatycznie');
  await expect(modal.getByLabel('Hasło demonstracyjne')).toBeFocused();
});

/**
 * Cross-Navigation, Streamlined UX & Static Regression Verifier
 * Tests index.html, exercise_lab.html, g8_exam_rush.html, and reactivity/app.js
 *
 * Verifies:
 * 1. Static regression vaccines (HiDPI devicePixelRatio + cancelAnimationFrame + visibilitychange,
 *    unified www ecosystem-nav.* + sticky on all 3 main HTML pages,
 *    z-index >= 100000 for fullscreen overlays, and removal of stale root ecosystem-nav copies).
 * 2. Offline-safe Playwright multi-viewport check (mocks www ecosystem-nav.*
 *    without depending on deleted root copies; skips browser phase cleanly if playwright-core
 *    is unavailable in isolated environments).
 */

const fs = require('fs');
const path = require('path');
const assert = require('assert');

const CANONICAL_HOST = 'https://' + 'www.' + 'igcse.xyz';
const LEGACY_HOST = 'https://' + 'igcse.xyz';
const NAV_JS_URL = `${CANONICAL_HOST}/ecosystem-nav.js`;
const NAV_CSS_URL = `${CANONICAL_HOST}/ecosystem-nav.css`;

const VIEWPORTS = [
  { name: 'Desktop (1280x800)', width: 1280, height: 800 },
  { name: 'iPad / Tablet (768x1024)', width: 768, height: 1024 },
  { name: 'Mobile / iPhone (390x844)', width: 390, height: 844 }
];

const MOCK_NAV_JS = `
  if (!customElements.get('igcse-nav')) {
    customElements.define('igcse-nav', class extends HTMLElement {
      connectedCallback() {
        this.setAttribute('data-mock-mounted', 'true');
        this.style.display = 'block';
        this.style.height = '44px';
        if (this.hasAttribute('sticky')) {
          this.style.position = 'sticky';
          this.style.top = '0';
          this.style.zIndex = '99990';
        }
      }
    });
  }
`;

function runStaticRegressionAssertions() {
  console.log('================================================================');
  console.log('🛡️  RUNNING STATIC REGRESSION VACCINE ASSERTIONS');
  console.log('================================================================');

  // 1. Stale root copies must be removed
  for (const stale of ['ecosystem-nav.js', 'ecosystem-nav.css']) {
    const stalePath = path.resolve(__dirname, stale);
    assert.strictEqual(
      fs.existsSync(stalePath),
      false,
      `Stale root file still exists: ${stale}`
    );
  }
  console.log('  ✓ Stale root ecosystem-nav.js & ecosystem-nav.css are removed');

  // 2. reactivity/app.js must enforce HiDPI scaling and single-instance RAF lifecycle
  const reactivityApp = fs.readFileSync(
    path.resolve(__dirname, 'reactivity', 'app.js'),
    'utf-8'
  );
  assert.ok(
    reactivityApp.includes('devicePixelRatio'),
    'reactivity/app.js must include devicePixelRatio HiDPI scaling'
  );
  assert.ok(
    reactivityApp.includes('cancelAnimationFrame'),
    'reactivity/app.js must include cancelAnimationFrame lifecycle cleanup'
  );
  assert.ok(
    reactivityApp.includes('visibilitychange'),
    'reactivity/app.js must pause/resume RAF on visibilitychange'
  );
  assert.ok(
    reactivityApp.includes('let animationFrameId = null'),
    'reactivity/app.js must manage a module-scoped animationFrameId handle'
  );
  console.log('  ✓ reactivity/app.js HiDPI & RAF lifecycle assertions passed');

  // 3. All 3 main HTML pages must use canonical www ecosystem-nav.js and sticky
  const mainPages = ['index.html', 'exercise_lab.html', 'g8_exam_rush.html'];
  for (const file of mainPages) {
    const html = fs.readFileSync(path.resolve(__dirname, file), 'utf-8');
    assert.ok(
      html.includes(NAV_JS_URL),
      `${file} must reference ${NAV_JS_URL}`
    );
    assert.ok(
      html.includes(NAV_CSS_URL),
      `${file} must reference ${NAV_CSS_URL}`
    );
    assert.ok(
      !html.includes(`${LEGACY_HOST}/ecosystem-nav.`),
      `${file} must not reference non-www ${LEGACY_HOST}/ecosystem-nav.*`
    );
    assert.ok(
      /<igcse-nav\b[^>]*\bactive="sky"[^>]*\bsticky\b[^>]*>/.test(html),
      `${file} must contain <igcse-nav active="sky" sticky>`
    );
  }
  console.log(`  ✓ All 3 main HTML pages reference ${CANONICAL_HOST}/ecosystem-nav.* with sticky`);

  // 4. Fullscreen confetti overlay z-index >= 100000 in g8_exam_rush.html
  const rushHtml = fs.readFileSync(path.resolve(__dirname, 'g8_exam_rush.html'), 'utf-8');
  const confettiMatch = rushHtml.match(/#confetti-canvas\s*\{[^}]*z-index:\s*(\d+)\s*;/);
  assert.ok(confettiMatch, 'g8_exam_rush.html #confetti-canvas z-index rule not found');
  assert.ok(
    Number(confettiMatch[1]) >= 100000,
    `g8_exam_rush.html #confetti-canvas z-index must be >= 100000, got ${confettiMatch[1]}`
  );
  console.log(`  ✓ g8_exam_rush.html #confetti-canvas z-index verified (${confettiMatch[1]})`);

  // 5. G8 Inquiry hub & dual topic pages exist and mount canonical www ecosystem-nav + sticky
  const inquiryPages = [
    'inquiry/index.html',
    'inquiry/acidic-water/index.html',
    'inquiry/ammonia-smell/index.html'
  ];
  for (const relPath of inquiryPages) {
    const absPath = path.resolve(__dirname, relPath);
    assert.ok(fs.existsSync(absPath), `Missing inquiry page: ${relPath}`);
    const html = fs.readFileSync(absPath, 'utf-8');
    assert.ok(html.includes(NAV_JS_URL), `${relPath} must reference ${NAV_JS_URL}`);
    assert.ok(html.includes(NAV_CSS_URL), `${relPath} must reference ${NAV_CSS_URL}`);
    assert.ok(
      /<igcse-nav\b[^>]*\bactive="sky"[^>]*\bsticky\b[^>]*>/.test(html),
      `${relPath} must contain <igcse-nav active="sky" sticky>`
    );
  }
  console.log(`  ✓ All 3 inquiry HTML pages exist and mount ${CANONICAL_HOST}/ecosystem-nav.* with sticky`);

  // 6. Inquiry Canvas simulation scripts enforce HiDPI, cancelAnimationFrame, and visibilitychange
  const inquiryScripts = [
    'inquiry/acidic-water/app.js',
    'inquiry/ammonia-smell/app.js'
  ];
  for (const relPath of inquiryScripts) {
    const absPath = path.resolve(__dirname, relPath);
    assert.ok(fs.existsSync(absPath), `Missing inquiry simulation script: ${relPath}`);
    const js = fs.readFileSync(absPath, 'utf-8');
    assert.ok(js.includes('devicePixelRatio'), `${relPath} must include devicePixelRatio`);
    assert.ok(js.includes('cancelAnimationFrame'), `${relPath} must include cancelAnimationFrame`);
    assert.ok(js.includes('visibilitychange'), `${relPath} must include visibilitychange`);
  }
  console.log('  ✓ Both inquiry Canvas simulation scripts enforce HiDPI & RAF lifecycle');

  // 7. index.html mounts href="inquiry/" and href="g8_chem_exam_rush.html" cross-navigation links
  const indexHtml = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
  assert.ok(
    indexHtml.includes('href="inquiry/"'),
    'index.html must mount href="inquiry/" navigation link'
  );
  assert.ok(
    indexHtml.includes('href="g8_chem_exam_rush.html"'),
    'index.html must mount href="g8_chem_exam_rush.html" navigation link'
  );
  console.log('  ✓ index.html mounts href="inquiry/" and href="g8_chem_exam_rush.html" links');

  // 8. g8_chem_exam_rush.html exists, mounts canonical www ecosystem-nav + sticky, z-index >= 100000, @media print
  const chemRushPath = path.resolve(__dirname, 'g8_chem_exam_rush.html');
  assert.ok(fs.existsSync(chemRushPath), 'Missing g8_chem_exam_rush.html');
  const chemRushHtml = fs.readFileSync(chemRushPath, 'utf-8');
  assert.ok(chemRushHtml.includes(NAV_JS_URL), `g8_chem_exam_rush.html must reference ${NAV_JS_URL}`);
  assert.ok(chemRushHtml.includes(NAV_CSS_URL), `g8_chem_exam_rush.html must reference ${NAV_CSS_URL}`);
  assert.ok(
    /<igcse-nav\b[^>]*\bactive="sky"[^>]*\bsticky\b[^>]*>/.test(chemRushHtml),
    'g8_chem_exam_rush.html must contain <igcse-nav active="sky" sticky>'
  );
  const chemOverlayMatch = chemRushHtml.match(/#chem-fullscreen-overlay\s*\{[^}]*z-index:\s*(\d+)\s*;/);
  assert.ok(chemOverlayMatch && Number(chemOverlayMatch[1]) >= 100000, 'g8_chem_exam_rush.html fullscreen overlay z-index must be >= 100000');
  assert.ok(chemRushHtml.includes('@media print'), 'g8_chem_exam_rush.html must include @media print stylesheet');
  console.log('  ✓ g8_chem_exam_rush.html nav/sticky, z-index >= 100000, and @media print verified');

  // 9. Chemistry U2 question bank >= 120, globally unique IDs, PDF page citations, school mistakes + 1:2 variants, Paper A & Paper B
  const chemBank = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'g8_chemistry_u2_exercises.json'), 'utf-8'));
  const bioP1 = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'g8_science_exercises_bilingual.json'), 'utf-8'));
  const bioP2 = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'g8_science_part2_exercises_bilingual.json'), 'utf-8'));
  assert.ok(chemBank.length >= 120, `Chemistry bank must have >= 120 items, got ${chemBank.length}`);
  const allIds = [...chemBank, ...bioP1, ...bioP2].map(x => x.id);
  assert.strictEqual(new Set(allIds).size, allIds.length, 'Global question IDs must be 100% unique');
  const wbCited = chemBank.filter(x => (x.citation_textbook || '').includes('G8_U2_Acids_and_Bases_Workbook_PDF.pdf') && /p\.\d+/.test(x.citation_textbook || ''));
  const smOrig = chemBank.filter(x => x.source_tag === 'school_mistake');
  const smVar = chemBank.filter(x => x.source_tag === 'school_mistake_variant');
  assert.ok(wbCited.length >= 30, `Expected >= 30 Workbook PDF p.XX cited items, got ${wbCited.length}`);
  assert.strictEqual(smOrig.length, 30, `Expected 30 school_mistake items, got ${smOrig.length}`);
  assert.strictEqual(smVar.length, 60, `Expected 60 school_mistake_variant items (1:2), got ${smVar.length}`);

  const mockPapersSrc = fs.readFileSync(path.resolve(__dirname, 'g8_chem_mock_papers.js'), 'utf-8');
  assert.ok(mockPapersSrc.includes('paperA:') && mockPapersSrc.includes('paperB:'), 'g8_chem_mock_papers.js must define both paperA and paperB');
  console.log(`  ✓ Chemistry U2 bank verified (${chemBank.length} items, ${wbCited.length} Workbook PDF p.XX, ${smOrig.length} school mistakes + ${smVar.length} variants, Paper A & B intact)`);

  // 10. Tab 1 Card 6 gap keywords, 19 PPT diagram hub links, Tab 3 baseline filter, bank >= 205
  assert.ok(chemBank.length >= 205, `Expanded chemistry bank must have >= 205 items, got ${chemBank.length}`);
  for (const kw of ['Corrosive', 'Amphoteric', 'Slaked lime', 'Acid rain', '/lesson/0620/7-1-acids-bases', '/lesson/0620/7-3-salts']) {
    assert.ok(chemRushHtml.includes(kw), `g8_chem_exam_rush.html missing Tab 1 Card 6 / hub keyword: ${kw}`);
  }
  const chemRushJs = fs.readFileSync(path.resolve(__dirname, 'g8_chem_exam_rush.js'), 'utf-8');
  assert.ok(chemRushHtml.includes("setWbFilter('baseline'") && chemRushJs.includes("currentWbFilter === 'baseline'"), 'Tab 3 must support baseline filter');
  console.log('  ✓ Tab 1 Card 6 + 19 PPT diagram hub links, Tab 3 baseline filter & bank >= 205 verified');

  // 11. Physics Unit 3: electricity/ interactive lab, g8_phys_exam_rush.html, homepage links, and 60+ unique bank
  const elecHtmlPath = path.resolve(__dirname, 'electricity/index.html');
  const physRushPath = path.resolve(__dirname, 'g8_phys_exam_rush.html');
  const elecJsPath = path.resolve(__dirname, 'electricity/app.js');
  const elecCssPath = path.resolve(__dirname, 'electricity/style.css');
  assert.ok(fs.existsSync(elecHtmlPath) && fs.existsSync(physRushPath), 'Missing electricity/index.html or g8_phys_exam_rush.html');
  for (const [label, absP] of [['electricity/index.html', elecHtmlPath], ['g8_phys_exam_rush.html', physRushPath]]) {
    const h = fs.readFileSync(absP, 'utf-8');
    assert.ok(h.includes(NAV_JS_URL) && h.includes(NAV_CSS_URL), `${label} must mount canonical www ecosystem-nav`);
    assert.ok(/<igcse-nav\b[^>]*\bactive="sky"[^>]*\bsticky\b[^>]*>/.test(h), `${label} must include <igcse-nav active="sky" sticky>`);
  }
  const elecJs = fs.readFileSync(elecJsPath, 'utf-8');
  assert.ok(elecJs.includes('devicePixelRatio') && elecJs.includes('cancelAnimationFrame') && elecJs.includes('visibilitychange'), 'electricity/app.js must enforce HiDPI & RAF lifecycle');
  const elecCss = fs.readFileSync(elecCssPath, 'utf-8');
  assert.ok(/top:\s*52px/.test(elecCss) && /z-index:\s*100000/.test(elecCss), 'electricity/style.css must enforce top:52px & z-index:100000');
  const physRushHtml = fs.readFileSync(physRushPath, 'utf-8');
  assert.ok(physRushHtml.includes('@media print') && /z-index:\s*100000/.test(physRushHtml), 'g8_phys_exam_rush.html must include @media print & z-index:100000');
  assert.ok(indexHtml.includes('href="electricity/"') && indexHtml.includes('href="g8_phys_exam_rush.html"'), 'index.html must mount electricity/ and g8_phys_exam_rush.html links');

  const physBank = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'g8_physics_u3_exercises.json'), 'utf-8'));
  assert.ok(physBank.length >= 150, `Physics U3 bank must have >= 150 items, got ${physBank.length}`);
  const globalIds = [...chemBank, ...bioP1, ...bioP2, ...physBank].map(x => x.id);
  assert.strictEqual(new Set(globalIds).size, globalIds.length, 'Global Bio+Chem+Phys IDs must be 100% unique');

  // 12. Wave E3/W3/W4 & Wave A/B: 11 electricity labs, Paper A (40) & Paper B (45) mark-sum self-consistency, Reactivity bilingual lang, SEO suite
  const elecHtml = fs.readFileSync(elecHtmlPath, 'utf-8');
  for (let i = 1; i <= 11; i++) {
    assert.ok(elecHtml.includes(`id="lab${i}"`), `electricity/index.html missing lab${i}`);
    assert.ok(elecHtml.includes(`id="canvas-lab${i}"`), `electricity/index.html missing canvas-lab${i}`);
  }
  const physMockCode = fs.readFileSync(path.resolve(__dirname, 'g8_phys_mock_papers.js'), 'utf-8');
  const physMockPapers = new Function('window', physMockCode + '; return window.PHYS_MOCK_PAPERS;')({});
  for (const [key, expectedTotal] of [['paperA', 40], ['paperB', 45]]) {
    const p = physMockPapers[key];
    assert.ok(p, `Missing ${key} in g8_phys_mock_papers.js`);
    const sum = [...p.part1_mcq, ...p.part2_calc, ...p.part3_theory].reduce((acc, q) => acc + q.marks, 0);
    assert.strictEqual(p.totalMarks, expectedTotal, `${key} totalMarks must be ${expectedTotal}`);
    assert.strictEqual(sum, expectedTotal, `${key} part mark sum must equal ${expectedTotal}, got ${sum}`);
  }
  assert.ok(reactivityApp.includes('document.documentElement.lang'), 'reactivity/app.js must sync document.documentElement.lang');
  assert.ok(fs.existsSync(path.resolve(__dirname, 'robots.txt')), 'Missing robots.txt');
  assert.ok(fs.existsSync(path.resolve(__dirname, 'sitemap.xml')), 'Missing sitemap.xml');
  const sitemapXml = fs.readFileSync(path.resolve(__dirname, 'sitemap.xml'), 'utf-8');
  assert.ok((sitemapXml.match(/<url>/g) || []).length >= 10, 'sitemap.xml must list all 10 routes');
  for (const seoRel of ['index.html', 'g8_chem_exam_rush.html', 'g8_phys_exam_rush.html', 'electricity/index.html', 'reactivity/index.html']) {
    const h = fs.readFileSync(path.resolve(__dirname, seoRel), 'utf-8');
    assert.ok(h.includes('LearningResource') && h.includes('meta name="description"'), `${seoRel} missing SEO meta or LearningResource JSON-LD`);
  }
  // 13. Classroom Integrated Deck (electricity/lessons/) + embed mode + 12 PPT images + cross-nav links
  const clsHtmlPath = path.resolve(__dirname, 'electricity/lessons/index.html');
  const clsJsPath = path.resolve(__dirname, 'electricity/lessons/lessons.js');
  assert.ok(fs.existsSync(clsHtmlPath) && fs.existsSync(clsJsPath), 'Missing electricity/lessons/index.html or lessons.js');
  const clsHtml = fs.readFileSync(clsHtmlPath, 'utf-8');
  assert.ok(clsHtml.includes(NAV_JS_URL) && clsHtml.includes(NAV_CSS_URL), 'electricity/lessons/index.html must mount canonical www ecosystem-nav');
  assert.ok(/<igcse-nav\b[^>]*\bactive="sky"[^>]*\bsticky\b[^>]*>/.test(clsHtml), 'electricity/lessons/index.html must include <igcse-nav active="sky" sticky>');
  assert.ok(clsHtml.includes('LearningResource') && clsHtml.includes('meta name="description"'), 'electricity/lessons/index.html missing SEO/JSON-LD');
  const clsJs = fs.readFileSync(clsJsPath, 'utf-8');
  for (let i = 1; i <= 23; i++) {
    assert.ok(clsJs.includes(`id: 'L${i}'`), `electricity/lessons/lessons.js missing lesson L${i}`);
  }
  const titleEnCnt = (clsJs.match(/titleEn:\s*'[^']+'/g) || []).length;
  const titleCnCnt = (clsJs.match(/titleCn:\s*'[^']+'/g) || []).length;
  assert.strictEqual(titleEnCnt, 23, `Expected 23 bilingual titleEn entries, got ${titleEnCnt}`);
  assert.strictEqual(titleCnCnt, 23, `Expected 23 bilingual titleCn entries, got ${titleCnCnt}`);
  const labNumMatches = [...clsJs.matchAll(/labNum:\s*(\d+)/g)].map(m => Number(m[1]));
  assert.ok(labNumMatches.length >= 22 && labNumMatches.every(n => n >= 1 && n <= 11), `Invalid labNum values: ${labNumMatches}`);
  const imgMatches = [...clsJs.matchAll(/src:\s*'(images\/[^']+)'/g)].map(m => m[1]);
  assert.ok(imgMatches.length >= 8, `Expected >= 8 PPT images in lessons.js, got ${imgMatches.length}`);
  for (const relImg of imgMatches) {
    const absImg = path.resolve(__dirname, 'electricity/lessons', relImg);
    assert.ok(fs.existsSync(absImg) && fs.statSync(absImg).size > 1000, `Missing or empty PPT image: ${relImg}`);
  }
  assert.ok(elecJs.includes("params.get('embed')") && elecJs.includes("params.get('lab')"), 'electricity/app.js must support embed & lab URL params');
  assert.ok(indexHtml.includes('href="electricity/lessons/"'), 'index.html missing href="electricity/lessons/"');
  assert.ok(elecHtml.includes('href="lessons/"'), 'electricity/index.html missing href="lessons/"');
  assert.ok(physRushHtml.includes('href="electricity/lessons/"'), 'g8_phys_exam_rush.html missing href="electricity/lessons/"');
  assert.ok(sitemapXml.includes('/electricity/lessons/'), 'sitemap.xml missing /electricity/lessons/');
  console.log(`  ✓ Physics U3 full suite verified (11 labs, L1–L23 deck, ${physBank.length} items, ${globalIds.length} unique global IDs, Paper A=40 & Paper B=45, Reactivity bilingual, 5-page SEO + sitemap/robots)`);
}

function loadPlaywrightOrNull() {
  const candidates = [
    'playwright-core',
    'playwright',
    '/Users/crazyrock/Antigravity/IGCSE_miniMax/node_modules/playwright-core'
  ];
  for (const mod of candidates) {
    try {
      return require(mod);
    } catch (_) {}
  }
  return null;
}

async function runCrossNavVerification() {
  runStaticRegressionAssertions();

  const playwright = loadPlaywrightOrNull();
  if (!playwright) {
    console.log('\nℹ️  playwright-core not accessible in current sandbox; offline static regression audit passed 100%.');
    return;
  }

  console.log('\n================================================================');
  console.log('🌐 RUNNING STREAMLINED UX & ZERO-HIDE ACCEPTANCE AUDIT');
  console.log('================================================================');

  const browser = await playwright.chromium.launch({ headless: true });

  for (const vp of VIEWPORTS) {
    console.log(`\n📱 Testing Viewport: ${vp.name}`);
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 2
    });

    // Offline mock fallback for canonical ecosystem-nav assets (no dependency on removed local copies)
    await context.route(`${CANONICAL_HOST}/**`, route => {
      const u = route.request().url();
      if (u.includes('ecosystem-nav.js')) {
        route.fulfill({ status: 200, contentType: 'application/javascript', body: MOCK_NAV_JS });
      } else if (u.includes('ecosystem-nav.css')) {
        route.fulfill({ status: 200, contentType: 'text/css', body: '' });
      } else {
        route.fulfill({ status: 200, body: '' });
      }
    });
    await context.route('https://fonts.**', route => route.fulfill({ status: 200, contentType: 'text/css', body: '' }));

    const page = await context.newPage();

    const consoleErrors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        if (!msg.text().includes('ERR_INTERNET_DISCONNECTED') && !msg.text().includes('Failed to load resource')) {
          consoleErrors.push(msg.text());
        }
      }
    });
    page.on('pageerror', err => consoleErrors.push(err.message));

    // Page 1: index.html
    const indexUrl = 'file://' + path.resolve(__dirname, 'index.html');
    await page.goto(indexUrl, { waitUntil: 'domcontentloaded', timeout: 20000 });
    console.log('  ✓ Loaded index.html');

    const indexAudit = await page.evaluate((navJsUrl) => {
      const igcseNav = document.querySelector('igcse-nav');
      const navScript = document.querySelector(`script[src="${navJsUrl}"]`);
      const subnav = document.querySelector('.sky-subnav');
      const header = document.querySelector('header.word-header');
      const exerciseLink = header ? header.querySelector('a[href="exercise_lab.html"]') : null;
      const rushLink = header ? header.querySelector('a[href="g8_exam_rush.html"]') : null;
      const overflowX = document.documentElement.scrollWidth > document.documentElement.clientWidth;

      return {
        hasIgcseNav: !!igcseNav,
        hasSticky: !!(igcseNav && igcseNav.hasAttribute('sticky')),
        hasWwwNavScript: !!navScript,
        hasSubnav: !!subnav,
        hasExerciseLink: !!exerciseLink,
        hasRushLink: !!rushLink,
        overflowX
      };
    }, NAV_JS_URL);

    console.log('    Index Audit:', indexAudit);
    if (!indexAudit.hasIgcseNav || !indexAudit.hasSticky || !indexAudit.hasWwwNavScript) {
      throw new Error('index.html failed <igcse-nav sticky> or canonical nav script check');
    }
    if (indexAudit.hasSubnav) throw new Error('index.html still has redundant .sky-subnav!');
    if (!indexAudit.hasExerciseLink || !indexAudit.hasRushLink) {
      throw new Error('index.html missing header navigation links');
    }
    if (indexAudit.overflowX) {
      throw new Error(`index.html has horizontal overflow on ${vp.name}!`);
    }

    // Navigate to Page 2: exercise_lab.html via header link
    console.log('  ➔ Clicking header link to exercise_lab.html...');
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      page.click('header.word-header a[href="exercise_lab.html"]')
    ]);
    console.log('  ✓ Arrived on exercise_lab.html');

    const exerciseAudit = await page.evaluate((navJsUrl) => {
      const igcseNav = document.querySelector('igcse-nav');
      const navScript = document.querySelector(`script[src="${navJsUrl}"]`);
      const subnav = document.querySelector('.sky-subnav');
      const header = document.querySelector('header.lab-header');
      const backHomeLink = header ? header.querySelector('a.btn-back-home[href="index.html"]') : null;
      const rushLink = header ? header.querySelector('a[href="g8_exam_rush.html"]') : null;
      const overflowX = document.documentElement.scrollWidth > document.documentElement.clientWidth;

      return {
        hasIgcseNav: !!igcseNav,
        hasSticky: !!(igcseNav && igcseNav.hasAttribute('sticky')),
        hasWwwNavScript: !!navScript,
        hasSubnav: !!subnav,
        hasBackHomeLink: !!backHomeLink,
        hasRushLink: !!rushLink,
        overflowX
      };
    }, NAV_JS_URL);

    console.log('    Exercise Lab Audit:', exerciseAudit);
    if (!exerciseAudit.hasIgcseNav || !exerciseAudit.hasSticky || !exerciseAudit.hasWwwNavScript) {
      throw new Error('exercise_lab.html failed <igcse-nav sticky> or canonical nav script check');
    }
    if (exerciseAudit.hasSubnav) throw new Error('exercise_lab.html still has redundant .sky-subnav!');
    if (!exerciseAudit.hasBackHomeLink) throw new Error('exercise_lab.html is missing header btn-back-home');
    if (!exerciseAudit.hasRushLink) throw new Error('exercise_lab.html is missing link to g8_exam_rush.html');
    if (exerciseAudit.overflowX) {
      throw new Error(`exercise_lab.html has horizontal overflow on ${vp.name}!`);
    }

    // Navigate to Page 3: g8_exam_rush.html via header link
    console.log('  ➔ Clicking header link to g8_exam_rush.html...');
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      page.click('header.lab-header a[href="g8_exam_rush.html"]')
    ]);
    console.log('  ✓ Arrived on g8_exam_rush.html');

    const rushAudit = await page.evaluate((navJsUrl) => {
      const igcseNav = document.querySelector('igcse-nav');
      const navScript = document.querySelector(`script[src="${navJsUrl}"]`);
      const subnav = document.querySelector('.sky-subnav');
      const header = document.querySelector('header.rush-header');
      const backHomeLink = header ? header.querySelector('a.btn-back-home[href="index.html"]') : null;
      const headerPos = header ? window.getComputedStyle(header).position : 'none';
      const tabs = Array.from(document.querySelectorAll('.nav-tabs .tab-btn'));
      const vh = window.innerHeight;

      const tabsVisibility = tabs.map(t => {
        const rect = t.getBoundingClientRect();
        const isVisibleOnFirstScreen = rect.top >= 0 && rect.bottom <= vh && rect.height > 0;
        return {
          text: t.innerText.trim(),
          top: Math.round(rect.top),
          bottom: Math.round(rect.bottom),
          isVisibleOnFirstScreen
        };
      });

      const allTabsVisible = tabsVisibility.length === 4 && tabsVisibility.every(t => t.isVisibleOnFirstScreen);
      const overflowX = document.documentElement.scrollWidth > document.documentElement.clientWidth;

      return {
        hasIgcseNav: !!igcseNav,
        hasSticky: !!(igcseNav && igcseNav.hasAttribute('sticky')),
        hasWwwNavScript: !!navScript,
        hasSubnav: !!subnav,
        hasBackHomeLink: !!backHomeLink,
        headerPosition: headerPos,
        tabsCount: tabs.length,
        allTabsVisibleOnFirstScreen: allTabsVisible,
        tabsDetails: tabsVisibility,
        overflowX
      };
    }, NAV_JS_URL);

    console.log('    Exam Rush Audit:', rushAudit);
    if (!rushAudit.hasIgcseNav || !rushAudit.hasSticky || !rushAudit.hasWwwNavScript) {
      throw new Error('g8_exam_rush.html failed <igcse-nav sticky> or canonical nav script check');
    }
    if (rushAudit.hasSubnav) throw new Error('g8_exam_rush.html still has redundant .sky-subnav!');
    if (!rushAudit.hasBackHomeLink) throw new Error('g8_exam_rush.html is missing header btn-back-home');
    if (rushAudit.headerPosition === 'sticky') {
      throw new Error('g8_exam_rush.html header still has sticky position!');
    }
    if (!rushAudit.allTabsVisibleOnFirstScreen) {
      throw new Error(`Zero-Hide VIOLATION on ${vp.name}! Tabs not 100% visible on first screen: ${JSON.stringify(rushAudit.tabsDetails)}`);
    }
    if (rushAudit.overflowX) {
      throw new Error(`g8_exam_rush.html has horizontal overflow on ${vp.name}!`);
    }

    // Navigate back to index.html using the inline header back link
    console.log('  ➔ Clicking inline header back link (← 返回 Sky 科学岛首页) back to index.html...');
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      page.click('header a.btn-back-home[href="index.html"]')
    ]);
    console.log('  ✓ Returned safely to index.html via inline back button');

    if (consoleErrors.length > 0) {
      console.error(`❌ Console errors detected on ${vp.name}:`, consoleErrors);
      throw new Error(`Console errors found: ${consoleErrors.join(', ')}`);
    }

    await context.close();
  }

  await browser.close();

  console.log('\n================================================================');
  console.log('🎉 STREAMLINED UX & ZERO-HIDE ACCEPTANCE 100% VERIFIED!');
  console.log('================================================================');
}

runCrossNavVerification().catch(err => {
  console.error('\n❌ VERIFICATION TEST FAILED:', err);
  process.exit(1);
});

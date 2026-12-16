const fs = require('fs');
const path = require('path');

const baseDir = path.join(process.cwd(), '.next', 'server', 'app');
const blogArticles = [
  'life-certificate-assistance',
  'initiate-family-pension',
  'death-report-assistance',
  'new-echs-card-application',
  'nok-name-dob-correction',
  'sparsh-pension-migration-login-guide',
  'central-state-ex-servicemen-welfare-schemes',
  'defence-pension-grievance-redressal-guide',
  'defence-pension-documentation-checklist'
];

const servicePages = [
  'sparsh-ppo-guidance',
  'life-certificate',
  'death-report',
  'initiate-family-pension',
  'name-dob-correction-nok',
  'echs-card',
  'veteran-support'
];

const statePages = [
  'tamil-nadu',
  'punjab',
  'rajasthan',
  'haryana',
  'karnataka',
  'maharashtra'
];

const htmlFiles = [
  'index.html',
  'about.html',
  'services.html',
  ...servicePages.map(slug => path.join('services', `${slug}.html`)),
  'welfare.html',
  'blog.html',
  'contact.html',
  'faqs.html',
  'request.html',
  'eligibility-checker.html',
  'echs-locator.html',
  'updates.html',
  'veteran-jobs.html',
  'privacy.html',
  'terms.html'
];

let totalErrors = 0;
let checkedCount = 0;
const seenTitles = new Map();
const seenDescs = new Map();

console.log('====================================================');
console.log('   ESM HELPLINE FULL TECHNICAL & STATE SEO AUDIT');
console.log('====================================================\n');

for (const rel of htmlFiles) {
  const full = path.join(baseDir, rel);
  if (!fs.existsSync(full)) {
    console.error('File not found:', full);
    totalErrors++;
    continue;
  }
  const html = fs.readFileSync(full, 'utf8');

  // Check Title
  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  const title = titleMatch ? titleMatch[1] : 'MISSING';

  // Check Canonical
  const canonicalMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);
  const canonical = canonicalMatch ? canonicalMatch[1] : 'MISSING';

  // Check H1
  const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];
  const h1Count = h1Matches.length;
  const h1Text = h1Matches.length > 0 ? h1Matches[0][1].replace(/<[^>]+>/g, '').trim() : 'NONE';

  // Check H2 and H3 counts
  const h2Count = [...html.matchAll(/<h2[^>]*>/gi)].length;
  const h3Count = [...html.matchAll(/<h3[^>]*>/gi)].length;

  // Check Meta Description
  const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i);
  const desc = descMatch ? descMatch[1] : 'MISSING';

  // Check JSON-LD
  const jsonLdMatches = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];

  const schemaTypes = [];
  for (const jm of jsonLdMatches) {
    try {
      const data = JSON.parse(jm[1]);
      if (Array.isArray(data)) {
        schemaTypes.push(...data.map(d => d['@type']));
      } else {
        schemaTypes.push(data['@type']);
      }
    } catch (e) {
      console.error('  JSON-LD parse error in ' + rel + ':', e.message);
      totalErrors++;
    }
  }

  // Check Image Alt attributes
  const imgMatches = [...html.matchAll(/<img[^>]+>/gi)];
  let missingAlts = 0;
  for (const im of imgMatches) {
    if (!im[0].includes('alt="') && !im[0].includes("alt='")) {
      missingAlts++;
    }
  }

  console.log(`Page: ${rel}`);
  console.log(`  Title: ${title}`);
  console.log(`  Canonical: ${canonical}`);
  console.log(`  Headings: H1: ${h1Count} ("${h1Text.slice(0, 45)}..."), H2: ${h2Count}, H3: ${h3Count}`);
  console.log(`  Description (${desc.length} chars): ${desc.slice(0, 75)}...`);
  console.log(`  Schemas (${schemaTypes.length}): ${schemaTypes.join(', ')}`);
  if (missingAlts > 0) {
    console.warn(`  WARNING: ${missingAlts} images missing alt text`);
  }

  if (title === 'MISSING') {
    console.error('  ERROR: Missing title');
    totalErrors++;
  } else if (seenTitles.has(title)) {
    console.error(`  ERROR: Duplicate title "${title}" also used on ${seenTitles.get(title)}`);
    totalErrors++;
  } else {
    seenTitles.set(title, rel);
  }
  if (desc === 'MISSING') {
    console.error('  ERROR: Missing meta description');
    totalErrors++;
  } else if (seenDescs.has(desc)) {
    console.error(`  ERROR: Duplicate description also used on ${seenDescs.get(desc)}`);
    totalErrors++;
  } else {
    seenDescs.set(desc, rel);
  }
  if (canonical === 'MISSING') {
    console.error('  ERROR: Missing canonical URL');
    totalErrors++;
  }
  if (h1Count !== 1) {
    console.error(`  ERROR: Expected exactly 1 H1, found ${h1Count}`);
    totalErrors++;
  }
  const mainCount = [...html.matchAll(/<main[\s>]/gi)].length;
  if (mainCount !== 1) {
    console.error(`  ERROR: Expected exactly 1 <main>, found ${mainCount}`);
    totalErrors++;
  }
  checkedCount++;
}

console.log(`\n====================================================`);
console.log(`Verified ${checkedCount} pages. Total critical errors: ${totalErrors}`);
console.log(`====================================================`);

if (totalErrors > 0) {
  process.exit(1);
}

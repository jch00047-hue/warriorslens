import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const CONTENT_DIR = path.join(PUBLIC_DIR, 'content');
const GENERATED_PATH = path.join(ROOT, 'src', 'data', 'generated.json');

const BASE_URL = 'https://jch00047-hue.github.io/warriorslens';
const SINGLE_FILES = [
  'site',
  'pages',
  'hero',
  'marquee',
  'about',
  'work',
  'capabilities',
  'experience',
  'map',
  'coursework',
  'insights',
  'press'
];

const readJsonFile = (fullPath) => JSON.parse(fs.readFileSync(fullPath, 'utf8'));

const readSingle = (name) => {
  const filePath = path.join(CONTENT_DIR, `${name}.json`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing content file: public/content/${name}.json`);
  }
  return readJsonFile(filePath);
};

const readFolder = (folderName) => {
  const dir = path.join(CONTENT_DIR, folderName);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.json') && !f.startsWith('_'))
    .map((f) => ({
      _file: f,
      ...readJsonFile(path.join(dir, f))
    }));
};

const toPublicRel = (val) => {
  if (!val || typeof val !== 'string') return '';
  if (/^(https?:|data:|blob:)/i.test(val.trim())) return '';
  let rel = val.trim().replace(/^\/?warriorslens\/?/i, '').replace(/^\/+/, '');
  if (rel.startsWith('pershing/')) rel = `assets/${rel}`;
  if (rel.startsWith('chargers-2021/')) rel = `assets/${rel}`;
  return rel;
};

const toAbsoluteUrl = (val) => {
  if (!val) return `${BASE_URL}/assets/wix-archive/wix-4f77d2e9c6ac4c5c9bffb37e106d3ab3.jpg`;
  if (/^https?:\/\//i.test(val)) return val;
  return `${BASE_URL}/${toPublicRel(val)}`;
};

const validateAssets = (bundle) => {
  const missing = [];
  const walk = (node, trail) => {
    if (typeof node === 'string') {
      const rel = toPublicRel(node);
      if (rel && (rel.startsWith('assets/') || rel.startsWith('uploads/') || rel.startsWith('files/'))) {
        const diskPath = path.join(PUBLIC_DIR, rel);
        if (!fs.existsSync(diskPath)) {
          missing.push(`${trail} -> public/${rel}`);
        }
      }
      return;
    }
    if (Array.isArray(node)) {
      node.forEach((item, idx) => walk(item, `${trail}[${idx}]`));
      return;
    }
    if (node && typeof node === 'object') {
      for (const [k, v] of Object.entries(node)) {
        walk(v, `${trail}.${k}`);
      }
    }
  };
  walk(bundle, 'content');
  return missing;
};

const escapeXml = (str) =>
  String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const sync = () => {
  const bundle = {};
  for (const key of SINGLE_FILES) {
    bundle[key] = readSingle(key);
  }

  // Folder collections
  const storyItems = readFolder('stories').sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
  const postItems = readFolder('posts').sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const customItems = readFolder('custom-sections').sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

  bundle.stories = {
    ...(bundle.pages?.storiesPage || {}),
    items: storyItems
  };
  bundle.journal = { posts: postItems };
  bundle.customSections = { items: customItems };

  // Write runtime-fetchable folder bundles for hot CMS sync
  fs.writeFileSync(path.join(CONTENT_DIR, 'stories-bundle.json'), JSON.stringify(bundle.stories, null, 2) + '\n');
  fs.writeFileSync(path.join(CONTENT_DIR, 'posts-bundle.json'), JSON.stringify(bundle.journal, null, 2) + '\n');
  fs.writeFileSync(path.join(CONTENT_DIR, 'custom-sections-bundle.json'), JSON.stringify(bundle.customSections, null, 2) + '\n');

  const missingAssets = validateAssets(bundle);
  if (missingAssets.length) {
    console.error('Broken local asset references found:\n' + missingAssets.join('\n'));
    process.exit(1);
  }

  fs.mkdirSync(path.dirname(GENERATED_PATH), { recursive: true });
  fs.writeFileSync(GENERATED_PATH, JSON.stringify(bundle, null, 2) + '\n');

  const { site, about, hero, journal, press, stories, pages } = bundle;
  const ogImageUrl = toAbsoluteUrl(site.ogImage || hero.image);
  const portraitUrl = toAbsoluteUrl(site.portraitImage || about.portrait);
  const dvidsStat = (hero.stats || []).find((s) => /dvids/i.test(s.label))?.value || '583';
  const publishedPosts = (journal.posts || []).filter((p) => p.published !== false);
  const publishedStories = (stories.items || []).filter((s) => s.published !== false && !s.hidden);

  // Sync SEO + JSON-LD in public/index.html
  const indexPath = path.join(PUBLIC_DIR, 'index.html');
  if (fs.existsSync(indexPath)) {
    const ldGraph = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Person',
          '@id': `${BASE_URL}/#person`,
          name: site.owner,
          alternateName: `${site.rank} ${site.owner.replace(' C.', '')}`,
          honorificPrefix: site.rank,
          jobTitle: 'Public Affairs Mass Communication Specialist (46S)',
          description: `${site.branch} ${site.rank} with 13+ years of service. Combat Camera and Public Affairs photographer specializing in operational documentation, coalition operations imagery, and strategic communications.`,
          image: portraitUrl,
          url: `${BASE_URL}/`,
          sameAs: [site.socials?.dvids, site.socials?.linkedin].filter(Boolean),
          worksFor: {
            '@type': 'MilitaryUnit',
            name: site.unitName || '5th Armored Brigade',
            parentOrganization: { '@type': 'Organization', name: 'United States Army' },
            address: {
              '@type': 'PostalAddress',
              addressLocality: site.city || 'El Paso',
              addressRegion: site.state || 'TX',
              addressCountry: 'US'
            }
          },
          alumniOf: { '@type': 'CollegeOrUniversity', name: 'West Virginia University' },
          knowsAbout: [
            'Combat photography',
            'Public Affairs',
            'Military photojournalism',
            'Strategic communications',
            'DVIDS publishing',
            'Coalition operations imagery',
            'Combat documentation',
            'Multimedia illustration',
            'Integrated Marketing Communications',
            'Defense Visual Information'
          ]
        },
        {
          '@type': 'WebSite',
          '@id': `${BASE_URL}/#website`,
          url: `${BASE_URL}/`,
          name: site.brand,
          description: `Official portfolio of ${site.rank} ${site.owner} — ${site.branch} ${site.role}.`,
          publisher: { '@id': `${BASE_URL}/#person` },
          inLanguage: 'en-US'
        },
        {
          '@type': 'ProfessionalService',
          '@id': `${BASE_URL}/#service`,
          name: `${site.brand} — Combat Camera & Public Affairs Services`,
          provider: { '@id': `${BASE_URL}/#person` },
          areaServed: 'Worldwide',
          serviceType: [
            'Combat Camera Documentation',
            'Public Affairs Photography',
            'Strategic Communications Consulting',
            'Defense Visual Information',
            'Editorial & Documentary Photography'
          ]
        },
        {
          '@type': 'ImageGallery',
          '@id': `${BASE_URL}/#gallery`,
          name: `${site.brand} — Operational Archive`,
          creator: { '@id': `${BASE_URL}/#person` },
          about: 'U.S. Army Combat Camera imagery from CONUS training, OCONUS deployments, and coalition operations.',
          license: 'https://www.dvidshub.net/about/copyright'
        }
      ]
    };

    let html = fs.readFileSync(indexPath, 'utf8');
    const seoBlock = [
      '<!-- SEO:BEGIN -->',
      `    <title>${site.brand} — ${site.rank} ${site.owner} | ${site.branch} Combat Camera &amp; Public Affairs Photographer</title>`,
      `    <meta name="description" content="${site.brand} is the official portfolio of ${site.rank} ${site.owner} — ${site.branch} Combat Camera and Public Affairs photographer serving with ${site.location}. DVIDS-published imagery (${dvidsStat}+ assets) from Operation Inherent Resolve, CENTCOM, and CONUS training." />`,
      `    <meta property="og:site_name" content="${site.brand}" />`,
      `    <meta property="og:title" content="${site.brand} — ${site.rank} ${site.owner}" />`,
      `    <meta property="og:description" content="${site.tagline} Currently serving at ${site.location}." />`,
      `    <meta property="og:type" content="profile" />`,
      `    <meta property="og:url" content="${BASE_URL}/" />`,
      `    <meta property="og:image" content="${ogImageUrl}" />`,
      `    <meta name="twitter:card" content="summary_large_image" />`,
      `    <meta name="twitter:title" content="${site.brand} — ${site.rank} ${site.owner}" />`,
      `    <meta name="twitter:description" content="${site.tagline} Currently serving at ${site.location}." />`,
      `    <meta name="twitter:image" content="${ogImageUrl}" />`,
      `    <script type="application/ld+json">${JSON.stringify(ldGraph)}</script>`,
      '    <!-- SEO:END -->'
    ].join('\n');

    html = html.replace(/<!-- SEO:BEGIN -->[\s\S]*?<!-- SEO:END -->/, seoBlock);
    fs.writeFileSync(indexPath, html);
  }

  // Sync RSS feed.xml
  const rssItems = publishedPosts
    .map(
      (p) => `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${BASE_URL}/notes/${escapeXml(p.slug)}</link>
      <guid isPermaLink="false">${escapeXml(p.slug)}</guid>
      <pubDate>${new Date(p.date || Date.now()).toUTCString()}</pubDate>
      <description>${escapeXml(p.dek || '')}</description>
    </item>`
    )
    .join('\n');

  fs.writeFileSync(
    path.join(PUBLIC_DIR, 'feed.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(site.brand)} — Field Notes</title>
    <link>${BASE_URL}/</link>
    <description>${escapeXml(site.tagline)}</description>
    <language>en-us</language>
${rssItems}
  </channel>
</rss>
`
  );

  // Sync JSON feed.json
  fs.writeFileSync(
    path.join(PUBLIC_DIR, 'feed.json'),
    JSON.stringify(
      {
        version: 'https://jsonfeed.org/version/1.1',
        title: `${site.brand} — Field Notes`,
        home_page_url: `${BASE_URL}/`,
        feed_url: `${BASE_URL}/feed.json`,
        description: site.tagline,
        authors: [{ name: `${site.rank} ${site.owner}`, url: `${BASE_URL}/` }],
        items: publishedPosts.map((p) => ({
          id: p.slug,
          url: `${BASE_URL}/notes/${p.slug}`,
          title: p.title,
          summary: p.dek,
          date_published: p.date,
          image: p.image ? toAbsoluteUrl(p.image) : undefined,
          tags: p.category ? [p.category] : []
        }))
      },
      null,
      2
    ) + '\n'
  );

  // Sync sitemap.xml across all layered routes
  const sitemapUrls = [
    `${BASE_URL}/`,
    ...(pages?.navItems || [])
      .filter((n) => !n.hidden && n.path !== '/')
      .map((n) => `${BASE_URL}${n.path}`),
    ...publishedStories.map((s) => `${BASE_URL}/stories/${s.slug}`),
    ...publishedPosts.map((p) => `${BASE_URL}/notes/${p.slug}`),
    ...customItems.filter((c) => c.published && c.placement === 'page').map((c) => `${BASE_URL}/p/${c.slug}`)
  ];

  fs.writeFileSync(
    path.join(PUBLIC_DIR, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map((u) => `  <url><loc>${escapeXml(u)}</loc></url>`).join('\n')}
</urlset>
`
  );

  // Sync llms.txt
  fs.writeFileSync(
    path.join(PUBLIC_DIR, 'llms.txt'),
    `# ${site.brand}

> Official portfolio of ${site.rank} ${site.owner} — ${site.branch} ${site.role}, currently assigned to ${site.location}. DVIDS-published imagery (${dvidsStat}+ assets) from Operation Inherent Resolve, CENTCOM coalition operations, and CONUS training, used by ${(press.items || []).filter((i) => !i.hidden).length}+ publications.

## Key Details

- **Name:** ${site.rank} ${site.owner}
- **Current Posting:** ${site.location}
- **MOS Lineage:** ${(about.lineage || []).map((l) => l.code).reverse().join(' → ')}
- **DVIDS Portfolio:** ${site.socials?.dvids || ''}
- **Contact:** ${site.email}
`
  );

  console.log(
    `[sync-content] Synced ${SINGLE_FILES.length} settings files, ${storyItems.length} stories/off-duty projects, ${postItems.length} blog posts, ${customItems.length} custom sections, SEO, sitemap, and feeds.`
  );
};

sync();

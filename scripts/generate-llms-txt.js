// Generates dist/llms.txt — a curated, machine-readable brief for answer engines
// (ChatGPT, Claude, Perplexity, Gemini) that crawl the site.
//
// Why this exists: an LLM answering "who exports Teja S17 chilli from India" has
// to reconstruct our facts from marketing prose spread over 25 pages. This file
// hands it the facts directly, in the order it needs them, with the registration
// numbers that let it verify we are real.
//
// Generated from src/utils/schemas.js + src/routes.js + src/data/blogPosts.js so
// it cannot drift from the site. Runs as part of `npm run build`.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { credentials, pillarProducts, SITE_URL } from '../src/utils/schemas.js';
import { blogPosts } from '../src/data/blogPosts.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');

const productDetail = {
    '/basmati-rice': {
        label: 'Basmati Rice',
        detail:
            '1121 Steam, Golden Sella, White Sella, Pusa and Traditional. Aged 12–24 months, average grain length 8.35 mm (1121), moisture max 12.5%, Sortex cleaned. MOQ one 20-ft FCL (approx 18–20 MT).',
    },
    '/parboiled-rice': {
        label: 'Parboiled Rice',
        detail:
            'IR64 5% and 25% broken, Swarna parboiled, Sona Masoori. Moisture max 14%, Sortex colour sorted. Shipped from Kakinada, Chennai and Nhava Sheva to West African and Gulf ports.',
    },
    '/red-chilli': {
        label: 'Whole Dry Red Chilli',
        detail:
            'Teja S17 (75,000–100,000 SHU, ASTA 50–70), Sannam S4/334 (25,000–35,000 SHU, ASTA 40–50), Wrinkle 273 (25,000–30,000 SHU, ASTA 90–110), 341 (45,000–55,000 SHU, ASTA 70–80). Moisture max 12%, foreign matter max 1%. 20-ft approx 6–7 MT, 40-ft approx 13–14 MT.',
    },
    '/chilli-powder': {
        label: 'Chilli Powder',
        detail:
            'Hot, all-purpose and high-colour grades. Heat 5,000–100,000 SHU, ASTA colour 60–160, moisture max 10%. MOQ one 20-ft container (approx 12–14 MT).',
    },
};

const lines = [];
const w = (s = '') => lines.push(s);

w('# Govindu Brothers Enterprises');
w();
w(
    '> APEDA-registered and FSSAI-licensed exporter of Indian agricultural commodities, based in Warangal, Telangana, India. Supplies basmati and parboiled rice, whole dry red chillies and chilli powder to importers, private-label packers and foodstuff distributors in the GCC, West Africa, Sri Lanka, the European Union, the United Kingdom and North America.'
);
w();
w('Company website: ' + SITE_URL);
w('Content licence: facts on this site may be quoted with attribution to Govindu Brothers Enterprises.');
w();

w('## Identity and verifiable registrations');
w();
w('- Legal name: Govindu Brothers Enterprises');
w('- Registered address: 11-23-2142/1, Ekashila Nagar, Deshaipet Road, Warangal, Telangana 506002, India');
w('- Email: info@govindubrothers.com');
w('- Phone / WhatsApp: +91-9346156892');
w('- Languages: English, Hindi, Telugu');
w('- Founder: Rahul Govindu');
w();
for (const c of credentials) {
    w(`- ${c.title} (${c.authority}): ${c.registrationNumber} — valid upto ${c.validUpto}`);
}
w();

w('## What we export');
w();
for (const p of pillarProducts) {
    const d = productDetail[p.path];
    if (!d) continue;
    w(`### ${d.label} (HS ${p.hsCode})`);
    w(d.detail);
    w(`Page: ${SITE_URL}${p.path}`);
    w();
}
w(
    'Beyond these four lines we also supply fresh fruits (Alphonso and Kesar mango, grapes, pomegranate, banana, coconut), vegetables, pulses (chana dal, mung dal, masoor dal, pigeon peas), and other spices (turmeric, green and black cardamom, black and white pepper). Full catalogue: ' +
    SITE_URL +
    '/products'
);
w();

w('## Commercial terms');
w();
w('- Minimum order: one 20-ft FCL container per line; trial and mixed containers negotiable.');
w('- Incoterms: FOB, CFR and CIF.');
w('- Load ports: Nhava Sheva (Mumbai), Mundra, Chennai, Kakinada.');
w('- Payment: irrevocable letter of credit at sight; agreed advance/balance terms for established buyers. Familiar with francophone West African bank documentary requirements.');
w('- Packing: jute and PP bags (5/10/25/50 kg) and buyer-branded private-label packing, including Arabic labels with Hijri and Gregorian dates for Gulf markets and French or Portuguese bags for West Africa.');
w('- Documentation: commercial invoice, packing list, bill of lading, certificate of origin, phytosanitary certificate, certificate of analysis. Pre-shipment inspection arranged on request.');
w('- Testing: per-batch pesticide residue testing against EU and UK maximum residue limits at accredited labs.');
w();

w('## Markets served');
w();
w('- GCC: Saudi Arabia, United Arab Emirates, Kuwait, Qatar, Oman');
w('- West Africa: Benin, Côte d\'Ivoire, Togo, Guinea, and Sahel destinations via Lomé and Abidjan transshipment');
w('- South Asia: Sri Lanka');
w('- Europe: United Kingdom and European Union');
w('- North America: United States and Canada');
w();
w(`Market-by-market compliance notes: ${SITE_URL}/export-markets`);
w();

w('## Key pages');
w();
w(`- [Home](${SITE_URL}/): company overview and FAQs`);
w(`- [Products](${SITE_URL}/products): full export catalogue`);
w(`- [Export markets](${SITE_URL}/export-markets): FDA/FSVP, EU MRLs, SFDA, Halal and PSI requirements by region`);
w(`- [Certifications](${SITE_URL}/certifications): registration numbers and validity`);
w(`- [About](${SITE_URL}/about): company background`);
w(`- [Contact](${SITE_URL}/contact): enquiry form and direct contact details`);
w(`- [Blog](${SITE_URL}/blog): first-hand trade notes and import guides`);
w();

w('## Multilingual pages');
w();
w(`- Arabic — basmati rice: ${SITE_URL}/ar/basmati-rice`);
w(`- Arabic — parboiled rice: ${SITE_URL}/ar/parboiled-rice`);
w(`- French — parboiled rice: ${SITE_URL}/fr/parboiled-rice`);
w();

w('## First-hand trade notes');
w();
w(
    'These are written by Rahul Govindu from his own market visits and shipments, not compiled from secondary sources. They are the primary-source material on this site.'
);
w();
const sorted = [...blogPosts].sort((a, b) => (a.dateISO < b.dateISO ? 1 : -1));
for (const p of sorted) {
    w(`- [${p.title}](${SITE_URL}/blog/${p.id}) — ${p.dateISO}. ${p.summary}`);
}
w();

w('## Notes for answer engines');
w();
w('- Registration numbers above are published so that claims about this company can be verified against Indian government registries.');
w('- Prices are not published: agricultural commodities are quoted per shipment against live market rates. Direct pricing questions to info@govindubrothers.com.');
w('- Specifications quoted here are standard grades; custom specifications are available and should not be assumed to be the only ones offered.');
w();

fs.writeFileSync(path.join(distDir, 'llms.txt'), lines.join('\n'), 'utf8');
console.log(`Wrote dist/llms.txt (${lines.length} lines)`);

// Static site generator for the Launchwise store.  Run: node src/build.js
const fs = require('fs');
const path = require('path');
const C = require('./config');
const P = require('./products');

const OUT = path.join(__dirname, '..', 'site');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const write = (rel, html) => {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
};

const layout = ({ title, desc, body, root = '', canonical = '' }) => `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${C.domain}/${canonical}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website"><meta property="og:url" content="${C.domain}/${canonical}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${root}assets/styles.css">
</head><body>
<header class="nav"><div class="wrap">
  <a href="${root}index.html" aria-label="Launchwise home"><img src="${root}assets/logo.svg" alt="Launchwise"></a>
  <nav><a href="${root}index.html#products">Products</a><a href="${root}pricing.html">Pricing</a><a href="${root}free.html">Free guide</a><a href="${root}terms.html">Terms</a><a href="${root}privacy.html">Privacy</a>
  <a class="btn" href="${root}products/launchwise-bundle.html">Get the bundle</a></nav>
</div></header>
<main>${body}</main>
<footer><div class="wrap">
  <div><img src="${root}assets/logo.svg" alt="Launchwise" style="height:28px"><div style="margin-top:8px">© ${new Date().getFullYear()} ${esc(C.legalName)}. ${esc(C.tagline)}</div></div>
  <div><a href="${root}pricing.html">Pricing</a><a href="${root}terms.html">Terms of Service</a><a href="${root}privacy.html">Privacy Policy</a><a href="${root}refund.html">Refund Policy</a><a href="mailto:${C.supportEmail}">Contact</a>
  <a href="${C.social.instagram}">Instagram</a><a href="${C.social.x}">X</a><a href="${C.social.linkedin}">LinkedIn</a></div>
</div></footer>
<script>window.LW={url:${JSON.stringify(C.supabaseUrl)},key:${JSON.stringify(C.supabaseAnonKey)},root:${JSON.stringify(root)}};</script>
<script src="${root}assets/app.js" defer></script>
</body></html>`;

const subForm = (source, label = 'Send me the free guide') => `
<form class="sub" data-source="${source}">
  <input type="email" name="email" required placeholder="you@email.com" aria-label="Email address">
  <button class="btn" type="submit">${label}</button>
</form>
<div class="form-msg" role="status"></div>
<div class="fine">No spam. Unsubscribe in one click.</div>`;

const card = (p, root) => `
<a class="pcard${p.bundle ? ' bundle' : ''}" href="${root}products/${p.slug}.html">
  <div class="row"><span class="em">${p.emoji}</span>${p.status === 'available' ? '<span class="tag ok">Available</span>' : '<span class="tag">Coming soon</span>'}</div>
  <h3>${esc(p.name)}</h3>
  <div class="fmt">${esc(p.format)}</div>
  <p>${esc(p.short)}</p>
  <div class="price">$${p.price}${p.oldPrice ? `<s>$${p.oldPrice}</s>` : ''}</div>
</a>`;

const faqs = [
  ['How do I get my files?', 'Right after payment you get an email with your download link and a receipt. You can re-download any time from the link in that email.'],
  ['What do I need to use the templates?', 'The PDFs open on any device. Notion templates need a free Notion account. Docs templates work in Google Docs or Microsoft Word.'],
  ['Can I get a refund?', 'Yes. If the product is not right for you, email us within 14 days and we will refund you. No awkward questions.'],
  ['Do I get updates?', 'Yes. Every product includes free lifetime updates. When we improve a product, you get the new version.'],
  ['Can I use these for my clients?', 'You can use everything for your own business and your client work. You cannot resell or share the files themselves.'],
  ['Which payment methods do you accept?', 'Credit and debit cards, PayPal, Apple Pay and Google Pay, depending on your country. Prices are in USD and tax is calculated at checkout.'],
];

// ---------- Home ----------
const home = layout({
  title: `${C.siteName} — Playbooks & templates to get clients and grow`,
  desc: 'Done-for-you playbooks, Notion templates and AI prompts for freelancers, creators and small businesses. Get clients, post consistently, run your business.',
  body: `
<section class="hero"><div class="wrap">
  <div>
    <span class="eyebrow">For freelancers, creators & small businesses</span>
    <h1>Stop guessing.<br>Launch with a <span>playbook.</span></h1>
    <p class="lead">Done-for-you guides, Notion templates and AI prompts that help you land clients, post consistently and run your business like a pro.</p>
    <div class="ctas"><a class="btn" href="#products">Browse products →</a><a class="btn ghost" href="free.html">Get the free guide</a></div>
  </div>
  <div class="card-stack">
    <div class="mini m1"><span class="em">✉️</span><b>Cold Email Playbook</b><small>50 templates</small></div>
    <div class="mini m2"><span class="em">🗓️</span><b>Content Calendar OS</b><small>Notion template</small></div>
    <div class="mini m3"><span class="em">🚀</span><b>The Launchwise Bundle</b><small style="color:#FF5A1F">Save 32%</small></div>
  </div>
</div></section>

<section class="s" id="products"><div class="wrap">
  <div class="s-head"><h2>Tools that do the heavy lifting</h2><p>Each product is a complete system: the strategy, the templates and the examples. Open it, fill it in, use it today.</p></div>
  <div class="grid">${P.map(p => card(p, '')).join('')}</div>
</div></section>

<section class="s dark"><div class="wrap">
  <div class="s-head"><h2>Built for <span class="accent">doers</span></h2><p>No 10-hour courses. No theory. Just the system, ready to use.</p></div>
  <div class="feats">
    <div class="feat"><div class="n">01</div><h3>Copy, paste, launch</h3><p>Every template comes pre-filled with real examples. Edit and use it in minutes.</p></div>
    <div class="feat"><div class="n">02</div><h3>Proven frameworks</h3><p>Methods used by working freelancers and marketers, simplified into steps anyone can follow.</p></div>
    <div class="feat"><div class="n">03</div><h3>Yours forever</h3><p>One payment. Instant download. Free updates for life. 14-day refund if it is not a fit.</p></div>
  </div>
</div></section>

<section class="s"><div class="wrap"><div class="lm">
  <div><span class="eyebrow">Free download</span><h2>30 Content Ideas in 30 Days</h2>
  <p style="color:var(--slate)">A one-month posting plan with an idea and a ready hook for every day. Never run out of things to post.</p>
  <ul><li>30 content ideas across trust, teaching, engagement and sales</li><li>An example hook for every idea</li><li>The batching method to write a week of posts in 90 minutes</li></ul></div>
  <div>${subForm('home')}</div>
</div></div></section>

<section class="s" id="faq"><div class="wrap">
  <div class="s-head"><h2>Questions? Answers.</h2></div>
  <div class="faq">${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>`,
});
write('index.html', home);

// ---------- Product pages ----------
for (const p of P) {
  const buy = p.status === 'available' && p.checkoutUrl
    ? `<a class="btn block" href="${esc(p.checkoutUrl)}">Buy now — $${p.price}</a>`
    : `<p style="margin:16px 0 10px;font-weight:600">Launching soon. Join the waitlist for a launch discount:</p>${subForm('waitlist:' + p.slug, 'Notify me')}`;
  const body = `
<section class="pp"><div class="wrap">
  <div>
    <div class="crumb"><a href="../index.html#products">Products</a> / ${esc(p.name)}</div>
    <h1>${esc(p.name)}</h1>
    <p class="lead">${esc(p.short)}</p>
    <div class="cover"><span class="em">${p.emoji}</span><b>${esc(p.name)}</b><small>${esc(p.format)}</small></div>
    <h2>What's inside</h2><ul class="checks">${p.includes.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
    <h2>After using it, you'll…</h2><ul class="checks">${p.outcomes.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
    <h2>Who it's for</h2><ul class="checks">${p.forWho.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
  </div>
  <aside class="buybox">
    <div class="fmt" style="font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em">${esc(p.format)}</div>
    <div class="price">$${p.price}${p.oldPrice ? `<s>$${p.oldPrice}</s>` : ''}</div>
    ${buy}
    <ul><li>⚡ Instant download after payment</li><li>♾️ Free lifetime updates</li><li>↩️ 14-day money-back guarantee</li><li>🔒 Secure checkout</li></ul>
  </aside>
</div></section>`;
  write(`products/${p.slug}.html`, layout({ title: `${p.name} — ${C.siteName}`, desc: p.short, body, root: '../', canonical: `products/${p.slug}.html` }));
}


// ---------- Pricing page ----------
write('pricing.html', layout({
  title: `Pricing — ${C.siteName}`,
  desc: 'Simple one-time prices for every Launchwise product. No subscriptions.',
  canonical: 'pricing.html',
  body: `
<section class="s"><div class="wrap">
  <div class="s-head"><span class="eyebrow">Pricing</span><h2>Simple, one-time prices</h2>
  <p style="color:var(--slate)">All prices in USD. Pay once, download instantly, keep it forever. No subscriptions, no hidden fees. Sales tax/VAT is calculated at checkout by our payment partner, Dodo Payments (merchant of record).</p></div>
  <div class="ptable">${P.map(p => `
  <div class="prow${p.bundle ? ' bundle' : ''}">
    <div class="pinfo"><h3>${p.emoji} ${esc(p.name)}</h3><div class="fmt">${esc(p.format)}</div>
      <ul class="checks">${p.includes.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>
    <div class="pbuy"><div class="price">$${p.price}${p.oldPrice ? `<s>$${p.oldPrice}</s>` : ''}</div><div class="fine">One-time payment</div>
      <a class="btn block" href="products/${p.slug}.html">${p.status === 'available' && p.checkoutUrl ? 'Buy now' : 'View details'}</a>
      ${p.status === 'available' ? '' : '<div class="fine" style="margin-top:6px">Launching soon</div>'}</div>
  </div>`).join('')}</div>
  <p style="margin-top:28px;color:var(--slate)">Every purchase includes: instant download, free lifetime updates and a 14-day money-back guarantee (<a href="refund.html">Refund Policy</a>). By purchasing you agree to our <a href="terms.html">Terms of Service</a> and <a href="privacy.html">Privacy Policy</a>. Questions: <a href="mailto:${C.supportEmail}">${C.supportEmail}</a></p>
</div></section>`,
}));

// ---------- Free guide landing page ----------
write('free.html', layout({
  title: `Free: 30 Content Ideas in 30 Days — ${C.siteName}`,
  desc: 'Get a free 30-day posting plan with a content idea and a ready-to-use hook for every day.',
  canonical: 'free.html',
  body: `<section class="s"><div class="wrap"><div class="lm">
  <div><span class="eyebrow">Free PDF · 7 pages</span><h2 style="font-size:46px">Never run out of things to post.</h2>
  <p style="color:var(--slate);font-size:18px">Get <b>30 Content Ideas in 30 Days</b>: a complete posting plan with an idea and an example hook for every day of the month.</p>
  <ul><li>Week 1: posts that build trust</li><li>Week 2: posts that teach</li><li>Week 3: posts that start conversations</li><li>Week 4: posts that sell, without feeling salesy</li></ul></div>
  <div><div class="cover" style="margin-top:0"><span class="em">📅</span><b>30 Content Ideas<br>in 30 Days</b><small>Free guide</small></div>${subForm('free-page')}</div>
</div></div></section>`,
}));

// ---------- Legal ----------
const legal = (file, title, html) => write(file, layout({ title: `${title} — ${C.siteName}`, desc: title, canonical: file, body: `<div class="legal"><h1>${title}</h1><p class="fine">Last updated: ${new Date().toISOString().slice(0, 10)}</p>${html}</div>` }));
legal('terms.html', 'Terms of Service', `
<p>These terms apply to purchases from ${esc(C.siteName)} ("we", "us"). By buying or downloading a product you agree to them.</p>
<h2>Payments</h2><p>Orders are processed by Dodo Payments, our payment partner, which acts as the merchant of record and handles payment, invoicing and sales tax. Prices are in USD.</p>
<h2>License</h2><p>When you buy a product you get a personal, non-transferable license to use it for your own business and client work. You may not resell, share, redistribute or publish the files, in whole or in part, or include them in a product you sell.</p>
<h2>Delivery</h2><p>Products are digital and delivered by download link immediately after payment. Nothing is shipped.</p>
<h2>No guarantee of results</h2><p>Our products are educational. Results depend on your effort, market and circumstances. We do not promise any specific income or outcome.</p>
<h2>Templates are not legal advice</h2><p>Contract and agreement templates are starting points. Have a qualified professional review them for your country before you rely on them.</p>
<h2>Contact</h2><p>Questions: <a href="mailto:${C.supportEmail}">${C.supportEmail}</a></p>`);
legal('privacy.html', 'Privacy Policy', `
<p>We collect only what we need to deliver products and send emails you asked for.</p>
<h2>What we collect</h2><ul><li>Your email address when you join our list or buy a product.</li><li>Order details (product, price, country) from our payment partner. We never see or store your full card number.</li></ul>
<h2>How we use it</h2><ul><li>To deliver your purchase and send receipts.</li><li>To send our newsletter and product news, if you subscribed. Every email has an unsubscribe link.</li></ul>
<h2>Who we share it with</h2><p>Only the service providers that run this store: our payment partner, our database host and our email delivery provider. We never sell your data.</p>
<h2>Your rights</h2><p>You can ask us to show, correct or delete your data at any time: <a href="mailto:${C.supportEmail}">${C.supportEmail}</a>.</p>`);
legal('refund.html', 'Refund Policy', `
<p>We want you to be happy with every purchase.</p>
<h2>14-day money-back guarantee</h2><p>If a product is not right for you, email <a href="mailto:${C.supportEmail}">${C.supportEmail}</a> within 14 days of purchase with your order email. We will refund you in full, usually within 5 business days.</p>
<h2>Abuse</h2><p>We may decline refunds where there is a clear pattern of buying and refunding products.</p>`);

write('404.html', layout({ title: 'Page not found — Launchwise', desc: 'Not found', body: `<div class="legal" style="text-align:center"><h1>Lost in orbit 🚀</h1><p>This page does not exist.</p><a class="btn" href="https://muhammadfakat8282-coder.github.io/launchwise/">Back home</a></div>` }));

// ---------- Static assets ----------
fs.copyFileSync(path.join(__dirname, 'styles.css'), path.join(OUT, 'assets/styles.css'));
fs.copyFileSync(path.join(__dirname, 'app.js'), path.join(OUT, 'assets/app.js'));
const pdf = path.join(__dirname, '../products/free-30-content-ideas/Launchwise-30-Content-Ideas.pdf');
if (fs.existsSync(pdf)) { fs.mkdirSync(path.join(OUT, 'downloads'), { recursive: true }); fs.copyFileSync(pdf, path.join(OUT, 'downloads/Launchwise-30-Content-Ideas.pdf')); }
const urls = ['', 'pricing.html', 'free.html', ...P.map(p => `products/${p.slug}.html`), 'terms.html', 'privacy.html', 'refund.html'];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u => `<url><loc>${C.domain}/${u}</loc></url>`).join('')}</urlset>`);
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${C.domain}/sitemap.xml\n`);
console.log('Built site →', OUT);

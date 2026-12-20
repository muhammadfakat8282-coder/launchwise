// Builds the free lead magnet PDF: "30 Content Ideas in 30 Days"
// Run: node products/free-30-content-ideas/build.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ideas = [
  // Week 1 — Trust
  ['Week 1 · Build trust', 'Your origin story', 'Why you started. One moment that changed things, one lesson, one line about who you help now.', 'The day I almost quit freelancing (and what I changed).'],
  ['Week 1 · Build trust', 'Myth vs. fact', 'Pick a belief your audience holds that is wrong. Bust it with a simple example.', '"You need 10k followers to sell." False. Here is why.'],
  ['Week 1 · Build trust', 'Your tool stack', 'List the 5 tools you use every day and what each one does for you.', 'My entire business runs on these 5 apps.'],
  ['Week 1 · Build trust', 'A beginner mistake you made', 'Vulnerability builds connection. Share it, then share the fix.', 'I undercharged for 2 years. This is how I raised prices.'],
  ['Week 1 · Build trust', 'Behind the scenes', 'Show your desk, your process, or a real workday. People buy from people.', 'What a real Tuesday looks like in my business.'],
  ['Week 1 · Build trust', 'Answer one FAQ', 'Take the question you hear most and answer it completely.', '"How long until I see results?" An honest answer.'],
  ['Week 1 · Build trust', 'Your values', 'Three things you will never do in your business, and why.', '3 rules I refuse to break, even for more money.'],
  // Week 2 — Teach
  ['Week 2 · Teach', 'Step-by-step how-to', 'Teach one small task in 5 steps or fewer. Carousels work great.', 'How to write a cold email in 5 steps.'],
  ['Week 2 · Teach', 'Checklist post', 'A checklist people can save. Saves = reach.', 'The 10-point checklist before you publish any post.'],
  ['Week 2 · Teach', 'Before / after', 'Show a transformation: a rewritten headline, a redesigned page, a cleaner workflow.', 'Same offer, new headline: 3x the replies.'],
  ['Week 2 · Teach', 'Swipe file', 'Give 5–10 examples people can copy: hooks, subject lines, captions.', '7 hooks that stop the scroll (steal these).'],
  ['Week 2 · Teach', 'Common mistakes', '"X mistakes people make with Y." Easy to write, easy to share.', '5 mistakes killing your LinkedIn reach.'],
  ['Week 2 · Teach', 'Framework explainer', 'Name a simple framework and explain it with a diagram.', 'The PAS formula: Problem, Agitate, Solve.'],
  ['Week 2 · Teach', 'Tool tutorial', 'A quick walkthrough of a feature most people do not know.', 'The hidden Notion feature that saves me 2 hours a week.'],
  // Week 3 — Engage
  ['Week 3 · Engage', 'This or that', 'Ask your audience to choose. Low effort, high comments.', 'Morning content batching or daily posting?'],
  ['Week 3 · Engage', 'Hot take', 'A respectful but strong opinion about your industry.', 'Hot take: most "personal brands" are just noise.'],
  ['Week 3 · Engage', 'Fill in the blank', 'Let people finish a sentence about their own work.', 'The hardest part of getting clients is ______.'],
  ['Week 3 · Engage', 'Ask me anything', 'Collect questions and turn each answer into future content.', 'Ask me anything about pricing your services.'],
  ['Week 3 · Engage', 'Industry news reaction', 'Pick one recent change and explain what it means for your audience.', 'The new algorithm update, explained in 60 seconds.'],
  ['Week 3 · Engage', 'Poll + results', 'Run a poll, then post the results with your analysis.', 'I asked 500 freelancers how they find clients. Results.'],
  ['Week 3 · Engage', 'Community shout-out', 'Feature a follower, client or peer doing great work.', '3 creators I learned the most from this year.'],
  // Week 4 — Sell
  ['Week 4 · Sell', 'Client result / case study', 'Situation, what you did, the result in numbers. Get permission first.', 'From 0 to 12 booked calls in 30 days: what we did.'],
  ['Week 4 · Sell', 'Problem-aware post', 'Describe the exact pain your offer solves, in your customer\'s words.', 'If you keep starting content plans and quitting by week 2...'],
  ['Week 4 · Sell', 'Offer explainer', 'What it is, who it is for, what is inside, what it costs. Clear beats clever.', 'Everything inside my Content Calendar OS.'],
  ['Week 4 · Sell', 'Objection handling', 'Pick the top reason people do not buy and answer it honestly.', '"I don\'t have time for this." Here is why it saves time.'],
  ['Week 4 · Sell', 'Who it is NOT for', 'Repels the wrong buyers and attracts the right ones.', 'Do not buy my playbook if you want overnight results.'],
  ['Week 4 · Sell', 'Free value + soft CTA', 'Give a full tip, then mention your product as the next step.', 'My 3-line cold email, and where to get 50 more.'],
  ['Week 4 · Sell', 'Testimonial spotlight', 'Share a real customer quote with a screenshot. Never invent one.', 'This message made my week.'],
  // Bonus
  ['Bonus · Reflect', 'Monthly lessons', 'What worked, what did not, what you will change next month.', '30 days of posting: 5 lessons and my real numbers.'],
  ['Bonus · Reflect', 'Repurpose your best post', 'Take your top post this month and turn it into a new format.', 'Your best carousel, now as a 45-second video.'],
];

const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');

const cards = ideas.map(([wk, title, how, ex], i) => `
  <div class="card">
    <div class="num">Day ${String(i+1).padStart(2,'0')}</div>
    <div class="wk">${esc(wk)}</div>
    <h3>${esc(title)}</h3>
    <p>${esc(how)}</p>
    <div class="ex"><b>Example hook:</b> ${esc(ex)}</div>
    <div class="check">☐ Posted</div>
  </div>`).join('');

const logo = fs.readFileSync(path.join(__dirname, '../../site/assets/logo-mark.svg'), 'utf8');

const html = `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Space+Grotesk:wght@600;700&display=swap" rel="stylesheet">
<style>
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
body { margin:0; font-family: Inter, Arial, sans-serif; color:#0F172A; background:#FFF8F1; }
h1,h2,h3 { font-family: 'Space Grotesk', Arial, sans-serif; margin:0; }
.page { width:210mm; min-height:297mm; padding:18mm; page-break-after:always; position:relative; }
.cover { background:#0F172A; color:#FFF8F1; display:flex; flex-direction:column; justify-content:space-between; }
.logo svg { width:56px; height:56px; }
.cover h1 { font-size:58px; line-height:1.02; letter-spacing:-1.5px; }
.cover h1 span { color:#FF5A1F; }
.cover p { font-size:18px; color:#CBD5E1; max-width:130mm; line-height:1.5; }
.cover .foot { font-size:13px; color:#94A3B8; }
.intro h2 { font-size:32px; margin-bottom:6mm; }
.intro p, .intro li { font-size:14px; line-height:1.65; color:#475569; }
.intro li { margin-bottom:2mm; }
.intro .box { background:#fff; border:1px solid #E7E0D8; border-left:5px solid #FF5A1F; border-radius:10px; padding:6mm; margin-top:6mm; }
.grid { display:grid; grid-template-columns:1fr 1fr; gap:5mm; }
.card { background:#fff; border:1px solid #E7E0D8; border-radius:12px; padding:5mm; break-inside:avoid; height:56mm; display:flex; flex-direction:column; }
.num { font-family:'Space Grotesk'; font-weight:700; color:#FF5A1F; font-size:13px; }
.wk { font-size:10px; text-transform:uppercase; letter-spacing:1px; color:#94A3B8; margin:1mm 0 2mm; }
.card h3 { font-size:17px; margin-bottom:2mm; }
.card p { font-size:11.5px; line-height:1.5; color:#475569; margin:0 0 2mm; }
.ex { font-size:11px; background:#FFF8F1; border-radius:6px; padding:2mm 3mm; color:#0F172A; }
.check { margin-top:auto; font-size:11px; color:#94A3B8; }
.cta { background:#0F172A; color:#FFF8F1; }
.cta h2 { font-size:38px; margin:20mm 0 6mm; }
.cta h2 span { color:#FF5A1F; }
.cta p { color:#CBD5E1; font-size:15px; line-height:1.6; max-width:150mm; }
.cta .btn { display:inline-block; margin-top:8mm; background:#FF5A1F; color:#fff; padding:4mm 8mm; border-radius:10px; font-weight:600; text-decoration:none; }
.pf { position:absolute; bottom:8mm; left:18mm; right:18mm; font-size:10px; color:#94A3B8; display:flex; justify-content:space-between; }
</style></head><body>

<section class="page cover">
  <div class="logo">${logo}</div>
  <div>
    <h1>30 Content Ideas<br>in <span>30 Days</span></h1>
    <p style="margin-top:8mm">A done-for-you posting plan for freelancers, creators and small businesses. One idea a day. A hook to start with. Zero blank-page stress.</p>
  </div>
  <div class="foot">LAUNCHWISE · Launch smarter. Grow faster.</div>
</section>

<section class="page intro">
  <h2>How to use this plan</h2>
  <p>Most people quit posting because they run out of ideas, not time. This plan removes the thinking. Each day has a content type, a short explanation, and an example hook you can adapt.</p>
  <ol>
    <li><b>Batch it.</b> Block 90 minutes each Sunday and draft the next 7 posts.</li>
    <li><b>Make it yours.</b> Replace every example with your own story, niche and numbers.</li>
    <li><b>One idea, three formats.</b> Each idea works as a text post, a carousel, or a 30–60 second video.</li>
    <li><b>Follow the flow.</b> Week 1 builds trust, week 2 teaches, week 3 starts conversations, week 4 sells. Selling works better after you have given value.</li>
    <li><b>Track it.</b> Tick the box when you post, and note which ideas got the most saves and comments. Do more of those.</li>
  </ol>
  <div class="box">
    <b>The hook formula:</b> <i>[Specific result or problem] + [timeframe or number] + [curiosity]</i><br>
    <span style="color:#475569">Example: "I sent 40 cold emails last week. 9 replied. Here's the exact template."</span>
  </div>
  <div class="pf"><span>Launchwise</span><span>2</span></div>
</section>

<section class="page"><div class="grid">${cards.split('<div class="card">').slice(1,9).map(c=>'<div class="card">'+c).join('')}</div><div class="pf"><span>Launchwise · 30 Content Ideas</span><span>3</span></div></section>
<section class="page"><div class="grid">${cards.split('<div class="card">').slice(9,17).map(c=>'<div class="card">'+c).join('')}</div><div class="pf"><span>Launchwise · 30 Content Ideas</span><span>4</span></div></section>
<section class="page"><div class="grid">${cards.split('<div class="card">').slice(17,25).map(c=>'<div class="card">'+c).join('')}</div><div class="pf"><span>Launchwise · 30 Content Ideas</span><span>5</span></div></section>
<section class="page"><div class="grid">${cards.split('<div class="card">').slice(25,31).map(c=>'<div class="card">'+c).join('')}</div><div class="pf"><span>Launchwise · 30 Content Ideas</span><span>6</span></div></section>

<section class="page cta">
  <div class="logo">${logo}</div>
  <h2>Want the whole<br>system <span>done for you?</span></h2>
  <p>The <b>Content Calendar OS</b> is a ready-to-use Notion workspace: idea bank, 90-day calendar, post templates, a repurposing tracker and an analytics dashboard. Plug in your niche and post with a plan every week.</p>
  <p>As a subscriber, use code <b style="color:#FF5A1F">LAUNCH20</b> for 20% off.</p>
  <a class="btn" href="https://launchwise.co/products/content-calendar-os.html">Get Content Calendar OS →</a>
  <div class="pf"><span>© Launchwise. Free to use for your own business. Please don't resell.</span><span>7</span></div>
</section>
</body></html>`;

(async () => {
  const out = path.join(__dirname, 'Launchwise-30-Content-Ideas.pdf');
  fs.writeFileSync(path.join(__dirname, 'source.html'), html);
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle' }).catch(() => {});
  await page.pdf({ path: out, format: 'A4', printBackground: true });
  await browser.close();
  console.log('Wrote', out);
})();

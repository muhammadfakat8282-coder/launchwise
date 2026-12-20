# Launchwise store

- `src/config.js` — domain, email, Supabase keys
- `src/products.js` — products, prices, checkout links
- `node src/build.js` — regenerates the site into `site/`
- `site/` — upload this folder to Cloudflare Pages / Netlify / Vercel (static, no server needed)
- `products/` — product source files (PDF builders)
- `brand/BRAND.md` — brand guide

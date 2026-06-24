# John Ventures Website

A professional, multi-page static website for **John Ventures** — an e-commerce enterprise specializing in smart home electronics, furniture, kitchenware, pet items, and beauty products.

**GitHub Pages ready** — no build step, no backend.

## Features

- 10 pages (home, about, products, B2B, contact, GST compliance, 3 legal pages)
- Product catalog with sidebar filters, search, and B2B pricing toggle
- 30 products with photos (bundled in repo for reliable hosting)
- Inquiry-based contact flow (Formspree)
- Mobile-responsive layout
- `.nojekyll` included for GitHub Pages

## Launch checklist

Before going live, update [`js/config.js`](js/config.js):

| Field | Action |
|-------|--------|
| `gstin` | Your real GSTIN |
| `email` | Your business email |
| `phone` | Your phone number |
| `address` | Registered office address |
| `mapsUrl` | Google Maps link to your address |
| `formspreeEndpoint` | Your [Formspree](https://formspree.io) form URL |

Replace product photos in `assets/products/` with your own images when ready (keep filenames or update `data/products.json`).

## Deploy to GitHub Pages

1. Create a repository on GitHub (e.g. `john-ventures`)

2. Push this project:

```bash
cd path/to/av
git init
git add .
git commit -m "Launch John Ventures website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/john-ventures.git
git push -u origin main
```

3. Enable GitHub Pages:
   - **Settings → Pages**
   - Source: **Deploy from a branch**
   - Branch: `main`, folder: **`/ (root)`**
   - Save

4. Site URL: `https://YOUR_USERNAME.github.io/john-ventures/`

> If your repo is named `YOUR_USERNAME.github.io`, the site runs at `https://YOUR_USERNAME.github.io/` (no subpath).

## Local preview

```bash
python -m http.server 8000
```

Open `http://localhost:8000` (optional — the product catalog also works when opening files directly).

## Project structure

```
├── index.html
├── about.html
├── products.html
├── b2b.html
├── contact.html
├── gst-compliance.html
├── legal/
├── css/
├── js/
│   ├── config.js       ← edit company details here
│   ├── main.js
│   ├── products-data.js  ← catalog (loaded on products page)
│   └── products.js
├── data/
│   └── products.json     ← edit catalog here, then sync
├── assets/
│   └── products/       ← product photos (*.jpg)
├── scripts/
│   └── download-images.ps1
└── .nojekyll
```

## Customization

### Products

Edit [`data/products.json`](data/products.json), then run `scripts/sync-products.ps1` to update the catalog. Each product needs `id`, `name`, `category`, `price`, `b2bPrice`, `moq`, `image`, `description`, `inStock`.

Categories: `smart-home`, `furniture`, `kitchenware`, `pet`, `beauty`

### Re-download placeholder photos

Product images are from [Picsum Photos](https://picsum.photos) (free stock photos for demo). To refresh:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/download-images.ps1
```

Replace with your real product photography before selling.

### Contact form

1. Sign up at [formspree.io](https://formspree.io)
2. Create a form → copy the endpoint URL
3. Paste into `formspreeEndpoint` in `js/config.js`

## Pages

| Page | Path |
|------|------|
| Home | `/index.html` |
| About | `/about.html` |
| Products | `/products.html` |
| B2B | `/b2b.html` |
| Contact | `/contact.html` |
| GST Compliance | `/gst-compliance.html` |
| Privacy | `/legal/privacy.html` |
| Terms | `/legal/terms.html` |
| Shipping & Returns | `/legal/shipping-returns.html` |

## License

© John Ventures. All rights reserved.

Product demo photos via [Picsum Photos](https://picsum.photos) — replace with your own before commercial use.

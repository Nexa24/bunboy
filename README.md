# Bun Boy Website

Modern, fast, mobile-first static site for Bun Boy (Bakery · Café · Quick Bites). Focused on conversions: footfall, calls, WhatsApp, directions, and online ordering.

## Quick Start

Open the workspace folder in VS Code, then use Live Server or any static server to preview:

- VS Code: install Live Server → right-click `index.html` → Open with Live Server
- Python (optional):

```bash
python -m http.server 8080
```

Then visit http://localhost:8080

## Structure

- `index.html`: Homepage with all sections
- `styles.css`: Design system and responsive styles
- `script.js`: Interactions (menu loader, tabs, drawer)
- `data/menu.json`: Menu data (edit to add items and prices)
- `assets/`: Logos, icons, and images (add real photos)

## What’s Included

- Sticky mobile CTA bar (Directions, Call, WhatsApp, Order)
- Hero, Why, Best Sellers, Menu, Combos, Reviews, Gallery, Location, Footer
- SEO meta + JSON-LD (LocalBusiness), OG/Twitter tags
- Fast-loading, mobile-first, minimal JS, no heavy libs

## Add Menu Prices (Required)

Update `data/menu.json` with exact prices for each item. Example:

```json
{
  "name": "Korean Butter Cream Bun",
  "price": 99
}
```

Add items under their categories. Prices display automatically.

## Online Ordering Links

Update partner URLs in the Order drawer (`index.html` → Order drawer):
- Swiggy: `https://www.swiggy.com/restaurants/...`
- Zomato: `https://www.zomato.com/...`

## Add Real Photos

Replace gallery placeholders with real food and café photos:
- `assets/hero.jpg`
- `assets/og-image.jpg`
- Add more under `assets/`

## Multiple Locations (Future-Ready)

For expansion, duplicate the location block or create a `data/locations.json` and render multiple stores via JS. Keep CTAs per-location.

## Brand & Copy

Brand story is used verbatim in footer. Instagram link prioritized in footer; add handle when ready.

## Contact

- Address: Alhind Builders, Near Medical College Road, Kovoor, Kozhikode, Kerala – 673008
- Phone: +91 75939 19000
- Hours: Open daily · Closes at 2:00 AM
- Price Range: ₹1–200 per person
- Rating: ⭐ 4.1 (396 reviews)

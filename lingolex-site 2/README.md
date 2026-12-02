# LingoLex — translation agency website

**Live site:** [lingolex.ge](https://lingolex.ge)

A multilingual business website for LingoLex, a document translation agency in Tbilisi, Georgia. On the site, clients can see the services and prices, get an instant price estimate in GEL, USD or EUR, and send their documents through an online order form.

![Home page](docs/screenshots/home.png)

## Features

- **9 pages:** home, services and languages, pricing, order form, about, contact, Privacy Policy, Terms & Conditions, and a Georgian-language landing page
- **Two languages:** English site plus a Georgian page (`ka.html`), linked with `hreflang` tags
- **Currency switcher:** prices in Georgian lari (₾), US dollars ($) or euros (€). The chosen currency is remembered between pages
- **Live price estimate** on the order form. It is based on the number of pages, the type of translation (standard or certified) and the delivery speed
- **Order form with file upload**, embedded from Tally (data stored in the EU), with a separate live price estimator next to it
- **Responsive layout:** mobile menu, fluid type and grids, tested at 375 px and 1280 px
- **Accessible markup:** semantic HTML5 landmarks, labelled form fields, `aria-*` attributes on the menu, the currency switch and the live price
- **SEO basics:** a unique title and description on every page, canonical URLs, Open Graph tags, `sitemap.xml`, `robots.txt`
- **Privacy-friendly:** no tracking cookies and no third-party fonts or scripts, so no cookie banner is needed
- **Legal pages** drafted for a Georgian individual entrepreneur, with GDPR notes for EU clients

| Pricing with currency switch | Georgian page | Order form (mobile) |
|---|---|---|
| ![Pricing](docs/screenshots/pricing.png) | ![Georgian page](docs/screenshots/georgian.png) | ![Order form on mobile](docs/screenshots/order-mobile.png) |

## Tech stack

- **HTML5, CSS3, vanilla JavaScript.** No frameworks, no build step, no dependencies
- **CSS:** custom properties (design tokens), Flexbox, CSS Grid, `clamp()` for fluid type, `:lang()` styling for Georgian script
- **JavaScript:** mobile navigation, currency switching with `localStorage`, live price calculation
- **Hosting:** Netlify, deployed automatically from this repository, HTTPS included
- **Forms:** Tally for the order form and document uploads, Netlify Forms for the contact form
- **Payments:** Flitt payment links, sent after the order is confirmed

## Project structure

```
lingolex-site/
├─ index.html        Home
├─ services.html     Services & languages
├─ pricing.html      Prices (with currency switch)
├─ order.html        Order form + price estimate
├─ about.html        About
├─ contact.html      Contact form
├─ ka.html           Georgian landing page
├─ privacy.html      Privacy Policy
├─ terms.html        Terms & Conditions
├─ thanks.html       Form confirmation page
├─ css/style.css     All styles (design tokens in :root)
├─ js/main.js        Menu, currency switch, price estimate (prices live here)
├─ img/favicon.svg
├─ sitemap.xml
├─ robots.txt
└─ docs/             Screenshots and maintenance notes
```

## Run locally

No installation needed. Open `index.html` in a browser, or start a local server for the best result:

```bash
npx serve .
# or
python3 -m http.server
```

## Changing prices

All prices are set in one place, the `PRICES` object at the top of `js/main.js`, with separate values for each currency:

```js
const PRICES = {
  GEL: { standard: 100, certified: 130, minimum: 100 },
  USD: { standard: 38,  certified: 50,  minimum: 38 },
  EUR: { standard: 35,  certified: 45,  minimum: 35 }
};
```

## Roadmap

- [x] Move the order form to Tally, which allows larger file uploads and stores data in the EU
- [ ] Automatic online payment via the Flitt hosted checkout (needs a small serverless function)
- [ ] Full Georgian translation of all pages
- [ ] Automated tests with Playwright and GitHub Actions

---

© 2026 LingoLex. All rights reserved.

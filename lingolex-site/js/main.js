// LingoLex — small site script: mobile menu, currency switch, price estimate.
// The order form itself is a Tally embed (see order.html).

// ==== PRICES ("from" prices per page) ====
// Prices are fixed per currency (not converted automatically).
// The pricing table, the Georgian page and the order form all read from here.
const PRICES = {
  GEL: { standard: 40, certified: 55, minimum: 40 },
  USD: { standard: 16, certified: 22, minimum: 16 },
  EUR: { standard: 15, certified: 20, minimum: 15 }
};
const EXPRESS_MARKUP = 0.3;   // +30% for express delivery
const DEFAULT_CURRENCY = 'GEL';

function money(amount, cur) {
  const n = Math.round(amount);
  if (cur === 'GEL') return n + ' ₾';
  if (cur === 'USD') return '$' + n;
  return '€' + n;
}

// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? '✕' : '☰';
  });
}

// Current year in footer
document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

// Currency
let currency = DEFAULT_CURRENCY;
try { const saved = localStorage.getItem('currency'); if (PRICES[saved]) currency = saved; } catch (e) {}

const form = document.querySelector('form[name="estimator"]');
const out = document.getElementById('estimate-value');

function calcEstimate() {
  if (!form || !out) return;
  const p = PRICES[currency];
  const pages = Math.max(1, parseInt(form.pages.value, 10) || 1);
  const type = form.service.value === 'certified' ? 'certified' : 'standard';
  let total = pages * p[type];
  if (form.urgency.value === 'express') total *= 1 + EXPRESS_MARKUP;
  total = Math.max(total, p.minimum);
  out.textContent = money(total, currency);
}

function applyCurrency(cur) {
  currency = cur;
  try { localStorage.setItem('currency', cur); } catch (e) {}
  document.querySelectorAll('[data-price]').forEach(el => {
    el.textContent = money(PRICES[cur][el.dataset.price], cur);
  });
  document.querySelectorAll('.currency-switch button').forEach(b => {
    b.setAttribute('aria-pressed', b.dataset.cur === cur);
  });
  calcEstimate();
}

document.querySelectorAll('.currency-switch button').forEach(b => {
  b.addEventListener('click', () => applyCurrency(b.dataset.cur));
});
if (form) {
  form.addEventListener('input', calcEstimate);
  form.addEventListener('change', calcEstimate);
}
applyCurrency(currency);

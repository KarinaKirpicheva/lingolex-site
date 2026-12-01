// LingoLex — small site script: mobile menu, currency switch, price estimate.

// ==== PRICES (example values — set your own) ====
// Prices are fixed per currency (not converted automatically).
// The pricing table, the Georgian page and the order form all read from here.
const PRICES = {
  GEL: { standard: 100, certified: 130, minimum: 100 },
  USD: { standard: 38,  certified: 50,  minimum: 38 },
  EUR: { standard: 35,  certified: 45,  minimum: 35 }
};
const EXPRESS_MARKUP = 0.5;   // +50% for express delivery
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

const form = document.querySelector('form[name="order"]');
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
  form.estimate.value = money(total, currency);
  form.currency.value = currency;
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

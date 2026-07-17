import './style.css'

let annual = false;
let currency = '$';

const curMap = {
  '$': {
    mo: 29,
    yr: 23
  },
  '€': {
    mo: 27,
    yr: 21
  },
  '£': {
    mo: 24,
    yr: 19
  }
}

const toggleBtn = document.getElementById('toggle-button');
const proPricing = document.getElementById('pro-price');
const proSavings = document.getElementById('pro-savings');
const cardCurrency = document.querySelectorAll('.card-currency');
const hdr = document.querySelector('header');
const overlay = document.querySelector('.overlay');
const modal = document.querySelector('.modal');

function renderPrice () {
  proPricing.innerHTML = `<span class="w-5 text-2xl text-ink-2">${currency}</span>${annual ? curMap[currency].yr : curMap[currency].mo}`;
  proSavings.innerHTML = `Billed ${currency + (curMap[currency].yr * 12)}/yr - save ${currency + ((curMap[currency].mo * 12) - (curMap[currency].yr * 12))}/yr`
  cardCurrency.forEach(cur => cur.innerHTML = `${currency}`);
}

function openModal () {
  modal.removeAttribute('inert');
  overlay.classList.remove('opacity-0', 'pointer-events-none');
  overlay.setAttribute('aria-hidden', 'false');
  modal.classList.remove('opacity-0', 'pointer-events-none');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.toggle('overflow-hidden');
  modal.querySelector('#close-modal').focus();
}

function closeModal () {
  modal.setAttribute('inert', '');
  overlay.classList.add('opacity-0', 'pointer-events-none');
  overlay.setAttribute('aria-hidden', 'true');
  modal.classList.add('opacity-0', 'pointer-events-none');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.toggle('overflow-hidden');
  document.getElementById('contact-sales').focus();
}

window.addEventListener('scroll', () => hdr.classList.toggle('header-scrolled', scrollY > 10), {passive:true});

toggleBtn.addEventListener('click', () => {
  annual = !annual;
  toggleBtn.setAttribute('aria-pressed', `${annual}`);
  toggleBtn.firstElementChild.classList.toggle('translate-x-4.5')
  document.querySelectorAll('#toggle-monthly, #toggle-annual').forEach(id => {
    id.classList.toggle('text-ink-1');
  })
  document.getElementById('save-pill').classList.toggle('opacity-0');
  document.getElementById('save-pill').classList.toggle('translate-y-2');
  document.getElementById('save-pill').setAttribute('aria-hidden', `${!annual}`);
  document.getElementById('pro-savings').classList.toggle('opacity-0');
  document.getElementById('pro-savings').classList.toggle('translate-y-2');
  document.getElementById('pro-savings').setAttribute('aria-hidden', `${!annual}`);
  renderPrice();
});

document.querySelectorAll('.cur-btn').forEach(curBtn => {
  curBtn.addEventListener('click', () => {
    document.querySelectorAll('.cur-btn').forEach(btn => btn.setAttribute('aria-pressed', 'false'));
    curBtn.setAttribute('aria-pressed', 'true');
    currency = curBtn.dataset.currency;
    renderPrice();
  })
});

document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', `${!open}`);
    btn.classList.toggle('text-accent');
    btn.querySelector('svg').classList.toggle('rotate-45');
    btn.querySelector('svg').classList.toggle('border-border');
    btn.querySelector('svg').classList.toggle('border-accent');
    btn.querySelector('svg').classList.toggle('bg-accent/10');
    btn.parentElement.querySelector('.faq-answer').classList.toggle('max-h-0');
    btn.parentElement.querySelector('.faq-answer').classList.toggle('max-h-56');
  })
})

document.querySelector('#contact-sales').addEventListener('click', openModal);
overlay.addEventListener('click', e => {
  if (e.target===overlay) closeModal();
})
modal.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); return; }
  if (e.key !== 'Tab') return;
  const fs = [...modal.querySelectorAll('button,input,select,textarea,[href]')];
  const first = fs[0], last = fs[fs.length - 1];
  if (e.shiftKey) { if (document.activeElement === first) { e.preventDefault(); last.focus(); } }
  else { if (document.activeElement === last) { e.preventDefault(); first.focus(); } }
})
document.getElementById('close-modal').addEventListener('click', closeModal);

document.querySelector('.submit-btn').addEventListener('click', e => e.preventDefault());

renderPrice();
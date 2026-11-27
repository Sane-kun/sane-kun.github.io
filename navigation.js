const header = document.querySelector('.topbar');
const button = document.querySelector('.nav-toggle');
const links = Array.from(document.querySelectorAll('.nav-links a'));
const sections = links.map(link => document.querySelector(link.hash));
const mobile = window.matchMedia('(max-width: 850px)');
let chosen = location.hash;
let frame = 0;

function setMenu(open) {
  button.setAttribute('aria-expanded', String(open));
  button.setAttribute('aria-label', open ? 'Hide sections' : 'Show sections');
}

function markActive(link) {
  for (const item of links) {
    if (item === link) item.setAttribute('aria-current', 'location');
    else item.removeAttribute('aria-current');
  }
}

function updateActive() {
  frame = 0;
  const top = header.getBoundingClientRect().bottom;
  const nearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const selected = links.find(link => link.hash === chosen);
  if (nearBottom && selected) {
    const bounds = document.getElementById(chosen.slice(1)).getBoundingClientRect();
    if (bounds.top >= top - 2 && bounds.top < window.innerHeight) {
      markActive(selected);
      return;
    }
  }
  let current = 0;
  for (let index = 1; index < sections.length; index += 1) {
    if (sections[index].getBoundingClientRect().top > top + 21) break;
    current = index;
  }
  markActive(nearBottom ? links[links.length - 1] : links[current]);
}

function scheduleUpdate() {
  if (!frame) frame = requestAnimationFrame(updateActive);
}

button.addEventListener('click', () => setMenu(button.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    button.focus();
  }
});
header.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  chosen = link.hash;
  setMenu(false);
  document.getElementById(chosen.slice(1))?.focus({ preventScroll: true });
  scheduleUpdate();
});
window.addEventListener('hashchange', () => {
  chosen = location.hash;
  scheduleUpdate();
});
window.addEventListener('scroll', scheduleUpdate, { passive: true });
window.addEventListener('resize', scheduleUpdate);
window.addEventListener('load', scheduleUpdate);
mobile.addEventListener('change', () => setMenu(false));
document.documentElement.classList.add('menu-ready');
updateActive();

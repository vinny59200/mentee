'use strict';

const steps = [...document.querySelectorAll('#steps > li')];
const meter = document.querySelector('#meter');
const statusText = document.querySelector('#status');
const notice = document.querySelector('#notice');
const stepKey = step => 'mentee:v1:' + step.id;
let timer;

function notify(message) {
  clearTimeout(timer);
  notice.textContent = message;
  notice.classList.add('visible');
  timer = setTimeout(() => notice.classList.remove('visible'), 2800);
}

function showProgress() {
  const count = steps.filter(step => step.querySelector('input').checked).length;
  statusText.textContent = count + ' of ' + steps.length + ' completed';
  [...meter.children].forEach((part, i) => part.classList.toggle('done', i < count));
  return count;
}

function restore() {
  for (const step of steps) {
    const input = step.querySelector('input');
    try {
      input.checked = localStorage.getItem(stepKey(step)) === 'done';
    } catch {
      document.querySelector('.tracker').title = 'Progress is only available on this page';
    }
    input.parentElement.dataset.tip = input.checked ? 'Mark as incomplete' : 'Mark as complete';
  }
  showProgress();
}

for (const step of steps) {
  const check = document.querySelector('#check').content.firstElementChild.cloneNode(true);
  const input = check.querySelector('input');
  input.setAttribute('aria-label', 'Completed: ' + step.querySelector('h2').textContent);
  input.addEventListener('change', () => {
    check.dataset.tip = input.checked ? 'Mark as incomplete' : 'Mark as complete';
    const count = showProgress();
    try {
      if (input.checked) localStorage.setItem(stepKey(step), 'done');
      else localStorage.removeItem(stepKey(step));
      if (count === steps.length) notify('Roadmap complete. Well done!');
      else if (count === 1 && input.checked) notify('Progress saved in this browser.');
    } catch {
      notify('Storage unavailable. Progress will be lost on reload.');
    }
  });
  step.append(check);
  meter.append(document.createElement('i'));
}

restore();
window.addEventListener('storage', restore);
window.addEventListener('pageshow', event => { if (event.persisted) restore(); });
document.querySelector('.tools').hidden = false;

document.querySelector('.share').addEventListener('click', async () => {
  const url = location.href.split('#')[0];
  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, url });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    notify('Roadmap link copied!');
  } catch {
    window.prompt('Copy the roadmap link', url);
  }
});

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
document.addEventListener('click', event => {
  const target = event.target.closest('a, button, input');
  if (!target || reducedMotion.matches) return;
  const halo = document.createElement('span');
  const box = target.getBoundingClientRect();
  halo.className = 'halo';
  halo.style.left = (event.detail ? event.clientX : box.left + box.width / 2) + 'px';
  halo.style.top = (event.detail ? event.clientY : box.top + box.height / 2) + 'px';
  halo.addEventListener('animationend', () => halo.remove(), { once: true });
  document.body.append(halo);
});

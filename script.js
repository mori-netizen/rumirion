const toggle = document.querySelector('#toggle');
const menu = document.querySelector('#menu');
function showMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.onclick = () => showMenu(!menu.classList.contains('open'));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    showMenu(false);
    toggle.focus();
  }
});
matchMedia('(max-width:1080px)').onchange = () => showMenu(false);

const photos = document.querySelectorAll('.photos img');
const controls = document.querySelector('.slides');
let current = 0;
function showPhoto(index) {
  current = (index + photos.length) % photos.length;
  photos.forEach((photo, i) => {
    photo.classList.toggle('active', current === i);
    photo.setAttribute('aria-hidden', String(current !== i));
  });
  controls.querySelector('span').textContent = String(current + 1).padStart(2, '0');
  controls.style.setProperty('--progress', (current + 1) * 100 / photos.length + '%');
}
controls.querySelectorAll('button').forEach((button, i) => {
  button.onclick = () => showPhoto(current + (i ? 1 : -1));
});
showPhoto(0);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('waiting');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.reveal').forEach(element => {
    if (element.getBoundingClientRect().top >= innerHeight) {
      element.classList.add('waiting');
      observer.observe(element);
    }
  });
}

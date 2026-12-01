// Mobilmeny
const toggle = document.querySelector('.nav-toggle');
if (toggle) {
  toggle.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

// Bildekarusell i toppen
document.querySelectorAll('.hero__slides').forEach((wrap) => {
  const slides = [...wrap.querySelectorAll('img')];
  if (slides.length < 2) return;
  const dots = wrap.parentElement.querySelector('.hero__dots');
  let current = 0;
  let timer;

  const show = (i) => {
    slides[current].classList.remove('is-active');
    dots?.children[current]?.setAttribute('aria-current', 'false');
    current = (i + slides.length) % slides.length;
    slides[current].classList.add('is-active');
    dots?.children[current]?.setAttribute('aria-current', 'true');
  };
  const start = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer = setInterval(() => show(current + 1), 6000);
  };

  if (dots) {
    slides.forEach((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', `Vis bilde ${i + 1}`);
      b.setAttribute('aria-current', i === 0 ? 'true' : 'false');
      b.addEventListener('click', () => { clearInterval(timer); show(i); start(); });
      dots.appendChild(b);
    });
  }
  start();
});

// Galleri med fullskjermvisning
const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  const img = lightbox.querySelector('img');
  document.querySelectorAll('.gallery button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const thumb = btn.querySelector('img');
      img.src = thumb.src;
      img.alt = thumb.alt;
      lightbox.showModal();
    });
  });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.closest('.lightbox__close')) lightbox.close();
  });
}

// Årstall i bunnteksten
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

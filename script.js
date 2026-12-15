const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

const progress = $('#progress');
const toTop = $('#toTop');
function updateScrollUI(){
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${max > 0 ? (scrollY/max)*100 : 0}%`;
  toTop.classList.toggle('show', scrollY > 500);
}
addEventListener('scroll', updateScrollUI, {passive:true});
updateScrollUI();

const menuToggle = $('#menuToggle');
const nav = $('#nav');
menuToggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
});
$$('#nav a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded','false');
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold:.12});
$$('.reveal, .chapter').forEach(el => observer.observe(el));

const spoilerBtn = $('#spoilerBtn');
const spoilerExtra = $('#spoilerExtra');
spoilerBtn.addEventListener('click', () => {
  const willShow = spoilerExtra.hidden;
  spoilerExtra.hidden = !willShow;
  spoilerBtn.innerHTML = willShow ? 'بستن بخش تکمیلی <b>－</b>' : 'نمایش روایت کامل‌تر <b>＋</b>';
  if(willShow) spoilerExtra.scrollIntoView({behavior:'smooth', block:'center'});
});

const lightbox = $('#lightbox');
const lightboxImage = $('#lightboxImage');
function closeLightbox(){
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden','true');
  lightboxImage.src = '';
}
$$('.gallery-item').forEach(item => item.addEventListener('click', () => {
  lightboxImage.src = item.dataset.full;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden','false');
}));
$('#lightboxClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if(e.target === lightbox) closeLightbox(); });
addEventListener('keydown', e => { if(e.key === 'Escape') closeLightbox(); });
toTop.addEventListener('click', () => scrollTo({top:0, behavior:'smooth'}));

// Subtle parallax on the hero image; disabled for reduced-motion preferences.
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const heroBg = $('.hero-bg');
  addEventListener('scroll', () => {
    if(scrollY < innerHeight) heroBg.style.backgroundPosition = `center ${37 + scrollY*.025}%`;
  }, {passive:true});
}

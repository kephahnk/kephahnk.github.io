// Navigation : signale la section en cours de lecture dans le menu.
const sections = ['projets', 'parcours', 'competences', 'contact'].map(id => document.getElementById(id));
const navLinks = [...document.querySelectorAll('.nav-links a')];
let scheduled = false;

function updateNavigation() {
  let active = sections[0].id;
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= 160) active = section.id;
  }
  // La section contact est trop courte pour atteindre le haut de l'écran.
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) active = 'contact';

  navLinks.forEach(link => {
    if (link.hash === '#' + active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });

  // Aucun lien actif tant que l'on est sur l'accueil.
  if (document.getElementById('projets').getBoundingClientRect().top > innerHeight / 2) {
    navLinks.forEach(link => link.removeAttribute('aria-current'));
  }
  scheduled = false;
}

addEventListener('scroll', () => {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(updateNavigation);
  }
}, { passive: true });
updateNavigation();

// Étude de cas : toujours ouverte quand on y accède par un lien.
const caseDisclosure = document.querySelector('.case-disclosure');
document.querySelector('a[href="#drachtravel"]').addEventListener('click', () => caseDisclosure.open = true);
if (location.hash === '#drachtravel') caseDisclosure.open = true;

// Galerie DrachTravel : les miniatures choisissent la capture affichée.
const galleryButtons = document.querySelectorAll('[data-gallery-index]');
const galleryPanels = document.querySelectorAll('.gallery-panel');

galleryButtons.forEach(button => button.addEventListener('click', () => {
  const index = button.dataset.galleryIndex;
  galleryPanels.forEach((panel, i) => panel.hidden = String(i) !== index);
  galleryButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
}));

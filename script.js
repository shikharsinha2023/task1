const gallery = document.getElementById('gallery');
const filterButtons = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxBackdrop = document.getElementById('lightboxBackdrop');
const closeBtn = document.getElementById('closeBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCategory = document.getElementById('lightboxCategory');

const photoCards = Array.from(document.querySelectorAll('.photo-card'));
let activeIndex = 0;
let activeItems = photoCards;

function updateActiveItems(filter) {
  if (filter === 'all') {
    activeItems = photoCards;
  } else {
    activeItems = photoCards.filter(card => card.dataset.category === filter);
  }
}

function setActiveFilter(button) {
  filterButtons.forEach(btn => btn.classList.remove('active'));
  button.classList.add('active');
}

function openLightbox(index) {
  const card = activeItems[index];
  const image = card.querySelector('img');
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxTitle.textContent = card.querySelector('h2').textContent;
  lightboxCategory.textContent = card.dataset.category;
  activeIndex = index;
  lightbox.classList.add('active');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  lightbox.classList.remove('active');
  lightbox.setAttribute('aria-hidden', 'true');
}

function showPrevious() {
  activeIndex = (activeIndex - 1 + activeItems.length) % activeItems.length;
  openLightbox(activeIndex);
}

function showNext() {
  activeIndex = (activeIndex + 1) % activeItems.length;
  openLightbox(activeIndex);
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    setActiveFilter(button);
    updateActiveItems(filter);

    photoCards.forEach(card => {
      const category = card.dataset.category;
      card.classList.toggle('hidden', filter !== 'all' && category !== filter);
    });
  });
});

photoCards.forEach((card, index) => {
  card.addEventListener('click', () => {
    const visibleItems = activeItems;
    const currentIndex = visibleItems.indexOf(card);
    if (currentIndex !== -1) {
      openLightbox(currentIndex);
    } else {
      const allIndex = photoCards.indexOf(card);
      const filter = document.querySelector('.filter-btn.active').dataset.filter;
      updateActiveItems(filter);
      openLightbox(activeItems.findIndex(item => item === card));
    }
  });
});

closeBtn.addEventListener('click', closeLightbox);
lightboxBackdrop.addEventListener('click', closeLightbox);
prevBtn.addEventListener('click', showPrevious);
nextBtn.addEventListener('click', showNext);

window.addEventListener('keydown', event => {
  if (!lightbox.classList.contains('active')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') showPrevious();
  if (event.key === 'ArrowRight') showNext();
});

// Initialize with default filter active
updateActiveItems('all');

const links = document.querySelectorAll('.nav-links a, .hero-actions a');

links.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;

    window.scrollTo({
      top: target.offsetTop - 24,
      behavior: 'smooth'
    });
  });
});

const cards = document.querySelectorAll('.glass-card');

const revealOnScroll = () => {
  cards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      card.classList.add('reveal-visible');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalClose = document.getElementById('imageModalClose');
const modalBackdrop = document.getElementById('imageModalBackdrop');
const galleryModal = document.getElementById('galleryModal');
const galleryModalClose = document.getElementById('galleryModalClose');
const galleryModalBackdrop = document.getElementById('galleryModalBackdrop');

const openGallery = () => {
  if (!galleryModal) return;
  galleryModal.classList.add('visible');
  document.body.style.overflow = 'hidden';
};

const closeGallery = () => {
  if (!galleryModal) return;
  galleryModal.classList.remove('visible');
  if (!modal.classList.contains('visible')) {
    document.body.style.overflow = '';
  }
};

const openImage = (src, alt) => {
  if (!modal || !modalImage) return;
  modalImage.src = src;
  modalImage.alt = alt || 'Expanded image';
  modal.classList.add('visible');
};

const closeModal = () => {
  if (!modal || !modalImage) return;
  modal.classList.remove('visible');
  if (!galleryModal.classList.contains('visible')) {
    document.body.style.overflow = '';
  }
  modalImage.src = '';
  modalImage.alt = '';
};

document.querySelectorAll('.gallery-trigger').forEach((trigger) => {
  trigger.addEventListener('click', openGallery);
});

document.querySelectorAll('.gallery-button').forEach((button) => {
  const img = button.querySelector('img');
  if (!img) return;
  button.addEventListener('click', () => openImage(img.src, img.alt));
});

if (galleryModalClose) {
  galleryModalClose.addEventListener('click', closeGallery);
}

if (galleryModalBackdrop) {
  galleryModalBackdrop.addEventListener('click', closeGallery);
}

if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

if (modalBackdrop) {
  modalBackdrop.addEventListener('click', closeModal);
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (modal && modal.classList.contains('visible')) {
      closeModal();
    } else {
      closeGallery();
    }
  }
});

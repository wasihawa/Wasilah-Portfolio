const images = document.querySelectorAll('.gallery-item img, .lab-card img, .work-card img, .cert-card img');
const lightbox = document.createElement('div');
lightbox.id = 'lightbox';
lightbox.innerHTML = '<img src="" alt="Full view">';
document.body.appendChild(lightbox);

const lightboxImg = lightbox.querySelector('img');

images.forEach(img => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightbox.style.display = 'flex';
  });
});

lightbox.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

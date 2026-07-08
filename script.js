const banner = document.getElementById('disclaimer-banner');
const closeButton = document.getElementById('banner-close-btn');

closeButton.addEventListener('click', function() {
  banner.style.display = 'none';
});

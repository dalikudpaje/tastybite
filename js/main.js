// Smooth scroll active link highlight
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function () {
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});

// Lightbox modal image
const galleryImgs = document.querySelectorAll('.gallery-img');
const lightboxImage = document.getElementById('lightboxImage');
galleryImgs.forEach(img => {
  img.addEventListener('click', () => {
    lightboxImage.src = img.src;
  });
});

// Contact form validation
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');
  if (!name.value || !email.value || !message.value) {
    alert('Please fill all fields.');
  } else if (message.value.length < 10) {
    alert('Message must be at least 10 characters long.');
  } else {
    alert('Form submitted successfully!');
    e.target.reset();
  }
});

// Today's Special badge
const specials = ["Grilled Chicken", "Pasta Delight", "Veg Supreme Pizza"];
const today = new Date().getDay();
document.getElementById('todaySpecial').textContent = `Today's Special: ${specials[today % specials.length]}`;

// Dark mode toggle
const toggle = document.getElementById('darkModeToggle');

// Apply saved theme on load
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark-mode');
  toggle.textContent = '☀️ Light Mode';
} else {
  toggle.textContent = '🌙 Dark Mode';
}

toggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    toggle.textContent = '☀️ Light Mode';
    localStorage.setItem('theme', 'dark');
  } else {
    toggle.textContent = '🌙 Dark Mode';
    localStorage.setItem('theme', 'light');
  }
});


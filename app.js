// Demo front-end. Do not enter sample prices here as live market data.
document.getElementById('year').textContent = new Date().getFullYear();
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Price fields intentionally remain blank until a verified data source is configured.
document.getElementById('gold999').textContent = 'Belum tersedia';
document.getElementById('gold916').textContent = 'Belum tersedia';

// Dealer WhatsApp contact configured: +60 11-6299 0786.

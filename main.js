// Fade-in animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('fade-in');
  });
});

document.querySelectorAll('.glass').forEach(section => observer.observe(section));

// Theme switch
const toggle = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'light') document.body.classList.add('light');

toggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  localStorage.setItem('theme', document.body.classList.contains('light') ? 'light' : 'dark');
  toggle.textContent = document.body.classList.contains('light') ? '🌞' : '🌙';
});

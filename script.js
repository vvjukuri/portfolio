const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme) {
  root.setAttribute('data-theme', savedTheme);
  themeToggle.textContent = savedTheme === 'dark' ? '☼' : '☀︎';
}

themeToggle?.addEventListener('click', () => {
  const currentTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', currentTheme);
  localStorage.setItem('portfolio-theme', currentTheme);
  themeToggle.textContent = currentTheme === 'dark' ? '☼' : '☀︎';
});

const copyEmailButton = document.getElementById('copyEmail');
copyEmailButton?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('vvjukuri@gmail.com');
    copyEmailButton.textContent = 'Copied!';
    setTimeout(() => {
      copyEmailButton.textContent = 'Copy email';
    }, 1600);
  } catch {
    copyEmailButton.textContent = 'Copy failed';
  }
});

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm?.addEventListener('submit', (event) => {
  const formAction = contactForm.getAttribute('action') || '';
  if (formAction.includes('your-form-id')) {
    event.preventDefault();
    const name = contactForm.elements.namedItem('name')?.value?.trim() || 'there';
    const message = contactForm.elements.namedItem('message')?.value?.trim() || '';
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(message || 'Hello, I found your portfolio and would like to connect.');
    window.location.href = `mailto:vvjukuri@gmail.com?subject=${subject}&body=${body}`;
    formStatus.textContent = 'Opening your email app…';
  }
});

const sections = document.querySelectorAll('main section');
const navLinks = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          const target = link.getAttribute('href')?.replace('#', '');
          link.classList.toggle('active', target === entry.target.id);
        });
      }
    });
  },
  { threshold: 0.35 }
);

sections.forEach((section) => observer.observe(section));

/* ============================================
   AngkorLearn - Main JavaScript
   Handles: Dark Mode, Mobile Nav, Scroll
   Animations, FAQ, Form, Scroll-to-Top
   ============================================ */

// ---- Dark Mode ----------------------------------------
const toggleBtn = document.getElementById('darkToggle');
const body = document.body;

// Load saved preference
if (localStorage.getItem('theme') === 'dark') {
  body.classList.add('dark');
  if (toggleBtn) toggleBtn.textContent = '☀️';
}

if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark');
    const isDark = body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    toggleBtn.textContent = isDark ? '☀️' : '🌙';
  });
}

// ---- Mobile Navigation --------------------------------
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobile-menu');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    // Animate hamburger icon
    menuBtn.innerHTML = mobileMenu.classList.contains('open') ? '✕' : '☰';
  });
}

// ---- Highlight Active Nav Link ------------------------
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

// ---- Scroll Reveal Animation -------------------------
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));

// ---- Scroll-to-Top Button ----------------------------
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    scrollTopBtn?.classList.add('show');
  } else {
    scrollTopBtn?.classList.remove('show');
  }
});

scrollTopBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- FAQ Accordion -----------------------------------
document.querySelectorAll('.faq-question').forEach(question => {
  question.addEventListener('click', () => {
    const item = question.closest('.faq-item');
    const isOpen = item.classList.contains('open');

    // Close all open items
    document.querySelectorAll('.faq-item.open').forEach(open => {
      open.classList.remove('open');
    });

    // Toggle current
    if (!isOpen) item.classList.add('open');
  });
});

// ---- Contact Form ------------------------------------
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Simple validation
    const name = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const message = document.getElementById('message')?.value.trim();

    if (!name || !email || !message) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    // Simulate success
    showToast('Message sent! We\'ll reply within 24 hours. 🎉');
    contactForm.reset();
  });
}

function showToast(message, type = 'success') {
  if (!toast) return;
  toast.textContent = message;
  toast.style.background = type === 'error' ? '#dc2626' : '#0D6B5E';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// ---- Animate Stats Counter ---------------------------
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start).toLocaleString();
    }
  }, 16);
}

// Trigger counters when stats section is visible
const statsSection = document.getElementById('stats-section');
if (statsSection) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('[data-count]').forEach(el => {
          animateCounter(el, parseInt(el.dataset.count));
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  statsObserver.observe(statsSection);
}

// ---- Course Filter (courses.html) --------------------
const filterBtns = document.querySelectorAll('.filter-btn');
const courseCards = document.querySelectorAll('.course-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button style
    filterBtns.forEach(b => {
      b.style.background = '';
      b.style.color = '';
      b.classList.remove('active-filter');
    });
    btn.style.background = 'var(--saffron)';
    btn.style.color = '#fff';
    btn.classList.add('active-filter');

    const filter = btn.dataset.filter;

    courseCards.forEach(card => {
      const category = card.dataset.category;
      if (filter === 'all' || category === filter) {
        card.style.display = 'block';
        card.style.animation = 'fadeIn 0.3s ease';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ---- Search Filter (blog.html) -----------------------
const searchInput = document.getElementById('blogSearch');
const blogCards = document.querySelectorAll('.blog-card');

if (searchInput) {
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    blogCards.forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(query) ? 'block' : 'none';
    });
  });
}

// ---- Navbar Scroll Shadow ----------------------------
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    if (window.scrollY > 10) {
      navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  }
});

// ---- Simple Tab Switcher (for contact page) ----------
document.querySelectorAll('[data-tab-trigger]').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const tabName = trigger.dataset.tabTrigger;
    document.querySelectorAll('[data-tab-trigger]').forEach(t => {
      t.style.background = '';
      t.style.color = '';
    });
    trigger.style.background = 'var(--saffron)';
    trigger.style.color = '#fff';

    document.querySelectorAll('[data-tab]').forEach(tab => {
      tab.style.display = tab.dataset.tab === tabName ? 'block' : 'none';
    });
  });
});
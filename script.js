/**
 * MEHREEN TRAININGWALI — PERSONAL BRAND & MTOS FLAGSHIP PORTFOLIO
 * Vanilla JavaScript (No frameworks, pure standard JS for GitHub Pages)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Copyright Year in Footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Sticky Navbar & Active Section Tracking
  const navbar = document.getElementById('mainNavbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function handleNavbarScroll() {
    if (window.scrollY > 30) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    // Determine current active section
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  // 3. Mobile Navigation Drawer Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      mobileToggle.classList.toggle('is-active', isOpen);
      mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        mobileToggle.classList.remove('is-active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. Smooth Anchor Scrolling with Navbar Height Offset
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || !href) return;
      
      const targetElement = document.querySelector(href);
      if (targetElement) {
        e.preventDefault();
        const navHeight = navbar ? navbar.offsetHeight : 70;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // 5. Back to Top Button
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 6. Selected Work / Projects Filter System
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const selectedCategory = btn.getAttribute('data-filter') || 'all';

      projectCards.forEach(card => {
        const cardCategories = (card.getAttribute('data-category') || '').toLowerCase().split(' ');
        
        if (selectedCategory === 'all' || cardCategories.includes(selectedCategory.toLowerCase())) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // 7. Lightbox Modal for Projects & Gallery
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxMedia');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(title, desc, imgSrc) {
    if (!lightbox) return;
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxDesc) lightboxDesc.textContent = desc;
    if (lightboxImg && imgSrc) {
      lightboxImg.src = imgSrc;
      lightboxImg.alt = title;
    }
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });

  // Attach Lightbox Triggers on Gallery Items
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const title = item.getAttribute('data-title') || 'Student Project';
      const desc = item.getAttribute('data-desc') || 'Hands-on AI and digital creativity work at MTOS.';
      const img = item.querySelector('img');
      const imgSrc = img ? img.src : 'assets/mehreen-portrait-placeholder.svg';
      openLightbox(title, desc, imgSrc);
    });
  });

  // Attach Lightbox Triggers on Project Cards ("View Project")
  const projectViewBtns = document.querySelectorAll('.project-view-btn');
  projectViewBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = btn.closest('.project-card');
      if (!card) return;
      const title = card.querySelector('.project-title')?.textContent || 'Selected Project';
      const desc = card.querySelector('.project-desc')?.textContent || '';
      const img = card.querySelector('.project-thumb-img');
      const imgSrc = img ? img.src : '';
      openLightbox(title, desc, imgSrc);
    });
  });

  // 8. Interactive Photo Previewer (Safe guard)
  const photoInput = document.getElementById('portraitUploadInput');
  const photoTrigger = document.getElementById('photoReplaceTrigger');

  if (photoTrigger && photoInput) {
    photoTrigger.addEventListener('click', () => {
      photoInput.click();
    });
  }

  // 9. Contact Form Simulation & Feedback
  const contactForm = document.getElementById('contactForm');
  const contactAlert = document.getElementById('formFeedbackAlert');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName')?.value.trim();
      const email = document.getElementById('contactEmail')?.value.trim();
      const message = document.getElementById('contactMessage')?.value.trim();

      if (!name || !email || !message) {
        alert('Please fill out all required fields.');
        return;
      }

      // Success Feedback Alert
      if (contactAlert) {
        contactAlert.textContent = `Thank you, ${name}! Your message has been prepared. On GitHub Pages, connect Formspree or Web3Forms to receive emails directly.`;
        contactAlert.classList.add('success');
        contactForm.reset();

        setTimeout(() => {
          contactAlert.classList.remove('success');
        }, 8000);
      }
    });
  }

  // 10. Scroll Reveal Animations (Intersection Observer)
  const revealElements = document.querySelectorAll('.fade-in-up');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  // 11. Subtle Mouse Parallax on Hero Visual (Respects prefers-reduced-motion)
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroVisual = document.querySelector('.hero-visual-wrapper');

  if (!isReducedMotion && heroVisual) {
    window.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const xPercent = (clientX / window.innerWidth - 0.5) * 16;
      const yPercent = (clientY / window.innerHeight - 0.5) * 16;
      heroVisual.style.transform = `translate3d(${xPercent}px, ${yPercent}px, 0)`;
    }, { passive: true });
  }
});

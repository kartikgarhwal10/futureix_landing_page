document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. MOBILE MENU TOGGLE
  // ==========================================
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-links-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      menuToggle.classList.toggle('active');
    });

    // Close menu when clicking links
    document.querySelectorAll('#nav-links-menu a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
      });
    });
  }

  // ==========================================
  // 2. HEADER SCROLL EFFECT & PROGRESS BAR
  // ==========================================
  const header = document.getElementById('main-header');
  const progress = document.getElementById('scroll-progress-bar');

  window.addEventListener('scroll', () => {
    // Header shadow/blur on scroll
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll progress bar calculation
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (windowHeight > 0) {
      const scrollPercent = (window.scrollY / windowHeight) * 100;
      progress.style.width = `${scrollPercent}%`;
    }
  });

  // ==========================================
  // 3. CUSTOM GLOWING CURSOR FOLLOWER
  // ==========================================
  const cursor = document.getElementById('cursor');
  let cursorX = 0, cursorY = 0;
  let targetX = 0, targetY = 0;
  const speed = 0.15; // Smooth interpolation speed

  document.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
  });

  function animateCursor() {
    cursorX += (targetX - cursorX) * speed;
    cursorY += (targetY - cursorY) * speed;
    if (cursor) {
      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;
    }
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Highlight cursor on hoverable elements
  const hoverElements = document.querySelectorAll('a, button, .glass-card, .faq-header, .slider-btn, .filter-btn, input, select, textarea');
  hoverElements.forEach(elem => {
    elem.addEventListener('mouseenter', () => {
      cursor.classList.add('custom-cursor-hover');
    });
    elem.addEventListener('mouseleave', () => {
      cursor.classList.remove('custom-cursor-hover');
    });
  });

  // ==========================================
  // 4. AMBIENT PARTICLES (HTML CANVAS)
  // ==========================================
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let particlesArray = [];
  const numberOfParticles = 50;

  // Set canvas size matching the hero section height
  function resizeCanvas() {
    const heroSection = document.getElementById('hero');
    canvas.width = heroSection.clientWidth;
    canvas.height = heroSection.clientHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2.5 + 0.5;
      this.speedX = Math.random() * 0.4 - 0.2;
      this.speedY = Math.random() * 0.4 - 0.2;
      this.opacity = Math.random() * 0.5 + 0.2;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Reset coordinates if particles run outside borders
      if (this.x < 0 || this.x > canvas.width) this.speedX = -this.speedX;
      if (this.y < 0 || this.y > canvas.height) this.speedY = -this.speedY;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(6, 182, 212, ${this.opacity})`; // Cyan glow
      ctx.fill();
    }
  }

  function initParticles() {
    particlesArray = [];
    for (let i = 0; i < numberOfParticles; i++) {
      particlesArray.push(new Particle());
    }
  }
  initParticles();

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw();
    }
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // ==========================================
  // 5. RADIAL SPOTLIGHT GLOW ON CARDS
  // ==========================================
  const cards = document.querySelectorAll('.glass-card, .why-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      
      // Inject inline styling for radial glow
      card.style.background = `radial-gradient(400px circle at ${x}px ${y}px, rgba(124, 58, 237, 0.08), transparent 45%), var(--glass-bg)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.background = 'var(--glass-bg)';
    });
  });

  // ==========================================
  // 6. SCROLL-TRIGGERED STATS COUNTER ANIMATION
  // ==========================================
  const counters = document.querySelectorAll('.counter');
  const countSpeed = 200; // The higher, the slower

  const animateCounters = (counter) => {
    const target = +counter.getAttribute('data-target');
    const suffix = counter.getAttribute('data-suffix') || '';
    const updateCount = () => {
      const count = +counter.innerText.replace(/[^\d]/g, '');
      const inc = target / countSpeed;

      if (count < target) {
        counter.innerText = Math.ceil(count + inc) + suffix;
        setTimeout(updateCount, 1);
      } else {
        counter.innerText = target + suffix;
      }
    };
    updateCount();
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  // ==========================================
  // 7. META ADS INTERACTIVE METRICS SELECTOR
  // ==========================================
  const tabs = document.querySelectorAll('.metric-tab');
  const clientTitle = document.getElementById('dashboard-client-title');
  const spendVal = document.getElementById('metric-val-spend');
  const leadsVal = document.getElementById('metric-val-leads');
  const cplVal = document.getElementById('metric-val-cpl');
  const statusVal = document.getElementById('metric-val-status');
  
  const spendLbl = document.getElementById('metric-lbl-spend');
  const leadsLbl = document.getElementById('metric-lbl-leads');
  const cplLbl = document.getElementById('metric-lbl-cpl');
  const statusLbl = document.getElementById('metric-lbl-status');

  const tableHeaders = document.getElementById('table-headers');
  const tableBody = document.getElementById('campaigns-table-body');

  const accountData = {
    ormize: {
      title: "Meta Ads Manager - Ormize Ads ac...",
      lbls: { spend: "Total Amount Spent", leads: "Messaging Conversations", cpl: "Avg. Cost Per Conversation", status: "Active Campaigns" },
      kpis: { spend: "₹885,000.00", leads: "6,955", cpl: "₹7.07", status: "1 Active" },
      cols: ["Status", "Campaign", "Results", "Cost Per Result", "Spent"],
      campaigns: [
        { name: "amarjit - Copy", subtitle: "Active • Leads", status: "active", results: "4,505", label: "Messaging conversations started", cpr: "₹7.00", spent: "₹31,535.00", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=80" },
        { name: "amarjit", subtitle: "Off • Leads", status: "off", results: "2,450", label: "Messaging conversations started", cpr: "₹7.20", spent: "₹17,640.00", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=80" }
      ]
    },
    "my-first-ad": {
      title: "Meta Ads Manager - My first Ad",
      lbls: { spend: "Total Amount Spent", leads: "Calls Placed", cpl: "Avg. Cost Per Call", status: "Active Campaigns" },
      kpis: { spend: "₹2,023.02", leads: "487", cpl: "₹4.15", status: "1 Active" },
      cols: ["Status", "Campaign", "Results", "Cost Per Result", "Spent"],
      campaigns: [
        { name: "People Married Ads 4", subtitle: "Active • Engagement", status: "active", results: "188", label: "Calls placed", cpr: "₹4.45", spent: "₹836.68", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=80&h=80&q=80" },
        { name: "People Married Ads 2", subtitle: "Off • Engagement", status: "off", results: "228", label: "Calls placed", cpr: "₹3.72", spent: "₹847.46", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=80&h=80&q=80" },
        { name: "People Married Ads Z - Copy", subtitle: "Off • Engagement", status: "off", results: "71", label: "Calls placed", cpr: "₹4.77", spent: "₹338.88", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=80&h=80&q=80" }
      ]
    },
    arya: {
      title: "Meta Ads Manager - Arya Agrawal",
      lbls: { spend: "Total Amount Spent", leads: "Messaging Conversations", cpl: "Avg. Cost Per Result", status: "Active Campaigns" },
      kpis: { spend: "₹5,051.34", leads: "366", cpl: "₹13.80", status: "0 Active" },
      cols: ["Status", "Campaign", "Results", "Cost Per Result", "Spent"],
      campaigns: [
        { name: "@ Ads For Sofa Set Bussiness Pune - By", subtitle: "Off • Engagement", status: "off", results: "36", label: "Messaging conversations started", cpr: "₹15.72", spent: "₹565.74", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=80&h=80&q=80" },
        { name: "@ Ads For Sofa Set Bussiness Pune - Brands", subtitle: "Off • Engagement", status: "off", results: "289", label: "Messaging conversations started", cpr: "₹13.32", spent: "₹3,850.00", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=80&h=80&q=80" },
        { name: "@ Ads For Sofa Set Bussiness Pune - Brand", subtitle: "Off • Engagement", status: "off", results: "41", label: "Messaging conversations started", cpr: "₹15.50", spent: "₹635.60", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=80&h=80&q=80" }
      ]
    },
    desktop: {
      title: "Facebook Ads Manager - RESHMA X DMA DIGITA...",
      lbls: { spend: "Total Amount Spent", leads: "Total Conversions", cpl: "Reach", status: "Avg. Frequency" },
      kpis: { spend: "₹7,884.67", leads: "480", cpl: "50,880", status: "1.04" },
      cols: ["Status", "Campaign", "Delivery", "Results", "Reach", "Frequency", "Cost Per Result", "Spent"],
      campaigns: [
        { name: "facebook ad", subtitle: "7-day click or 1-day view", status: "active", delivery: "Active", results: "4 Messaging conversations", reach: "3,261", frequency: "1.00", cpr: "₹46.32", spent: "₹185.27", image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=80&h=80&q=80" },
        { name: "New Akshay Ads Expert Campaign - Copy 2", subtitle: "7-day click or 1-day view", status: "active", delivery: "Active", results: "18 Website Subscribers", reach: "1,761", frequency: "1.00", cpr: "₹23.83", spent: "₹429.00", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=80&h=80&q=80" },
        { name: "New Akshay Ads Expert Campaign - Copy", subtitle: "7-day click or 1-day view", status: "active", delivery: "Active", results: "126 Website Subscribers", reach: "11,791", frequency: "1.02", cpr: "₹14.92", spent: "₹1,880.00", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=80&h=80&q=80" },
        { name: "New Akshay Ads Expert Campaign - Copy", subtitle: "7-day click or 1-day view", status: "active", delivery: "Active", results: "51 Website Subscribers", reach: "4,831", frequency: "1.01", cpr: "₹17.92", spent: "₹913.80", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=80&h=80&q=80" },
        { name: "New Akshay Ads Expert Campaign - Copy", subtitle: "7-day click or 1-day view", status: "active", delivery: "Active", results: "39 Website Subscribers", reach: "4,472", frequency: "1.01", cpr: "₹21.01", spent: "₹819.40", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=80&h=80&q=80" },
        { name: "New Akshay Ads Expert Campaign - Location - C...", subtitle: "7-day click or 1-day view", status: "active", delivery: "Active", results: "130 Website Subscribers", reach: "9,821", frequency: "1.03", cpr: "₹14.95", spent: "₹1,943.86", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=80&h=80&q=80" },
        { name: "New Akshay Ads Expert Campaign - Location", subtitle: "7-day click or 1-day view", status: "active", delivery: "Active", results: "112 Website Subscribers", reach: "16,212", frequency: "1.02", cpr: "₹15.30", spent: "₹1,713.34", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=80&h=80&q=80" }
      ]
    }
  };

  const renderTable = (accountKey) => {
    const data = accountData[accountKey];
    if (!data) return;

    // Update Client Title
    if (clientTitle) clientTitle.innerText = data.title;

    // Update Headers
    if (tableHeaders) {
      tableHeaders.innerHTML = data.cols.map(col => `<th>${col}</th>`).join('');
    }

    // Update Body Rows
    if (tableBody) {
      tableBody.innerHTML = data.campaigns.map(c => {
        if (accountKey === 'desktop') {
          return `
            <tr>
              <td data-label="Status">
                <div class="status-cell">
                  <span class="status-dot ${c.status}"></span>
                  <span class="status-label ${c.status}">${c.status === 'active' ? 'Active' : 'Off'}</span>
                </div>
              </td>
              <td class="campaign-name-cell">
                <div class="campaign-name-container">
                  <img src="${c.image}" alt="${c.name}" class="campaign-thumbnail">
                  <div class="campaign-info-text">
                    <span class="campaign-name-title">${c.name}</span>
                    <span class="campaign-name-subtitle">${c.subtitle}</span>
                  </div>
                </div>
              </td>
              <td data-label="Delivery">${c.delivery}</td>
              <td data-label="Results">${c.results}</td>
              <td data-label="Reach">${c.reach}</td>
              <td data-label="Frequency">${c.frequency}</td>
              <td data-label="Cost Per Result">${c.cpr}</td>
              <td data-label="Spent">${c.spent}</td>
            </tr>
          `;
        } else {
          return `
            <tr>
              <td data-label="Status">
                <div class="status-cell">
                  <span class="status-dot ${c.status}"></span>
                  <span class="status-label ${c.status}">${c.status === 'active' ? 'Active' : 'Off'}</span>
                </div>
              </td>
              <td class="campaign-name-cell">
                <div class="campaign-name-container">
                  <img src="${c.image}" alt="${c.name}" class="campaign-thumbnail">
                  <div class="campaign-info-text">
                    <span class="campaign-name-title">${c.name}</span>
                    <span class="campaign-name-subtitle">${c.subtitle}</span>
                  </div>
                </div>
              </td>
              <td data-label="Results">
                <div style="font-weight: 600; color: var(--text-main);">${c.results}</div>
                <div style="font-size: 0.7rem; color: var(--text-muted);">${c.label}</div>
              </td>
              <td data-label="Cost Per Result">${c.cpr}</td>
              <td data-label="Spent">${c.spent}</td>
            </tr>
          `;
        }
      }).join('');
    }
  };

  // Initial load for ormize ads
  renderTable('ormize');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const accountKey = tab.getAttribute('data-account');
      const data = accountData[accountKey];

      // Smooth fade transition for KPI cards
      const elementsToFade = [spendVal, leadsVal, cplVal, statusVal, spendLbl, leadsLbl, cplLbl, statusLbl, tableBody];
      elementsToFade.forEach(el => {
        if (el) el.style.opacity = '0';
      });
      
      setTimeout(() => {
        // Update Labels
        if (spendLbl) spendLbl.innerText = data.lbls.spend;
        if (leadsLbl) leadsLbl.innerText = data.lbls.leads;
        if (cplLbl) cplLbl.innerText = data.lbls.cpl;
        if (statusLbl) statusLbl.innerText = data.lbls.status;

        // Update KPIs
        if (spendVal) spendVal.innerText = data.kpis.spend;
        if (leadsVal) leadsVal.innerText = data.kpis.leads;
        if (cplVal) cplVal.innerText = data.kpis.cpl;
        if (statusVal) statusVal.innerText = data.kpis.status;

        // Re-render Table
        renderTable(accountKey);
        
        elementsToFade.forEach(el => {
          if (el) el.style.opacity = '1';
        });

        // Re-apply hover spotlights to new table rows
        const rows = document.querySelectorAll('.campaigns-table tbody tr');
        rows.forEach(row => {
          row.style.transition = 'background 0.3s ease';
          row.addEventListener('mousemove', (e) => {
            const rect = row.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            row.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(124, 58, 237, 0.06), transparent 50%)`;
          });
          
          row.addEventListener('mouseleave', () => {
            row.style.background = 'none';
          });
        });
      }, 200);
    });
  });

  // ==========================================
  // 8. TESTIMONIALS SLIDER
  // ==========================================
  const track = document.getElementById('testimonial-track-container');
  const slides = Array.from(track.children);
  const nextBtn = document.getElementById('next-testimonial');
  const prevBtn = document.getElementById('prev-testimonial');
  const dotsNav = document.getElementById('testimonial-dots-container');
  let currentSlideIndex = 0;

  // Create dot indicators dynamically
  slides.forEach((slide, index) => {
    const dot = document.createElement('div');
    dot.classList.add('slider-dot');
    if (index === 0) dot.classList.add('active');
    dotsNav.appendChild(dot);
  });
  
  const dots = Array.from(dotsNav.children);

  const updateSlider = (index) => {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
    currentSlideIndex = index;
  };

  nextBtn.addEventListener('click', () => {
    let nextIndex = currentSlideIndex + 1;
    if (nextIndex >= slides.length) nextIndex = 0;
    updateSlider(nextIndex);
  });

  prevBtn.addEventListener('click', () => {
    let prevIndex = currentSlideIndex - 1;
    if (prevIndex < 0) prevIndex = slides.length - 1;
    updateSlider(prevIndex);
  });

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      updateSlider(index);
    });
  });

  // Optional swipe support
  let touchStartX = 0;
  let touchEndX = 0;
  
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    if (touchStartX - touchEndX > 50) {
      nextBtn.click();
    } else if (touchEndX - touchStartX > 50) {
      prevBtn.click();
    }
  }, { passive: true });

  // ==========================================
  // 9. PORTFOLIO FILTER MECHANISM
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'block';
          setTimeout(() => card.style.opacity = '1', 50);
        } else {
          card.style.opacity = '0';
          setTimeout(() => card.style.display = 'none', 300);
        }
      });
    });
  });

  // ==========================================
  // 10. BEFORE & AFTER INTERACTIVE SLIDER
  // ==========================================
  const slider = document.getElementById('before-after-slider');
  const clipImage = document.getElementById('after-image-clip');
  const dragHandle = document.getElementById('slider-drag-handle');
  const afterImageFull = document.getElementById('after-image-full');

  // Track size matching dynamically
  function resizeSlider() {
    if (afterImageFull && slider) {
      afterImageFull.style.width = `${slider.offsetWidth}px`;
    }
  }
  resizeSlider();
  window.addEventListener('resize', resizeSlider);

  let isDragging = false;

  function updateSliderPosition(clientX) {
    const rect = slider.getBoundingClientRect();
    let x = clientX - rect.left;
    
    // Bounds clamping
    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;
    
    const percentage = (x / rect.width) * 100;
    clipImage.style.width = `${percentage}%`;
    dragHandle.style.left = `${percentage}%`;
  }

  // Mouse drag handlers
  slider.addEventListener('mousedown', (e) => {
    isDragging = true;
    updateSliderPosition(e.clientX);
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    updateSliderPosition(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  // Touch support for mobiles
  slider.addEventListener('touchstart', (e) => {
    isDragging = true;
    updateSliderPosition(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    updateSliderPosition(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });

  // ==========================================
  // 11. FAQ ACCORDION HANDLERS
  // ==========================================
  const faqHeaders = document.querySelectorAll('.faq-header');

  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const body = item.querySelector('.faq-body');
      
      // Close other active FAQ items
      document.querySelectorAll('.faq-item').forEach(faq => {
        if (faq !== item && faq.classList.contains('active')) {
          faq.classList.remove('active');
          faq.querySelector('.faq-body').style.maxHeight = '0';
        }
      });

      // Toggle current item
      if (item.classList.contains('active')) {
        item.classList.remove('active');
        body.style.maxHeight = '0';
      } else {
        item.classList.add('active');
        body.style.maxHeight = `${body.scrollHeight}px`;
      }
    });
  });

  // ==========================================
  // 12. FREE CONSULTATION BOOKING MODAL
  // ==========================================
  const bookingTriggers = document.querySelectorAll('.btn-booking-trigger');
  const bookingModal = document.getElementById('booking-modal');
  const closeBookingBtn = document.getElementById('close-booking-modal');
  const bookingForm = document.getElementById('strategy-booking-form');

  bookingTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      bookingModal.classList.add('active');
    });
  });

  const closeModal = () => {
    bookingModal.classList.remove('active');
  };

  closeBookingBtn.addEventListener('click', closeModal);
  bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) closeModal();
  });

  // Handle form submission
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('booking-name').value;
    const email = document.getElementById('booking-email').value;
    const phone = document.getElementById('booking-phone').value;
    const serviceSelect = document.getElementById('booking-service');
    const service = serviceSelect.options[serviceSelect.selectedIndex].text;

    const message = `Hi Futureix! I would like to book a Free Strategy Call. Here are my details:
- Name: ${name}
- Email: ${email}
- Phone: ${phone}
- Growth Target: ${service}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919509109332?text=${encodedMessage}`;

    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank');

    closeModal();
    bookingForm.reset();
  });

  // ==========================================
  // 13. EXIT-INTENT / LEAD MAGNET POPUP
  // ==========================================
  const exitPopup = document.getElementById('exit-intent-popup');
  const closeExitBtn = document.getElementById('close-exit-popup');
  const leadForm = document.getElementById('lead-magnet-form');
  let exitTriggered = false;

  document.addEventListener('mouseleave', (e) => {
    // Trigger when mouse moves past the top viewport boundary (i.e. heading to address bar/close window)
    if (e.clientY < 20 && !exitTriggered) {
      exitPopup.classList.add('active');
      exitTriggered = true; // Only show once per page session
    }
  });

  const closeExitPopup = () => {
    exitPopup.classList.remove('active');
  };

  closeExitBtn.addEventListener('click', closeExitPopup);
  exitPopup.addEventListener('click', (e) => {
    if (e.target === exitPopup) closeExitPopup();
  });

  leadForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('exit-email').value;

    const message = `Hi Futureix! I would like to download the Free Growth Audit Case Study.
- Email: ${email}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919509109332?text=${encodedMessage}`;

    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank');

    closeExitPopup();
    leadForm.reset();
  });

  // ==========================================
  // 14. SOCIAL PROOF NOTIFICATION TOAST
  // ==========================================
  const toast = document.getElementById('social-proof-toast');
  const toastTitle = document.getElementById('toast-title');
  const toastDesc = document.getElementById('toast-desc');
  const toastImg = document.getElementById('toast-client-img');

  const notifications = [
    { name: 'Nisha from Mumbai', text: 'Just booked a Free Strategy Call', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80' },
    { name: 'Kabir from Delhi', text: 'Downloaded the Real Estate Case Study', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80' },
    { name: 'Dr. Vivek from Bangalore', text: 'Requested a CRM AI Setup Proposal', img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=100&h=100&q=80' },
    { name: 'Pooja from Pune', text: 'Just initiated WhatsApp Chat', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80' },
    { name: 'Rohan from Hyderabad', text: 'Booked a Meta Ads Audit Call', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80' }
  ];

  let currentToastIndex = 0;

  function showSocialProof() {
    const item = notifications[currentToastIndex];
    toastTitle.innerText = item.name;
    toastDesc.innerText = item.text;
    toastImg.setAttribute('src', item.img);

    toast.classList.add('visible');

    // Hide toast after 5 seconds
    setTimeout(() => {
      toast.classList.remove('visible');
      currentToastIndex = (currentToastIndex + 1) % notifications.length;
    }, 5000);
  }

  // Trigger social proof notifications loop every 12 seconds
  setTimeout(showSocialProof, 8000);
  setInterval(showSocialProof, 15000);

  // ==========================================
  // 15. SCROLL TO TOP UTILITY
  // ==========================================
  const scrollTopBtn = document.getElementById('scroll-top-btn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});

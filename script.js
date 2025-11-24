/**
 * Dailymotion for Business - Main JavaScript
 * Handles interactions, animations, and form validation
 */

// ===================================
// UTILITY FUNCTIONS
// ===================================

const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

const throttle = (func, limit) => {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// ===================================
// DIRECTION SWITCHER
// ===================================

function switchDirection(direction) {
  const html = document.documentElement;
  const buttons = document.querySelectorAll('.direction-btn');
  
  // Update data attribute
  html.setAttribute('data-direction', direction);
  
  // Update active button
  buttons.forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  
  // Store preference
  localStorage.setItem('dm4biz-direction', direction);
  
  // Trigger any direction-specific updates
  document.dispatchEvent(new CustomEvent('directionChanged', { detail: { direction } }));
}

// Load saved direction on page load
document.addEventListener('DOMContentLoaded', () => {
  const savedDirection = localStorage.getItem('dm4biz-direction') || 'human';
  const html = document.documentElement;
  html.setAttribute('data-direction', savedDirection);
  
  const buttons = document.querySelectorAll('.direction-btn');
  buttons.forEach((btn, index) => {
    const directions = ['human', 'tech', 'video'];
    if (directions[index] === savedDirection) {
      btn.classList.add('active');
    }
  });
});

// ===================================
// NAVIGATION
// ===================================

class Navigation {
  constructor() {
    this.nav = document.querySelector('.main-nav');
    this.menuToggle = document.querySelector('.mobile-menu-toggle');
    this.navMenu = document.querySelector('.nav-menu');
    this.navLinks = document.querySelectorAll('.nav-link');
    this.lastScroll = 0;
    
    this.init();
  }
  
  init() {
    // Scroll behavior
    window.addEventListener('scroll', throttle(() => this.handleScroll(), 100));
    
    // Mobile menu toggle
    if (this.menuToggle) {
      this.menuToggle.addEventListener('click', () => this.toggleMenu());
    }
    
    // Close menu on link click
    this.navLinks.forEach(link => {
      link.addEventListener('click', () => this.closeMenu());
    });
    
    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (!this.nav.contains(e.target) && this.navMenu.classList.contains('active')) {
        this.closeMenu();
      }
    });
    
    // Smooth scroll for anchor links
    this.setupSmoothScroll();
  }
  
  handleScroll() {
    const currentScroll = window.pageYOffset;
    
    // Add scrolled class for styling
    if (currentScroll > 50) {
      this.nav.classList.add('scrolled');
    } else {
      this.nav.classList.remove('scrolled');
    }
    
    this.lastScroll = currentScroll;
  }
  
  toggleMenu() {
    this.navMenu.classList.toggle('active');
    const isExpanded = this.navMenu.classList.contains('active');
    this.menuToggle.setAttribute('aria-expanded', isExpanded);
  }
  
  closeMenu() {
    this.navMenu.classList.remove('active');
    this.menuToggle.setAttribute('aria-expanded', 'false');
  }
  
  setupSmoothScroll() {
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed nav
            window.scrollTo({
              top: offsetTop,
              behavior: 'smooth'
            });
          }
        }
      });
    });
  }
}

// ===================================
// SCROLL REVEAL ANIMATIONS
// ===================================

class ScrollReveal {
  constructor() {
    this.elements = document.querySelectorAll('.scroll-reveal');
    this.observer = null;
    this.init();
  }
  
  init() {
    // Add scroll-reveal class to elements that should animate
    this.setupElements();
    
    // Use Intersection Observer for performance
    const options = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    };
    
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Optionally unobserve after revealing
          // this.observer.unobserve(entry.target);
        }
      });
    }, options);
    
    this.elements.forEach(el => this.observer.observe(el));
  }
  
  setupElements() {
    // Auto-add scroll-reveal to key elements
    const selectors = [
      '.value-prop-card',
      '.audience-card',
      '.capability-card',
      '.stat-card',
      '.diff-card',
      '.testimonial-card',
      '.section-header'
    ];
    
    selectors.forEach(selector => {
      document.querySelectorAll(selector).forEach(el => {
        if (!el.classList.contains('scroll-reveal')) {
          el.classList.add('scroll-reveal');
        }
      });
    });
    
    // Update elements list
    this.elements = document.querySelectorAll('.scroll-reveal');
  }
}

// ===================================
// STAT COUNTER ANIMATION
// ===================================

class StatCounter {
  constructor() {
    this.counters = document.querySelectorAll('.stat-number');
    this.animated = new Set();
    this.init();
  }
  
  init() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.animated.has(entry.target)) {
          this.animateCounter(entry.target);
          this.animated.add(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    this.counters.forEach(counter => observer.observe(counter));
  }
  
  animateCounter(element) {
    const text = element.textContent;
    const target = parseInt(element.dataset.target) || this.parseNumber(text);
    const duration = 2000;
    const start = 0;
    const increment = target / (duration / 16);
    
    let current = start;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      element.textContent = this.formatNumber(current, text);
    }, 16);
  }
  
  parseNumber(text) {
    const multipliers = { 'B': 1000000000, 'M': 1000000, 'K': 1000 };
    const match = text.match(/([\d.]+)([BMK]?)/);
    if (match) {
      const num = parseFloat(match[1]);
      const mult = multipliers[match[2]] || 1;
      return num * mult;
    }
    return parseInt(text) || 0;
  }
  
  formatNumber(num, template) {
    if (template.includes('B')) {
      return (num / 1000000000).toFixed(1) + 'B+';
    } else if (template.includes('M')) {
      return Math.round(num / 1000000) + 'M+';
    } else if (template.includes('%')) {
      return Math.round(num) + '%';
    }
    return Math.round(num).toLocaleString();
  }
}

// ===================================
// FORM HANDLING
// ===================================

class FormHandler {
  constructor(formId) {
    this.form = document.getElementById(formId);
    if (this.form) {
      this.init();
    }
  }
  
  init() {
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    
    // Real-time validation
    this.form.querySelectorAll('input').forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('error')) {
          this.validateField(input);
        }
      });
    });
  }
  
  async handleSubmit(e) {
    e.preventDefault();
    
    // Validate all fields
    let isValid = true;
    this.form.querySelectorAll('input[required]').forEach(input => {
      if (!this.validateField(input)) {
        isValid = false;
      }
    });
    
    if (!isValid) {
      return;
    }
    
    // Get form data
    const formData = new FormData(this.form);
    const data = Object.fromEntries(formData.entries());
    
    // Show loading state
    const submitBtn = this.form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    
    try {
      // Simulate API call (replace with actual endpoint)
      await this.simulateApiCall(data);
      
      // Success
      this.showMessage('success', 'Thank you! We\'ll be in touch soon.');
      this.form.reset();
      
      // Track conversion
      this.trackConversion('demo_request', data);
      
    } catch (error) {
      // Error
      this.showMessage('error', 'Something went wrong. Please try again.');
      console.error('Form submission error:', error);
      
    } finally {
      // Reset button
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  }
  
  validateField(input) {
    const value = input.value.trim();
    const type = input.type;
    let isValid = true;
    let errorMessage = '';
    
    // Required check
    if (input.required && !value) {
      isValid = false;
      errorMessage = 'This field is required';
    }
    
    // Email validation
    else if (type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email';
      }
    }
    
    // Phone validation (if has value)
    else if (type === 'tel' && value) {
      const phoneRegex = /^[\d\s\-\+\(\)]+$/;
      if (!phoneRegex.test(value) || value.length < 10) {
        isValid = false;
        errorMessage = 'Please enter a valid phone number';
      }
    }
    
    // Update UI
    if (isValid) {
      input.classList.remove('error');
      this.removeError(input);
    } else {
      input.classList.add('error');
      this.showError(input, errorMessage);
    }
    
    return isValid;
  }
  
  showError(input, message) {
    this.removeError(input);
    const error = document.createElement('div');
    error.className = 'form-error';
    error.textContent = message;
    error.style.color = '#e74c3c';
    error.style.fontSize = '13px';
    error.style.marginTop = '4px';
    input.parentElement.appendChild(error);
  }
  
  removeError(input) {
    const error = input.parentElement.querySelector('.form-error');
    if (error) {
      error.remove();
    }
  }
  
  showMessage(type, text) {
    // Create message element
    const message = document.createElement('div');
    message.className = `form-message form-message--${type}`;
    message.textContent = text;
    message.style.cssText = `
      padding: 16px;
      margin-top: 16px;
      border-radius: 8px;
      text-align: center;
      font-weight: 500;
      background: ${type === 'success' ? '#d4edda' : '#f8d7da'};
      color: ${type === 'success' ? '#155724' : '#721c24'};
      border: 1px solid ${type === 'success' ? '#c3e6cb' : '#f5c6cb'};
    `;
    
    // Insert after form
    this.form.parentElement.insertBefore(message, this.form.nextSibling);
    
    // Remove after 5 seconds
    setTimeout(() => {
      message.style.opacity = '0';
      message.style.transition = 'opacity 0.3s ease';
      setTimeout(() => message.remove(), 300);
    }, 5000);
  }
  
  simulateApiCall(data) {
    // Simulate network delay
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Form submitted:', data);
        resolve();
      }, 1500);
    });
  }
  
  trackConversion(eventName, data) {
    // Google Analytics 4
    if (typeof gtag !== 'undefined') {
      gtag('event', eventName, {
        event_category: 'Form',
        event_label: 'Demo Request',
        value: 1
      });
    }
    
    // Custom tracking
    console.log('Conversion tracked:', eventName, data);
  }
}

// ===================================
// LAZY LOADING IMAGES
// ===================================

class LazyLoader {
  constructor() {
    this.images = document.querySelectorAll('img[data-src]');
    this.init();
  }
  
  init() {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.loadImage(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, {
        rootMargin: '50px'
      });
      
      this.images.forEach(img => observer.observe(img));
    } else {
      // Fallback for older browsers
      this.images.forEach(img => this.loadImage(img));
    }
  }
  
  loadImage(img) {
    const src = img.dataset.src;
    if (src) {
      img.src = src;
      img.removeAttribute('data-src');
      img.classList.add('loaded');
    }
  }
}

// ===================================
// PERFORMANCE MONITORING
// ===================================

class PerformanceMonitor {
  constructor() {
    this.init();
  }
  
  init() {
    // Check if Performance API is available
    if ('performance' in window) {
      window.addEventListener('load', () => {
        setTimeout(() => this.reportMetrics(), 0);
      });
    }
  }
  
  reportMetrics() {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    const connectTime = perfData.responseEnd - perfData.requestStart;
    const renderTime = perfData.domComplete - perfData.domLoading;
    
    console.log('Performance Metrics:', {
      pageLoadTime: `${pageLoadTime}ms`,
      connectTime: `${connectTime}ms`,
      renderTime: `${renderTime}ms`
    });
    
    // Report to analytics
    if (typeof gtag !== 'undefined') {
      gtag('event', 'timing_complete', {
        name: 'load',
        value: pageLoadTime,
        event_category: 'Performance'
      });
    }
    
    // Check Core Web Vitals
    this.checkCoreWebVitals();
  }
  
  checkCoreWebVitals() {
    // Largest Contentful Paint (LCP)
    if ('PerformanceObserver' in window) {
      try {
        const lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          console.log('LCP:', lastEntry.renderTime || lastEntry.loadTime);
        });
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
        
        // First Input Delay (FID)
        const fidObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach(entry => {
            console.log('FID:', entry.processingStart - entry.startTime);
          });
        });
        fidObserver.observe({ entryTypes: ['first-input'] });
        
        // Cumulative Layout Shift (CLS)
        let clsScore = 0;
        const clsObserver = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput) {
              clsScore += entry.value;
            }
          }
          console.log('CLS:', clsScore);
        });
        clsObserver.observe({ entryTypes: ['layout-shift'] });
        
      } catch (e) {
        console.warn('Performance monitoring not fully supported:', e);
      }
    }
  }
}

// ===================================
// ACCESSIBILITY ENHANCEMENTS
// ===================================

class AccessibilityEnhancer {
  constructor() {
    this.init();
  }
  
  init() {
    // Skip to main content link
    this.addSkipLink();
    
    // Keyboard navigation improvements
    this.enhanceKeyboardNav();
    
    // Focus trap for mobile menu
    this.setupFocusTrap();
    
    // Announce dynamic content changes
    this.setupAriaLive();
  }
  
  addSkipLink() {
    const skipLink = document.createElement('a');
    skipLink.href = '#hero';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
      position: absolute;
      top: -40px;
      left: 0;
      background: #000;
      color: #fff;
      padding: 8px 16px;
      text-decoration: none;
      z-index: 10000;
      transition: top 0.2s;
    `;
    skipLink.addEventListener('focus', () => {
      skipLink.style.top = '0';
    });
    skipLink.addEventListener('blur', () => {
      skipLink.style.top = '-40px';
    });
    document.body.insertBefore(skipLink, document.body.firstChild);
  }
  
  enhanceKeyboardNav() {
    // ESC key to close mobile menu
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const menu = document.querySelector('.nav-menu');
        if (menu && menu.classList.contains('active')) {
          const nav = new Navigation();
          nav.closeMenu();
        }
      }
    });
  }
  
  setupFocusTrap() {
    const menu = document.querySelector('.nav-menu');
    if (!menu) return;
    
    menu.addEventListener('keydown', (e) => {
      if (e.key === 'Tab' && menu.classList.contains('active')) {
        const focusableElements = menu.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey && document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    });
  }
  
  setupAriaLive() {
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    document.body.appendChild(liveRegion);
    
    // Store reference for announcements
    window.announceToScreenReader = (message) => {
      liveRegion.textContent = message;
      setTimeout(() => {
        liveRegion.textContent = '';
      }, 1000);
    };
  }
}

// ===================================
// INITIALIZATION
// ===================================

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all modules
  new Navigation();
  new ScrollReveal();
  new StatCounter();
  new FormHandler('demoForm');
  new LazyLoader();
  new PerformanceMonitor();
  new AccessibilityEnhancer();
  
  console.log('%cDailymotion for Business', 'font-size: 20px; font-weight: bold; color: #1a2332;');
  console.log('%cWebsite loaded successfully!', 'color: #52c593;');
  console.log('Performance optimization active ✓');
  console.log('Accessibility features enabled ✓');
});

// ===================================
// SERVICE WORKER REGISTRATION
// ===================================

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Uncomment when service worker is ready
    // navigator.serviceWorker.register('/sw.js')
    //   .then(reg => console.log('Service Worker registered:', reg))
    //   .catch(err => console.log('Service Worker registration failed:', err));
  });
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    Navigation,
    ScrollReveal,
    StatCounter,
    FormHandler,
    LazyLoader,
    PerformanceMonitor,
    AccessibilityEnhancer
  };
}


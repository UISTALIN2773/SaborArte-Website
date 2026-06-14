// Initialize GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  // --- Loading Screen Animation ---
  const loadingTimeline = gsap.timeline();
  loadingTimeline
    .to('.loader-circle', { 
      scale: 1.5, 
      opacity: 0, 
      stagger: 0.2, 
      duration: 0.6, 
      ease: "power2.out" 
    })
    .to('.loading-title', { 
      y: -50, 
      opacity: 0, 
      duration: 0.8, 
      ease: "power2.out" 
    }, '-=0.4')
    .to('.loading-subtitle', { 
      y: -30, 
      opacity: 0, 
      duration: 0.6, 
      ease: "power2.out" 
    }, '-=0.6')
    .to('.loading-screen', { 
      y: '-100%', 
      duration: 1, 
      ease: "power4.inOut" 
    }, '-=0.2')
    .add(() => {
      // Start hero animations after loading
      animateHero();
    });

  // --- Hero Cinematic Intro Animation ---
  function animateHero() {
    const heroTimeline = gsap.timeline();
    heroTimeline
      .from('.hero-tagline', { 
        y: 30, 
        opacity: 0, 
        duration: 1.2, 
        ease: "power4.out" 
      })
      .from('.hero-title .title-line', { 
        y: 80, 
        opacity: 0, 
        filter: 'blur(10px)',
        stagger: 0.15, 
        duration: 1.5, 
        ease: "power4.out" 
      }, '-=0.8')
      .from('.hero-subtitle', { 
        y: 40, 
        opacity: 0, 
        duration: 1, 
        ease: "power3.out" 
      }, '-=1')
      .from('.hero-buttons .cta-btn', { 
        y: 40, 
        opacity: 0, 
        stagger: 0.15, 
        duration: 0.8, 
        ease: "power2.out" 
      }, '-=0.6')
      .from('.scroll-indicator', { 
        opacity: 0, 
        y: 20, 
        duration: 0.8, 
        ease: "power2.out" 
      }, '-=0.4');
  }

  // --- Hero Video Parallax ---
  gsap.to('.hero-bg', { 
    yPercent: 40, 
    ease: "none", 
    scrollTrigger: { 
      trigger: ".hero", 
      start: "top top", 
      end: "bottom top", 
      scrub: 1 
    } 
  });

  gsap.to('.hero-overlay', { 
    opacity: 0.95, 
    ease: "none", 
    scrollTrigger: { 
      trigger: ".hero", 
      start: "top top", 
      end: "bottom top", 
      scrub: 1 
    } 
  });

  // --- Info Strip Staggered Reveal ---
  gsap.from('.info-item', { 
    y: 50, 
    opacity: 0, 
    stagger: 0.15, 
    duration: 0.9, 
    ease: "power3.out", 
    scrollTrigger: { 
      trigger: ".info-strip", 
      start: "top 85%" 
    } 
  });

  // --- Menu Section Header Cinematic Reveal ---
  gsap.from('.menu-section .section-header', { 
    y: 60, 
    opacity: 0, 
    duration: 1.4, 
    ease: "power4.out", 
    scrollTrigger: { 
      trigger: ".menu-section", 
      start: "top 80%" 
    } 
  });

  // --- Filter Tabs Reveal ---
  gsap.from('.filter-tabs .tab-btn', { 
    y: 40, 
    opacity: 0, 
    stagger: 0.1, 
    duration: 0.8, 
    ease: "power3.out", 
    scrollTrigger: { 
      trigger: ".filter-tabs", 
      start: "top 85%" 
    } 
  });

  // --- Menu Items Staggered Reveal with Parallax ---
  const menuItems = document.querySelectorAll('.menu-item');
  menuItems.forEach((item, index) => {
    gsap.from(item, { 
      y: 60, 
      opacity: 0, 
      scale: 0.9,
      duration: 1, 
      ease: "power3.out", 
      scrollTrigger: { 
        trigger: item, 
        start: "top 90%" 
      } 
    });
    
    // Item image parallax
    const itemImg = item.querySelector('.item-img');
    if (itemImg) {
      gsap.from(itemImg, { 
        scale: 1.2, 
        rotation: -5,
        opacity: 0.8, 
        duration: 1.5, 
        ease: "power2.out", 
        scrollTrigger: { 
          trigger: item, 
          start: "top 95%", 
          end: "center center", 
          scrub: 1.5 
        } 
      });
    }
  });

  // --- Gallery Section ---
  gsap.from('.gallery-section .section-header', { 
    y: 60, 
    opacity: 0, 
    duration: 1.4, 
    ease: "power4.out", 
    scrollTrigger: { 
      trigger: ".gallery-section", 
      start: "top 80%" 
    } 
  });

  // --- Gallery Items Cinematic Parallax ---
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach((item, index) => {
    gsap.from(item, { 
      scale: 1.1, 
      opacity: 0, 
      duration: 1.2, 
      ease: "power4.out", 
      scrollTrigger: { 
        trigger: item, 
        start: "top 90%" 
      } 
    });

    const yPercent = (index % 2 === 0) ? -25 : 25;
    const media = item.querySelector('img, video');
    if (media) {
      gsap.to(media, { 
        yPercent: yPercent, 
        ease: "none", 
        scrollTrigger: { 
          trigger: item, 
          start: "top bottom", 
          end: "bottom top", 
          scrub: 1.5 
        } 
      });
    }
  });

  // --- Reservations Section ---
  gsap.from('.res-text', { 
    x: -100, 
    opacity: 0, 
    duration: 1.4, 
    ease: "power4.out", 
    scrollTrigger: { 
      trigger: ".reservations", 
      start: "top 75%" 
    } 
  });

  // Features staggered reveal
  gsap.from('.res-features .feature', { 
    x: -50, 
    opacity: 0, 
    stagger: 0.15, 
    duration: 0.9, 
    ease: "power3.out", 
    scrollTrigger: { 
      trigger: ".res-features", 
      start: "top 85%" 
    } 
  });

  // Contact info staggered reveal
  gsap.from('.contact-info .contact-item', { 
    x: -40, 
    opacity: 0, 
    stagger: 0.1, 
    duration: 0.8, 
    ease: "power3.out", 
    scrollTrigger: { 
      trigger: ".contact-info", 
      start: "top 85%" 
    } 
  });

  // Reservation form reveal
  gsap.from('.res-form', { 
    x: 100, 
    opacity: 0, 
    duration: 1.4, 
    ease: "power4.out", 
    scrollTrigger: { 
      trigger: ".reservations", 
      start: "top 75%" 
    } 
  });

  // Form header reveal
  gsap.from('.form-header', { 
    y: 30, 
    opacity: 0, 
    duration: 1, 
    ease: "power3.out", 
    scrollTrigger: { 
      trigger: ".res-form", 
      start: "top 85%" 
    } 
  });

  // Form fields staggered reveal
  gsap.from('.form-group', { 
    y: 30, 
    opacity: 0, 
    stagger: 0.08, 
    duration: 0.7, 
    ease: "power3.out", 
    scrollTrigger: { 
      trigger: ".res-form", 
      start: "top 80%" 
    } 
  });

  // --- Footer Reveal ---
  gsap.from('.footer-brand', { 
    y: 50, 
    opacity: 0, 
    duration: 1, 
    ease: "power3.out", 
    scrollTrigger: { 
      trigger: "footer", 
      start: "top 85%" 
    } 
  });

  gsap.from('.footer-tagline', { 
    y: 30, 
    opacity: 0, 
    duration: 0.8, 
    ease: "power3.out", 
    scrollTrigger: { 
      trigger: "footer", 
      start: "top 80%" 
    } 
  });

  const socialLinks = document.querySelectorAll('.social-links a');
  gsap.from(socialLinks, { 
    y: 40, 
    opacity: 0, 
    rotation: -20, 
    stagger: 0.1, 
    duration: 0.8, 
    ease: "power3.out", 
    scrollTrigger: { 
      trigger: ".social-links", 
      start: "top 85%" 
    } 
  });

  gsap.from('.footer-bottom', { 
    y: 30, 
    opacity: 0, 
    duration: 0.8, 
    ease: "power3.out", 
    scrollTrigger: { 
      trigger: "footer", 
      start: "top 75%" 
    } 
  });
});
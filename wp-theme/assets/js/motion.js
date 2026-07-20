/**
 * LUXX MOTION DESIGN SYSTEM
 * 
 * Centralized animation module for the LUXX WordPress Theme.
 * Focuses on elegance, fluidity, and luxury (Apple, Cartier, Rolex style).
 * 
 * Rules: 250ms - 700ms duration, natural easings, no bounce, respects prefers-reduced-motion.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Check for prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Remove page transition overlay
    const transitionOverlay = document.querySelector('.luxx-page-transition');
    if (transitionOverlay) {
        setTimeout(() => {
            document.body.classList.add('is-loaded');
        }, 100);
    }

    if (prefersReducedMotion) {
        document.body.classList.add('reduced-motion');
        return; // Disable JS animations if reduced motion is preferred
    }

    // Register ScrollTrigger if available
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    } else {
        console.warn('GSAP or ScrollTrigger is missing.');
        return;
    }

    // Global Configuration
    const CONFIG = {
        duration: {
            fast: 0.25,
            medium: 0.5,
            slow: 0.7
        },
        ease: {
            standard: "power2.out",
            smooth: "power3.inOut",
            entrance: "power3.out"
        }
    };

    const LuxxMotion = {
        
        /**
         * Initialize all standard animations
         */
        init() {
            this.initSmoothReveal();
            this.initHeader();
            this.initHero();
            this.initParallax();
            this.initCards();
            this.initButtons();
        },

        /**
         * Scroll: Smooth Reveal for content entering viewport
         * Elements with .luxx-reveal
         */
        initSmoothReveal() {
            const revealElements = document.querySelectorAll('.luxx-reveal');
            
            revealElements.forEach(el => {
                gsap.fromTo(el, 
                    { 
                        opacity: 0, 
                        y: 30,
                        scale: 0.99
                    },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: CONFIG.duration.slow,
                        ease: CONFIG.ease.entrance,
                        scrollTrigger: {
                            trigger: el,
                            start: "top 85%",
                            toggleActions: "play none none reverse"
                        }
                    }
                );
            });
        },

        /**
         * Header: Transparent to Solid on scroll
         * Element: .site-header
         */
        initHeader() {
            const header = document.querySelector('.site-header');
            if (!header) return;

            ScrollTrigger.create({
                start: "top -50",
                onEnter: () => header.classList.add('is-scrolled'),
                onLeaveBack: () => header.classList.remove('is-scrolled'),
            });
        },

        /**
         * Hero: Sequence entrance
         * Element: .luxx-hero
         */
        initHero() {
            const hero = document.querySelector('.luxx-hero');
            if (!hero) return;

            const bgImage = hero.querySelector('.hero-bg');
            const title = hero.querySelector('.hero-title');
            const subtitle = hero.querySelector('.hero-subtitle');
            const btn = hero.querySelector('.hero-btn');

            const tl = gsap.timeline({ defaults: { ease: CONFIG.ease.entrance } });

            if (bgImage) {
                // Leve zoom inicial
                tl.fromTo(bgImage, { scale: 1.05 }, { scale: 1, duration: 1.5, ease: "power2.out" }, 0);
            }
            if (title) {
                // Fade + subida suave
                tl.fromTo(title, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: CONFIG.duration.slow }, 0.2);
            }
            if (subtitle) {
                // Fade
                tl.fromTo(subtitle, { opacity: 0 }, { opacity: 1, duration: CONFIG.duration.medium }, 0.4);
            }
            if (btn) {
                // Aparecer por último
                tl.fromTo(btn, { opacity: 0 }, { opacity: 1, duration: CONFIG.duration.medium }, 0.6);
            }
        },

        /**
         * Parallax: Very subtle movement for backgrounds
         * Elements: .luxx-parallax
         */
        initParallax() {
            const parallaxElements = document.querySelectorAll('.luxx-parallax');
            
            parallaxElements.forEach(el => {
                gsap.to(el, {
                    yPercent: 10,
                    ease: "none",
                    scrollTrigger: {
                        trigger: el.parentElement,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true
                    }
                });
            });
        },

        /**
         * Cards Entrance animation (Hover is in CSS)
         */
        initCards() {
            const cards = document.querySelectorAll('.luxx-card');
            
            cards.forEach((card, i) => {
                gsap.fromTo(card, 
                    { opacity: 0, y: 20 },
                    { 
                        opacity: 1, 
                        y: 0, 
                        duration: CONFIG.duration.medium, 
                        ease: CONFIG.ease.standard,
                        scrollTrigger: {
                            trigger: card,
                            start: "top 90%",
                        },
                        delay: (i % 3) * 0.1 // Subtle stagger for grids
                    }
                );
            });
        },

        /**
         * Button click compress effects
         */
        initButtons() {
            const buttons = document.querySelectorAll('.btn');
            
            buttons.forEach(btn => {
                btn.addEventListener('mousedown', () => {
                    gsap.to(btn, { scale: 0.96, duration: 0.1, ease: "power1.inOut" });
                });
                btn.addEventListener('mouseup', () => {
                    gsap.to(btn, { scale: 1, duration: 0.3, ease: CONFIG.ease.entrance });
                });
                btn.addEventListener('mouseleave', () => {
                    gsap.to(btn, { scale: 1, duration: 0.3, ease: CONFIG.ease.entrance });
                });
            });
        },
        
        /**
         * Triggers Mini Cart animation
         * Called externally when cart icon is clicked
         */
        openMiniCart() {
            const cart = document.querySelector('.luxx-mini-cart');
            const overlay = document.querySelector('.luxx-overlay');
            if (!cart || !overlay) return;
            
            gsap.to(overlay, { opacity: 1, display: 'block', duration: CONFIG.duration.medium, ease: "power2.out" });
            gsap.to(cart, { x: 0, duration: CONFIG.duration.slow, ease: CONFIG.ease.entrance });
        },
        
        closeMiniCart() {
            const cart = document.querySelector('.luxx-mini-cart');
            const overlay = document.querySelector('.luxx-overlay');
            if (!cart || !overlay) return;
            
            gsap.to(overlay, { opacity: 0, display: 'none', duration: CONFIG.duration.medium, ease: "power2.in" });
            gsap.to(cart, { x: '100%', duration: CONFIG.duration.medium, ease: "power2.in" });
        },
        
        /**
         * Triggers Mega Menu animation
         */
        toggleMegaMenu(isOpen) {
            const menu = document.querySelector('.luxx-mega-menu');
            if (!menu) return;
            
            if (isOpen) {
                gsap.fromTo(menu, 
                    { opacity: 0, y: -10, display: 'none' },
                    { opacity: 1, y: 0, display: 'block', duration: CONFIG.duration.medium, ease: CONFIG.ease.entrance }
                );
            } else {
                gsap.to(menu, { opacity: 0, y: -10, display: 'none', duration: CONFIG.duration.fast, ease: "power2.in" });
            }
        }
    };

    // Expose to window
    window.LuxxMotion = LuxxMotion;

    // Initialize
    LuxxMotion.init();
});

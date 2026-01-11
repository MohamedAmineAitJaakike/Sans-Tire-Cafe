/* ============================================
   SANS TITRE — Café 2D Tétouan
   JavaScript Principal - COMPLET
   ============================================ */

(function() {
    'use strict';

    // ============================================
    // CONFIGURATION
    // ============================================
    
    var CONFIG = {
        loaderDuration: 1000,
        scrollOffset: 80,
        breakpoints: {
            mobile: 480,
            tablet: 768,
            desktop: 1024
        }
    };

    var STATE = {
        currentLang: 'fr',
        isMenuOpen: false,
        isLightboxOpen: false,
        currentGalleryIndex: 0,
        isLoaded: false
    };

    // ============================================
    // UTILITAIRES
    // ============================================
    
    function throttle(func, limit) {
        var inThrottle;
        return function() {
            var args = arguments;
            var context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(function() {
                    inThrottle = false;
                }, limit);
            }
        };
    }
    
    function debounce(func, wait) {
        var timeout;
        return function() {
            var context = this;
            var args = arguments;
            clearTimeout(timeout);
            timeout = setTimeout(function() {
                func.apply(context, args);
            }, wait);
        };
    }

    function scrollToElement(selector, offset) {
        offset = offset || CONFIG.scrollOffset;
        var element = document.querySelector(selector);
        if (element) {
            var top = element.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({
                top: top,
                behavior: 'smooth'
            });
        }
    }

    // ============================================
    // INITIALISATION AU CHARGEMENT DU DOM
    // ============================================
    
    document.addEventListener('DOMContentLoaded', function() {
        console.log('🚀 SANS TITRE - Initialisation...');
        
        initLoader();
        initNavigation();
        initLanguageSwitcher();
        initMenuFilter();
        initGallery();
        initSmoothScroll();
        initScrollProgress();
        
        document.body.classList.add('app-ready');
        console.log('✅ Application prête !');
        console.log('☕ SANS TITRE — Tétouan');
    });

    // ============================================
    // LOADER
    // ============================================
    
    function initLoader() {
        var loader = document.getElementById('loader');
        if (!loader) return;

        function hideLoader() {
            if (STATE.isLoaded) return;
            STATE.isLoaded = true;

            setTimeout(function() {
                loader.classList.add('hidden');
                document.body.classList.add('loaded');
                
                // Déclencher animations d'entrée
                triggerHeroAnimations();
            }, CONFIG.loaderDuration);
        }

        window.addEventListener('load', hideLoader);
        
        // Fallback
        setTimeout(hideLoader, CONFIG.loaderDuration + 1500);
    }
    
    function triggerHeroAnimations() {
        // Animer les éléments du hero avec délai
        var heroElements = document.querySelectorAll('.reveal-hero');
        heroElements.forEach(function(el, index) {
            setTimeout(function() {
                el.classList.add('visible');
            }, 200 * index);
        });
    }

    // ============================================
    // NAVIGATION & MENU BURGER
    // ============================================
    
    function initNavigation() {
        var navbar = document.getElementById('navbar');
        var navMenu = document.getElementById('navMenu');
        var burger = document.getElementById('burger');
        var overlay = document.getElementById('mobileOverlay');
        var navLinks = document.querySelectorAll('.nav-link');

        console.log('Navigation init:', {
            navbar: !!navbar,
            navMenu: !!navMenu,
            burger: !!burger,
            overlay: !!overlay,
            links: navLinks.length
        });

        if (!burger || !navMenu) {
            console.warn('⚠️ Éléments navigation manquants');
            return;
        }

        // ===== TOGGLE MENU =====
        function openMenu() {
            STATE.isMenuOpen = true;
            burger.classList.add('active');
            navMenu.classList.add('active');
            if (overlay) overlay.classList.add('active');
            document.body.classList.add('menu-open');
            burger.setAttribute('aria-expanded', 'true');
            console.log('Menu ouvert');
        }

        function closeMenu() {
            STATE.isMenuOpen = false;
            burger.classList.remove('active');
            navMenu.classList.remove('active');
            if (overlay) overlay.classList.remove('active');
            document.body.classList.remove('menu-open');
            burger.setAttribute('aria-expanded', 'false');
            console.log('Menu fermé');
        }

        function toggleMenu() {
            if (STATE.isMenuOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        }

        // ===== ÉVÉNEMENTS =====
        
        // Burger click
        burger.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleMenu();
        });

        // Overlay click
        if (overlay) {
            overlay.addEventListener('click', function(e) {
                e.preventDefault();
                closeMenu();
            });
        }

        // Nav links click
        navLinks.forEach(function(link) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                var target = this.getAttribute('href');
                
                // Fermer menu
                closeMenu();
                
                // Scroll après fermeture
                setTimeout(function() {
                    scrollToElement(target);
                }, 350);
            });
        });

        // Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && STATE.isMenuOpen) {
                closeMenu();
            }
        });

        // Resize - fermer si on passe en desktop
        window.addEventListener('resize', debounce(function() {
            if (window.innerWidth > CONFIG.breakpoints.tablet && STATE.isMenuOpen) {
                closeMenu();
            }
        }, 250));

        // ===== SCROLL NAVBAR =====
        window.addEventListener('scroll', throttle(function() {
            var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (navbar) {
                if (scrollTop > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            }
            
            // Mettre à jour lien actif
            updateActiveNavLink();
        }, 100));
    }

    function updateActiveNavLink() {
        var sections = document.querySelectorAll('section[id]');
        var navLinks = document.querySelectorAll('.nav-link');
        var scrollPosition = window.pageYOffset + CONFIG.scrollOffset + 100;

        sections.forEach(function(section) {
            var sectionTop = section.offsetTop;
            var sectionHeight = section.offsetHeight;
            var sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(function(link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // ============================================
    // CHANGEMENT DE LANGUE
    // ============================================
    
    function initLanguageSwitcher() {
        var langButtons = document.querySelectorAll('.lang-btn');
        
        if (langButtons.length === 0) {
            console.warn('⚠️ Boutons de langue non trouvés');
            return;
        }

        console.log('Langue init:', langButtons.length, 'boutons');

        // Charger langue sauvegardée
        try {
            var savedLang = localStorage.getItem('sanstitre-lang');
            if (savedLang && savedLang !== STATE.currentLang) {
                setLanguage(savedLang);
            }
        } catch (e) {
            console.warn('localStorage indisponible');
        }

        // Événements
        langButtons.forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                var lang = this.getAttribute('data-lang');
                
                if (lang && lang !== STATE.currentLang) {
                    setLanguage(lang);
                }
            });
        });

        function setLanguage(lang) {
            STATE.currentLang = lang;
            console.log('Langue changée:', lang);

            // Mettre à jour boutons
            langButtons.forEach(function(btn) {
                if (btn.getAttribute('data-lang') === lang) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });

            // Mettre à jour textes
            var elements = document.querySelectorAll('[data-fr][data-en]');
            elements.forEach(function(el) {
                var text = el.getAttribute('data-' + lang);
                if (text) {
                    el.textContent = text;
                }
            });

            // Attribut HTML
            document.documentElement.lang = lang;

            // Sauvegarder
            try {
                localStorage.setItem('sanstitre-lang', lang);
            } catch (e) {}
        }
    }

    // ============================================
    // FILTRES DU MENU
    // ============================================
    
    function initMenuFilter() {
        var filterButtons = document.querySelectorAll('.filter-btn');
        var menuCards = document.querySelectorAll('.menu-card');

        if (filterButtons.length === 0) return;

        console.log('Menu filter init:', filterButtons.length, 'filtres,', menuCards.length, 'cartes');

        filterButtons.forEach(function(btn) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();

                var category = this.getAttribute('data-category');

                // Activer ce bouton
                filterButtons.forEach(function(b) {
                    b.classList.remove('active');
                });
                this.classList.add('active');

                // Filtrer les cartes avec animation
                menuCards.forEach(function(card, index) {
                    var cardCategory = card.getAttribute('data-category');
                    var shouldShow = category === 'all' || cardCategory === category;

                    if (!shouldShow) {
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.8) translateY(20px)';
                        
                        setTimeout(function() {
                            card.style.display = 'none';
                        }, 300);
                    } else {
                        setTimeout(function() {
                            card.style.display = 'block';
                            
                            setTimeout(function() {
                                card.style.opacity = '1';
                                card.style.transform = 'scale(1) translateY(0)';
                            }, 50);
                        }, index * 50);
                    }
                });
            });
        });
    }

    // ============================================
    // GALERIE & LIGHTBOX
    // ============================================
    
    function initGallery() {
        var lightbox = document.getElementById('lightbox');
        var lightboxImage = document.getElementById('lightboxImage');
        var galleryItems = document.querySelectorAll('.gallery-item');

        if (!lightbox || galleryItems.length === 0) return;

        console.log('Gallery init:', galleryItems.length, 'images');

        var images = [];
        var currentIndex = 0;

        // Collecter images
        galleryItems.forEach(function(item) {
            var img = item.querySelector('img');
            if (img) {
                images.push({
                    src: img.src,
                    alt: img.alt || ''
                });
            }
        });

        // Fonctions
        function openLightbox(index) {
            currentIndex = index;
            STATE.isLightboxOpen = true;
            updateLightboxImage();
            lightbox.classList.add('active');
            document.body.classList.add('lightbox-open');
        }

        function closeLightbox() {
            STATE.isLightboxOpen = false;
            lightbox.classList.remove('active');
            document.body.classList.remove('lightbox-open');
        }

        function updateLightboxImage() {
            if (images[currentIndex] && lightboxImage) {
                lightboxImage.style.opacity = '0';
                lightboxImage.style.transform = 'scale(0.9)';
                
                setTimeout(function() {
                    lightboxImage.src = images[currentIndex].src;
                    lightboxImage.alt = images[currentIndex].alt;
                    lightboxImage.style.opacity = '1';
                    lightboxImage.style.transform = 'scale(1)';
                }, 200);
            }
        }

        function prevImage() {
            currentIndex = (currentIndex - 1 + images.length) % images.length;
            updateLightboxImage();
        }

        function nextImage() {
            currentIndex = (currentIndex + 1) % images.length;
            updateLightboxImage();
        }

        // Événements - Ouvrir
        galleryItems.forEach(function(item, index) {
            item.addEventListener('click', function() {
                openLightbox(index);
            });
        });

        // Boutons
        var closeBtn = lightbox.querySelector('.lightbox-close');
        var prevBtn = lightbox.querySelector('.lightbox-prev');
        var nextBtn = lightbox.querySelector('.lightbox-next');

        if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
        if (prevBtn) prevBtn.addEventListener('click', prevImage);
        if (nextBtn) nextBtn.addEventListener('click', nextImage);

        // Clic fond
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        // Clavier
        document.addEventListener('keydown', function(e) {
            if (!STATE.isLightboxOpen) return;

            switch (e.key) {
                case 'Escape':
                    closeLightbox();
                    break;
                case 'ArrowLeft':
                    prevImage();
                    break;
                case 'ArrowRight':
                    nextImage();
                    break;
            }
        });

        // Swipe mobile
        var startX = 0;
        lightbox.addEventListener('touchstart', function(e) {
            startX = e.touches[0].clientX;
        }, { passive: true });

        lightbox.addEventListener('touchend', function(e) {
            var endX = e.changedTouches[0].clientX;
            var diff = startX - endX;

            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    nextImage();
                } else {
                    prevImage();
                }
            }
        }, { passive: true });
    }

    // ============================================
    // SMOOTH SCROLL
    // ============================================
    
    function initSmoothScroll() {
        // Scroll indicator
        var scrollIndicator = document.getElementById('scrollIndicator');
        if (scrollIndicator) {
            scrollIndicator.addEventListener('click', function() {
                scrollToElement('#about');
            });
            
            // Style pointer
            scrollIndicator.style.cursor = 'pointer';
        }

        // Autres liens ancres (hors nav-links déjà gérés)
        var anchors = document.querySelectorAll('a[href^="#"]:not(.nav-link)');
        anchors.forEach(function(anchor) {
            anchor.addEventListener('click', function(e) {
                var href = this.getAttribute('href');
                if (href && href !== '#' && href.length > 1) {
                    e.preventDefault();
                    scrollToElement(href);
                }
            });
        });
    }

    // ============================================
    // SCROLL PROGRESS BAR
    // ============================================
    
    function initScrollProgress() {
        var progressBar = document.querySelector('.scroll-progress-bar');

        if (!progressBar) {
            var container = document.createElement('div');
            container.className = 'scroll-progress';
            container.innerHTML = '<div class="scroll-progress-bar"></div>';
            document.body.appendChild(container);
            progressBar = container.querySelector('.scroll-progress-bar');
        }

        if (!progressBar) return;

        window.addEventListener('scroll', throttle(function() {
            var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            var docHeight = document.documentElement.scrollHeight - window.innerHeight;
            var scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        }, 16));
    }

})();
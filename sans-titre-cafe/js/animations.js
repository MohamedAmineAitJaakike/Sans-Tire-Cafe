/* ============================================
   SANS TITRE — Café 2D Tétouan
   Animations - VERSION COMPLÈTE
   ============================================ */

(function() {
    'use strict';

    // Vérifier préférence mouvement réduit
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ============================================
    // INITIALISATION
    // ============================================
    
    document.addEventListener('DOMContentLoaded', function() {
        console.log('🎨 Animations init...');
        
        if (prefersReducedMotion) {
            showAllElements();
            console.log('⚠️ Animations réduites (préférence utilisateur)');
            return;
        }

        initScrollReveal();
        initSVGAnimations();
        initHoverEffects();
        initParallax();
        initFloatingElements();
        initMenuCardAnimations();
        
        console.log('✨ Animations prêtes');
    });

    // ============================================
    // AFFICHER TOUS LES ÉLÉMENTS (si animations désactivées)
    // ============================================
    
    function showAllElements() {
        var elements = document.querySelectorAll('.reveal, .reveal-hero');
        elements.forEach(function(el) {
            el.classList.add('visible');
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
    }

    // ============================================
    // SCROLL REVEAL
    // ============================================
    
    function initScrollReveal() {
        var reveals = document.querySelectorAll('.reveal');
        
        if (reveals.length === 0) return;

        if ('IntersectionObserver' in window) {
            var observer = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        // Ajouter délai si spécifié
                        var delay = entry.target.getAttribute('data-delay') || 0;
                        
                        setTimeout(function() {
                            entry.target.classList.add('visible');
                        }, delay);
                        
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                root: null,
                rootMargin: '0px 0px -80px 0px',
                threshold: 0.1
            });

            reveals.forEach(function(el) {
                observer.observe(el);
            });
        } else {
            // Fallback
            reveals.forEach(function(el) {
                el.classList.add('visible');
            });
        }
    }

    // ============================================
    // ANIMATIONS SVG (Draw Lines)
    // ============================================
    
    function initSVGAnimations() {
        // Observer les sections avec des SVG
        var waveSections = document.querySelectorAll('.section-wave');
        
        if (waveSections.length === 0) return;

        if ('IntersectionObserver' in window) {
            var svgObserver = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        var waveLine = entry.target.querySelector('.wave-line');
                        if (waveLine) {
                            waveLine.classList.add('animated');
                        }
                        svgObserver.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.3
            });

            waveSections.forEach(function(section) {
                svgObserver.observe(section);
            });
        }

        // Animer les décorations du hero après le loader
        setTimeout(function() {
            animateHeroDecorations();
        }, 2200);
    }

    function animateHeroDecorations() {
        var drawLines = document.querySelectorAll('.hero-decorations .draw-line');
        
        drawLines.forEach(function(line, index) {
            setTimeout(function() {
                line.style.animation = 'drawLine 1.5s ease forwards';
            }, index * 100);
        });
    }

    // ============================================
    // EFFETS HOVER
    // ============================================
    
    function initHoverEffects() {
        // Effet tilt sur les cartes
        initTiltEffect('.menu-card');
        initTiltEffect('.brunch-card');
        
        // Effet magnétique sur les boutons
        initMagneticButtons();
    }

    function initTiltEffect(selector) {
        var cards = document.querySelectorAll(selector);
        
        cards.forEach(function(card) {
            card.addEventListener('mousemove', function(e) {
                var rect = card.getBoundingClientRect();
                var x = e.clientX - rect.left;
                var y = e.clientY - rect.top;
                var centerX = rect.width / 2;
                var centerY = rect.height / 2;
                
                var rotateX = (y - centerY) / 25;
                var rotateY = (centerX - x) / 25;
                
                card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateZ(10px)';
            });

            card.addEventListener('mouseleave', function() {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
            });
        });
    }

    function initMagneticButtons() {
        var buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(function(btn) {
            btn.addEventListener('mousemove', function(e) {
                var rect = btn.getBoundingClientRect();
                var x = e.clientX - rect.left - rect.width / 2;
                var y = e.clientY - rect.top - rect.height / 2;
                
                btn.style.transform = 'translate(' + (x * 0.15) + 'px, ' + (y * 0.15) + 'px)';
            });

            btn.addEventListener('mouseleave', function() {
                btn.style.transform = 'translate(0, 0)';
            });
        });
    }

    // ============================================
    // PARALLAX
    // ============================================
    
    function initParallax() {
        var parallaxElements = document.querySelectorAll('[data-parallax]');
        
        if (parallaxElements.length === 0) return;

        var ticking = false;

        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(function() {
                    updateParallax(parallaxElements);
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    function updateParallax(elements) {
        var scrollTop = window.pageYOffset;
        
        elements.forEach(function(el) {
            var speed = parseFloat(el.getAttribute('data-parallax')) || 0.5;
            var yPos = -(scrollTop * speed);
            el.style.transform = 'translate3d(0, ' + yPos + 'px, 0)';
        });
    }

    // ============================================
    // ÉLÉMENTS FLOTTANTS
    // ============================================
    
    function initFloatingElements() {
        var floatingElements = document.querySelectorAll('.floating-star, .floating-circle, .deco-element');
        
        floatingElements.forEach(function(el) {
            // Durée et délai aléatoires
            var duration = 4 + Math.random() * 4;
            var delay = Math.random() * 2;
            
            el.style.animationDuration = duration + 's';
            el.style.animationDelay = delay + 's';
        });
    }

    // ============================================
    // ANIMATIONS CARTES MENU
    // ============================================
    
    function initMenuCardAnimations() {
        var menuCards = document.querySelectorAll('.menu-card');
        
        menuCards.forEach(function(card) {
            var border = card.querySelector('.menu-card-border rect');
            
            if (border) {
                card.addEventListener('mouseenter', function() {
                    border.style.strokeDashoffset = '0';
                });

                card.addEventListener('mouseleave', function() {
                    setTimeout(function() {
                        border.style.strokeDashoffset = '1000';
                    }, 200);
                });
            }
        });
    }

})();
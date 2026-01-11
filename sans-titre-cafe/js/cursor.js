/* ============================================
   CURSEUR PERSONNALISÉ - VERSION FINALE
   Fonctionne sur PC avec écran tactile
   ============================================ */

(function() {
    'use strict';
    
    // ===== CONFIGURATION =====
    const CONFIG = {
        dotSpeed: 1,        // Le point suit instantanément (1 = direct)
        circleSpeed: 0.15,  // Le cercle a un délai (0.1 = lent, 0.3 = rapide)
        circleDelay: 0.12   // Légèrement différent pour un effet plus naturel
    };
    
    // ===== DÉTECTION MOBILE =====
    // On vérifie la LARGEUR d'écran plutôt que les capacités tactiles
    // Car les PC Windows avec écran tactile ont maxTouchPoints > 0
    function isMobileDevice() {
        const width = window.innerWidth;
        const isMobileWidth = width <= 768;
        const isMobileUserAgent = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        
        // C'est un mobile seulement si : petit écran ET user agent mobile
        return isMobileWidth && isMobileUserAgent;
    }
    
    // Ne pas initialiser sur mobile
    if (isMobileDevice()) {
        console.log('📱 Mobile détecté - Curseur personnalisé désactivé');
        return;
    }
    
    // ===== INITIALISATION AU CHARGEMENT DU DOM =====
    function init() {
        // Récupérer les éléments
        const cursor = document.getElementById('custom-cursor');
        const dot = document.getElementById('cursor-dot');
        const circle = document.getElementById('cursor-circle');
        
        // Vérifier que les éléments existent
        if (!cursor || !dot || !circle) {
            console.warn('⚠️ Éléments du curseur non trouvés dans le DOM');
            return;
        }
        
        // Activer le curseur
        cursor.classList.add('active');
        document.documentElement.classList.add('has-custom-cursor');
        
        console.log('✅ Curseur personnalisé activé');
        
        // ===== VARIABLES DE POSITION =====
        let mouseX = -100;
        let mouseY = -100;
        let dotX = -100;
        let dotY = -100;
        let circleX = -100;
        let circleY = -100;
        let isMouseInWindow = false;
        
        // ===== SÉLECTEURS INTERACTIFS =====
        const interactiveSelectors = [
            'a',
            'button',
            'input',
            'textarea',
            'select',
            'label',
            '[role="button"]',
            '[onclick]',
            '[data-cursor]',
            '.btn',
            '.nav-link',
            '.gallery-item',
            '.menu-card',
            '.brunch-card',
            '.social-link',
            '.filter-btn',
            '.lang-btn',
            '.burger',
            '.lightbox-close',
            '.lightbox-prev',
            '.lightbox-next',
            '.scroll-indicator',
            '.hero-instagram',
            '.contact-item',
            '.logo',
            '.footer-logo'
        ].join(', ');
        
        // ===== SÉLECTEURS FOND SOMBRE =====
        const darkSelectors = '.section-dark, .footer, .brunch, .lightbox';
        
        // ===== EVENT LISTENERS =====
        
        // Mouvement de la souris
        document.addEventListener('mousemove', function(e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            if (!isMouseInWindow) {
                isMouseInWindow = true;
                cursor.classList.remove('is-hidden');
                // Positionner instantanément au premier mouvement
                dotX = mouseX;
                dotY = mouseY;
                circleX = mouseX;
                circleY = mouseY;
            }
        }, { passive: true });
        
        // Hover sur éléments interactifs
        document.addEventListener('mouseover', function(e) {
            const target = e.target;
            if (target && target.closest && target.closest(interactiveSelectors)) {
                cursor.classList.add('is-hovering');
            }
        }, { passive: true });
        
        document.addEventListener('mouseout', function(e) {
            const target = e.target;
            if (target && target.closest && target.closest(interactiveSelectors)) {
                cursor.classList.remove('is-hovering');
            }
        }, { passive: true });
        
        // Click
        document.addEventListener('mousedown', function() {
            cursor.classList.add('is-clicking');
        }, { passive: true });
        
        document.addEventListener('mouseup', function() {
            cursor.classList.remove('is-clicking');
        }, { passive: true });
        
        // Sortie/entrée de la fenêtre
        document.addEventListener('mouseleave', function() {
            isMouseInWindow = false;
            cursor.classList.add('is-hidden');
        }, { passive: true });
        
        document.addEventListener('mouseenter', function() {
            isMouseInWindow = true;
            cursor.classList.remove('is-hidden');
        }, { passive: true });
        
        // ===== VÉRIFICATION FOND SOMBRE =====
        function checkDarkBackground() {
            const darkElements = document.querySelectorAll(darkSelectors);
            let onDark = false;
            
            for (let i = 0; i < darkElements.length; i++) {
                const rect = darkElements[i].getBoundingClientRect();
                if (mouseY >= rect.top && mouseY <= rect.bottom &&
                    mouseX >= rect.left && mouseX <= rect.right) {
                    onDark = true;
                    break;
                }
            }
            
            if (onDark) {
                cursor.classList.add('on-dark');
            } else {
                cursor.classList.remove('on-dark');
            }
        }
        
        // ===== BOUCLE D'ANIMATION =====
        let frameCount = 0;
        
        function animate() {
            // Interpolation pour le point (quasi instantané)
            dotX += (mouseX - dotX) * CONFIG.dotSpeed;
            dotY += (mouseY - dotY) * CONFIG.dotSpeed;
            
            // Interpolation pour le cercle (avec délai fluide)
            circleX += (mouseX - circleX) * CONFIG.circleSpeed;
            circleY += (mouseY - circleY) * CONFIG.circleDelay;
            
            // Appliquer les positions
            dot.style.left = dotX + 'px';
            dot.style.top = dotY + 'px';
            
            circle.style.left = circleX + 'px';
            circle.style.top = circleY + 'px';
            
            // Vérifier fond sombre (toutes les 5 frames pour performance)
            frameCount++;
            if (frameCount % 5 === 0) {
                checkDarkBackground();
            }
            
            // Continuer l'animation
            requestAnimationFrame(animate);
        }
        
        // ===== DÉMARRER L'ANIMATION =====
        animate();
    }
    
    // ===== LANCER AU CHARGEMENT =====
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();
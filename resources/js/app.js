import Alpine from 'alpinejs';
import Pickr from '@simonwep/pickr';
import '@simonwep/pickr/dist/themes/nano.min.css';

window.Alpine = Alpine;
window.Pickr = Pickr;

// Performance optimization: Defer non-critical Alpine components
Alpine.config = {
    ...Alpine.config,
    flushEffects: 'post'
};

Alpine.start();

// Dark mode initialization with smooth transition
const initDarkMode = () => {
    const isDark = localStorage.theme === 'dark' || 
        (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    if (isDark) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
};

// Initialize immediately to prevent flash
initDarkMode();

// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.theme) {
        if (e.matches) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }
});

// Performance: Lazy load heavy components on idle
if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
        // Preload critical assets
        const preloadLinks = document.querySelectorAll('link[rel="preload"]');
        preloadLinks.forEach(link => {
            if (!link.href) {
                link.href = link.dataset.href || '';
            }
        });
    });
}

// Service Worker registration for PWA (optional offline support)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment below to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('SW registered:', reg.scope))
        //     .catch(err => console.log('SW registration failed:', err));
    });
}
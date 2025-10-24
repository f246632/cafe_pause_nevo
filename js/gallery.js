// ============================================
// Café Pause Nevo - Gallery JavaScript
// Image Gallery & Lightbox Functionality
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initGallery();
    initLightbox();
});

// ============================================
// Gallery Initialization
// ============================================
function initGallery() {
    const galleryGrid = document.getElementById('gallery-grid');

    if (!galleryGrid) return;

    // Image URLs from downloaded Google Images
    const images = [
        {
            src: 'images/downloaded/cafe-image-1.jpg',
            thumb: 'images/downloaded/cafe-image-1.jpg',
            alt: 'Café Pause Nevo - Außenansicht',
            category: 'exterior'
        },
        {
            src: 'images/downloaded/cafe-image-2.jpg',
            thumb: 'images/downloaded/cafe-image-2.jpg',
            alt: 'Café Pause Nevo - Innenbereich',
            category: 'interior'
        },
        {
            src: 'images/downloaded/cafe-image-3.jpg',
            thumb: 'images/downloaded/cafe-image-3.jpg',
            alt: 'Café Pause Nevo - Atmosphäre',
            category: 'atmosphere'
        },
        {
            src: 'images/downloaded/cafe-image-4.jpg',
            thumb: 'images/downloaded/cafe-image-4.jpg',
            alt: 'Café Pause Nevo - Speisen und Getränke',
            category: 'food'
        },
        {
            src: 'images/downloaded/cafe-image-5.jpg',
            thumb: 'images/downloaded/cafe-image-5.jpg',
            alt: 'Café Pause Nevo - Kaffee-Spezialitäten',
            category: 'coffee'
        },
        {
            src: 'images/downloaded/cafe-image-6.jpg',
            thumb: 'images/downloaded/cafe-image-6.jpg',
            alt: 'Café Pause Nevo - Gemütliche Ecke',
            category: 'interior'
        },
        {
            src: 'images/downloaded/cafe-image-7.jpg',
            thumb: 'images/downloaded/cafe-image-7.jpg',
            alt: 'Café Pause Nevo - Frühstück',
            category: 'food'
        },
        {
            src: 'images/downloaded/cafe-image-8.jpg',
            thumb: 'images/downloaded/cafe-image-8.jpg',
            alt: 'Café Pause Nevo - Details',
            category: 'atmosphere'
        },
        {
            src: 'images/downloaded/cafe-image-9.jpg',
            thumb: 'images/downloaded/cafe-image-9.jpg',
            alt: 'Café Pause Nevo - Ambiente',
            category: 'interior'
        },
        {
            src: 'images/downloaded/cafe-image-10.jpg',
            thumb: 'images/downloaded/cafe-image-10.jpg',
            alt: 'Café Pause Nevo - Köstlichkeiten',
            category: 'food'
        }
    ];

    // Create gallery items
    images.forEach((image, index) => {
        const galleryItem = createGalleryItem(image, index);
        galleryGrid.appendChild(galleryItem);
    });

    // Store images globally for lightbox
    window.galleryImages = images;

    // Add staggered fade-in animation
    setTimeout(() => {
        const items = galleryGrid.querySelectorAll('.gallery-item');
        items.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 50);
            }, index * 100);
        });
    }, 100);
}

// ============================================
// Create Gallery Item
// ============================================
function createGalleryItem(image, index) {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.dataset.index = index;
    item.dataset.category = image.category;

    const img = document.createElement('img');
    img.src = image.thumb;
    img.alt = image.alt;
    img.loading = 'lazy';

    // Handle image load errors - use placeholder
    img.onerror = function() {
        this.src = createPlaceholderImage(image.category);
        this.onerror = null;
    };

    item.appendChild(img);

    // Click event to open lightbox
    item.addEventListener('click', () => {
        openLightbox(index);
    });

    // Keyboard accessibility
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', `Bild anzeigen: ${image.alt}`);

    item.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLightbox(index);
        }
    });

    return item;
}

// ============================================
// Placeholder Image Generator
// ============================================
function createPlaceholderImage(category) {
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 300;
    const ctx = canvas.getContext('2d');

    // Background
    const gradients = {
        exterior: ['#8B4513', '#D4A574'],
        interior: ['#3E2723', '#8B4513'],
        atmosphere: ['#C8102E', '#D4A574'],
        food: ['#8B4513', '#C8102E'],
        coffee: ['#3E2723', '#8B4513']
    };

    const colors = gradients[category] || ['#8B4513', '#D4A574'];
    const gradient = ctx.createLinearGradient(0, 0, 400, 300);
    gradient.addColorStop(0, colors[0]);
    gradient.addColorStop(1, colors[1]);

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 400, 300);

    // Text
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Café Pause Nevo', 200, 150);

    return canvas.toDataURL('image/png');
}

// ============================================
// Lightbox Functionality
// ============================================
let currentImageIndex = 0;

function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    if (!lightbox) return;

    // Close lightbox
    closeBtn.addEventListener('click', closeLightbox);

    // Close on background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Navigation buttons
    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateLightbox(-1);
    });

    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        navigateLightbox(1);
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                navigateLightbox(-1);
                break;
            case 'ArrowRight':
                navigateLightbox(1);
                break;
        }
    });

    // Touch swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next image
                navigateLightbox(1);
            } else {
                // Swipe right - previous image
                navigateLightbox(-1);
            }
        }
    }
}

function openLightbox(index) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');

    if (!window.galleryImages || !window.galleryImages[index]) {
        console.error('Image not found');
        return;
    }

    currentImageIndex = index;
    const image = window.galleryImages[index];

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    // Handle image load error in lightbox
    lightboxImage.onerror = function() {
        this.src = createPlaceholderImage(image.category);
        this.onerror = null;
    };

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Preload adjacent images
    preloadAdjacentImages(index);
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function navigateLightbox(direction) {
    if (!window.galleryImages) return;

    currentImageIndex += direction;

    // Wrap around
    if (currentImageIndex < 0) {
        currentImageIndex = window.galleryImages.length - 1;
    } else if (currentImageIndex >= window.galleryImages.length) {
        currentImageIndex = 0;
    }

    const lightboxImage = document.getElementById('lightbox-image');
    const image = window.galleryImages[currentImageIndex];

    // Fade effect
    lightboxImage.style.opacity = '0';

    setTimeout(() => {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightboxImage.onerror = function() {
            this.src = createPlaceholderImage(image.category);
            this.onerror = null;
        };

        lightboxImage.style.opacity = '1';
    }, 200);

    // Preload adjacent images
    preloadAdjacentImages(currentImageIndex);
}

function preloadAdjacentImages(index) {
    if (!window.galleryImages) return;

    const prevIndex = index - 1 < 0 ? window.galleryImages.length - 1 : index - 1;
    const nextIndex = index + 1 >= window.galleryImages.length ? 0 : index + 1;

    [prevIndex, nextIndex].forEach(i => {
        const img = new Image();
        img.src = window.galleryImages[i].src;
    });
}

// ============================================
// Gallery Filtering (Optional Enhancement)
// ============================================
function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-item');

    items.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, 50);
        } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
}

// ============================================
// Lazy Loading Enhancement
// ============================================
function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
}

// Initialize lazy loading
initLazyLoading();

// ============================================
// Export functions for external use
// ============================================
window.cafeGallery = {
    filter: filterGallery,
    open: openLightbox,
    close: closeLightbox
};

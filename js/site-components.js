/**
 * Společné komponenty pro web Libor Kříž - Vibrační technika:
 *  1) Načtení hlavičky a zvýraznění aktivní položky menu (vč. mobilního menu)
 *  2) Interaktivní slideshow / galerie s miniaturami
 *  3) Chytrý přehrávač pro 3D animace s podporou snadného vložení YouTube odkazu
 */
(function () {
    const FALLBACK_HEADER = `
<header class="bg-white shadow-md sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-20">
            <div class="flex items-center">
                <a href="index.html" class="flex-shrink-0 flex items-center cursor-pointer">
                    <img src="image/image uvod/logo.webp" alt="Logo naší firmy" class="h-14 w-auto">
                </a>
            </div>
            <nav class="hidden md:flex space-x-8 items-center">
                <a href="index.html" class="text-slate-500 hover:text-industrial-accent px-3 py-2 text-sm font-semibold transition-colors">Úvod</a>
                <div class="nav-dropdown">
                    <a href="sluzby.html" class="nav-dropdown-trigger text-slate-500 hover:text-industrial-accent px-3 py-2 text-sm font-semibold transition-colors">
                        <span>Produkty</span>
                        <i class="fa-solid fa-chevron-down nav-dropdown-caret"></i>
                    </a>
                    <div class="nav-dropdown-menu" role="menu">
                        <a href="sluzby.html" class="nav-dropdown-item nav-dropdown-overview" role="menuitem">
                            <i class="fa-solid fa-table-cells-large"></i>
                            <span>Přehled všech produktů</span>
                        </a>
                        <div class="nav-dropdown-divider"></div>
                        <a href="kruhove-zasobniky.html" class="nav-dropdown-item" role="menuitem">Vibrační kruhové zásobníky</a>
                        <a href="predzasobniky.html" class="nav-dropdown-item" role="menuitem">Předzásobníky</a>
                        <a href="linearni-dopravniky.html" class="nav-dropdown-item" role="menuitem">Lineární vibrační dopravníky</a>
                        <a href="flexi-feeder.html" class="nav-dropdown-item" role="menuitem">Flexi Feeder</a>
                    </div>
                </div>
                <a href="reference.html" class="text-slate-500 hover:text-industrial-accent px-3 py-2 text-sm font-semibold transition-colors">Reference</a>
                <a href="kontakt.html" class="bg-industrial-blue hover:bg-industrial-accent text-white px-5 py-2 rounded-md text-sm font-semibold transition-colors shadow-sm">Kontakt</a>
            </nav>
            <div class="flex items-center md:hidden">
                <button id="mobile-menu-btn" type="button" aria-label="Otevřít navigaci" aria-expanded="false" class="mobile-menu-trigger text-slate-500 hover:text-industrial-dark focus:outline-none cursor-pointer">
                    <i class="fa-solid fa-bars text-2xl"></i>
                </button>
            </div>
        </div>
    </div>
    <div id="mobile-menu" class="hidden md:hidden bg-white border-t border-slate-100 p-4 space-y-2">
        <a href="index.html" class="mobile-nav-link">Úvod</a>
        <div class="mobile-nav-group">
            <div class="mobile-nav-row">
                <a href="sluzby.html" class="mobile-nav-link flex-grow">Produkty</a>
                <button id="mobile-products-toggle" type="button" aria-label="Rozbalit nabídku produktů" aria-expanded="false" class="mobile-sub-toggle">
                    <i class="fa-solid fa-chevron-down"></i>
                </button>
            </div>
            <div id="mobile-products-sub" class="hidden mobile-sub-menu">
                <a href="kruhove-zasobniky.html" class="mobile-sub-link">Vibrační kruhové zásobníky</a>
                <a href="predzasobniky.html" class="mobile-sub-link">Předzásobníky</a>
                <a href="linearni-dopravniky.html" class="mobile-sub-link">Lineární vibrační dopravníky</a>
                <a href="flexi-feeder.html" class="mobile-sub-link">Flexi Feeder</a>
            </div>
        </div>
        <a href="reference.html" class="mobile-nav-link">Reference</a>
        <a href="kontakt.html" class="block bg-industrial-blue text-white px-4 py-3 rounded-md text-sm font-semibold text-center mt-2">Kontakt</a>
    </div>
</header>`;

    function highlightActiveNav() {
        const bodyOverride = document.body ? document.body.getAttribute('data-active-nav') : null;
        const exactPage = window.location.pathname.split('/').pop() || 'index.html';
        const currentPage = bodyOverride || exactPage;

        const topLinks = document.querySelectorAll('header nav > a, header nav > .nav-dropdown > a');
        topLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage) {
                if (link.textContent.trim() === 'Kontakt') {
                    link.classList.remove('bg-industrial-blue');
                    link.classList.add('bg-blue-600', 'ring-2', 'ring-industrial-accent', 'ring-offset-2');
                } else {
                    link.classList.remove('text-slate-500');
                    link.classList.add('text-industrial-blue', 'font-extrabold', 'border-b-2', 'border-industrial-blue');
                }
            }
        });

        const dropdownLinks = document.querySelectorAll('.nav-dropdown-menu a');
        dropdownLinks.forEach(link => {
            if (link.getAttribute('href') === exactPage) {
                link.classList.add('is-current');
            }
        });

        const mobileTopLinks = document.querySelectorAll('#mobile-menu > a, #mobile-menu .mobile-nav-row > a');
        mobileTopLinks.forEach(link => {
            if (link.getAttribute('href') === currentPage && link.textContent.trim() !== 'Kontakt') {
                link.classList.add('is-active-mobile');
            }
        });

        const mobileSubLinks = document.querySelectorAll('#mobile-products-sub a');
        let inProductDetail = false;
        mobileSubLinks.forEach(link => {
            if (link.getAttribute('href') === exactPage) {
                link.classList.add('is-current');
                inProductDetail = true;
            }
        });

        const menuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        if (menuBtn && mobileMenu) {
            menuBtn.addEventListener('click', function () {
                const isHidden = mobileMenu.classList.toggle('hidden');
                menuBtn.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
                const icon = menuBtn.querySelector('i');
                if (icon) {
                    icon.classList.toggle('fa-bars', isHidden);
                    icon.classList.toggle('fa-xmark', !isHidden);
                }
            });
        }

        const mobileProdToggle = document.getElementById('mobile-products-toggle');
        const mobileProdSub = document.getElementById('mobile-products-sub');
        if (mobileProdToggle && mobileProdSub) {
            if (inProductDetail || exactPage === 'sluzby.html') {
                mobileProdSub.classList.remove('hidden');
                mobileProdToggle.setAttribute('aria-expanded', 'true');
            }
            mobileProdToggle.addEventListener('click', function () {
                const isHidden = mobileProdSub.classList.toggle('hidden');
                mobileProdToggle.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
            });
        }
    }

    function initHeader() {
        const placeholder = document.getElementById('spolecna-hlavicka');
        if (!placeholder) return;

        fetch('hlavicka.html')
            .then(response => {
                if (!response.ok) throw new Error('HTTP ' + response.status);
                return response.text();
            })
            .then(html => {
                placeholder.outerHTML = html;
                highlightActiveNav();
            })
            .catch(() => {
                placeholder.outerHTML = FALLBACK_HEADER;
                highlightActiveNav();
            });
    }

    function initSlideshows() {
        const slideshows = document.querySelectorAll('.multi-slideshow');

        slideshows.forEach(slideshow => {
            const slides = slideshow.querySelectorAll('.slide-img');
            const btnPrev = slideshow.querySelector('.slide-prev');
            const btnNext = slideshow.querySelector('.slide-next');
            const dotContainer = slideshow.querySelector('.dot-container');

            const shell = slideshow.closest('.gallery-shell');
            const thumbs = shell ? shell.querySelectorAll('.gallery-thumb') : [];

            if (slides.length <= 1) {
                if (btnPrev) btnPrev.style.display = 'none';
                if (btnNext) btnNext.style.display = 'none';
                return;
            }

            let currentSlide = 0;
            let slideInterval;
            const intervalTime = 5000;

            if (dotContainer && dotContainer.children.length === 0) {
                slides.forEach((_, index) => {
                    const dot = document.createElement('span');
                    dot.classList.add('w-2.5', 'h-2.5', 'rounded-full', 'bg-white', 'cursor-pointer', 'transition-opacity');
                    if (index === 0) dot.classList.add('opacity-100');
                    else dot.classList.add('opacity-50', 'hover:opacity-75');

                    dot.addEventListener('click', () => {
                        currentSlide = index;
                        showSlide(currentSlide);
                        resetInterval();
                    });
                    dotContainer.appendChild(dot);
                });
            }

            const dots = dotContainer ? dotContainer.querySelectorAll('span') : [];

            function showSlide(index) {
                if (index >= slides.length) currentSlide = 0;
                else if (index < 0) currentSlide = slides.length - 1;
                else currentSlide = index;

                slides.forEach(slide => {
                    slide.classList.remove('opacity-100');
                    slide.classList.add('opacity-0');
                });
                dots.forEach(dot => {
                    dot.classList.remove('opacity-100');
                    dot.classList.add('opacity-50', 'hover:opacity-75');
                });
                thumbs.forEach(thumb => thumb.classList.remove('is-active'));

                slides[currentSlide].classList.remove('opacity-0');
                slides[currentSlide].classList.add('opacity-100');

                if (dots[currentSlide]) {
                    dots[currentSlide].classList.remove('opacity-50', 'hover:opacity-75');
                    dots[currentSlide].classList.add('opacity-100');
                }
                if (thumbs[currentSlide]) {
                    thumbs[currentSlide].classList.add('is-active');
                }
            }

            function nextSlide() { showSlide(currentSlide + 1); }
            function prevSlide() { showSlide(currentSlide - 1); }
            function startSlideshow() {
                clearInterval(slideInterval);
                slideInterval = setInterval(nextSlide, intervalTime);
            }
            function resetInterval() { startSlideshow(); }

            if (btnNext) btnNext.addEventListener('click', () => { nextSlide(); resetInterval(); });
            if (btnPrev) btnPrev.addEventListener('click', () => { prevSlide(); resetInterval(); });

            thumbs.forEach((thumb, index) => {
                thumb.addEventListener('click', () => {
                    showSlide(index);
                    resetInterval();
                });
            });

            slideshow.addEventListener('mouseenter', () => clearInterval(slideInterval));
            slideshow.addEventListener('mouseleave', () => startSlideshow());

            // Dotykové posouvání (swipe) na mobilu
            let touchStartX = 0;
            slideshow.addEventListener('touchstart', (e) => {
                if (e.changedTouches && e.changedTouches[0]) {
                    touchStartX = e.changedTouches[0].clientX;
                }
            }, { passive: true });
            slideshow.addEventListener('touchend', (e) => {
                if (!e.changedTouches || !e.changedTouches[0]) return;
                const dx = e.changedTouches[0].clientX - touchStartX;
                if (Math.abs(dx) > 40) {
                    if (dx < 0) nextSlide();
                    else prevSlide();
                    resetInterval();
                }
            }, { passive: true });

            showSlide(0);
            startSlideshow();
        });
    }

    function extractYouTubeId(rawUrl) {
        if (!rawUrl || typeof rawUrl !== 'string') return null;
        const trimmed = rawUrl.trim();
        if (!trimmed) return null;

        // Podpora přímého 11znakového ID
        if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

        try {
            const url = new URL(trimmed);
            const host = url.hostname.replace(/^www\./, '').toLowerCase();

            if (host === 'youtu.be') {
                const seg = url.pathname.split('/').filter(Boolean)[0];
                return seg && /^[a-zA-Z0-9_-]{11}$/.test(seg) ? seg : null;
            }
            if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
                const v = url.searchParams.get('v');
                if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;

                const parts = url.pathname.split('/').filter(Boolean);
                if (parts.length >= 2 && ['embed', 'shorts', 'live', 'v'].includes(parts[0])) {
                    return /^[a-zA-Z0-9_-]{11}$/.test(parts[1]) ? parts[1] : null;
                }
            }
        } catch (e) {
            return null;
        }
        return null;
    }

    function initVideoSlots() {
        const slots = document.querySelectorAll('.video-slot');
        const config = window.YOUTUBE_ANIMACE || {};

        slots.forEach(slot => {
            const inlineUrl = (slot.getAttribute('data-youtube-url') || '').trim();
            const key = slot.getAttribute('data-video-key') || '';
            const configUrl = key && typeof config[key] === 'string' ? config[key].trim() : '';
            const ytUrl = configUrl || inlineUrl;
            const ytId = extractYouTubeId(ytUrl);

            const title = slot.getAttribute('data-title') || 'Ukázková 3D animace produktu';
            const localVideo = slot.getAttribute('data-local-video') || '';
            const poster = slot.getAttribute('data-poster') || '';

            if (ytId) {
                const encodedId = encodeURIComponent(ytId);
                const params = new URLSearchParams({
                    autoplay: '1',
                    mute: '1',
                    loop: '1',
                    playlist: ytId,
                    playsinline: '1',
                    rel: '0'
                });
                const iframe = document.createElement('iframe');
                iframe.src = 'https://www.youtube.com/embed/' + encodedId + '?' + params.toString();
                iframe.title = title;
                iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
                iframe.referrerPolicy = 'strict-origin-when-cross-origin';
                iframe.allowFullscreen = true;
                slot.innerHTML = '';
                slot.appendChild(iframe);
                return;
            }

            if (localVideo) {
                const video = document.createElement('video');
                video.controls = true;
                video.playsInline = true;
                video.preload = 'metadata';
                if (poster) video.poster = poster;
                video.setAttribute('aria-label', title);

                const source = document.createElement('source');
                source.src = localVideo;
                source.type = 'video/mp4';
                video.appendChild(source);

                video.addEventListener('error', function () {
                    slot.innerHTML = `
                        <div class="video-fallback-box">
                            <i class="fa-brands fa-youtube text-5xl text-industrial-accent"></i>
                            <p class="text-lg font-semibold text-white">Prostor připravený pro YouTube video</p>
                            <p class="text-sm text-slate-300 max-w-lg">Vložte odkaz na YouTube do souboru <code>js/youtube-odkazy.js</code> nebo přímo do atributu <code>data-youtube-url</code> na této stránce.</p>
                        </div>`;
                });

                slot.innerHTML = '';
                slot.appendChild(video);
            }
        });
    }

    function initMapToggle() {
        const btns = document.querySelectorAll('[data-load-map]');
        btns.forEach(btn => {
            btn.addEventListener('click', function () {
                const container = btn.closest('.mapa-pruh');
                const src = btn.getAttribute('data-load-map');
                if (!container || !src) return;

                const iframe = document.createElement('iframe');
                iframe.src = src;
                iframe.width = '100%';
                iframe.height = '100%';
                iframe.style.border = '0';
                iframe.loading = 'lazy';
                iframe.allowFullscreen = true;
                iframe.referrerPolicy = 'strict-origin-when-cross-origin';
                iframe.title = 'Mapa pobočky Libor Kříž - Kňovice 74';
                container.innerHTML = '';
                container.appendChild(iframe);
            });
        });
    }

    function initLightbox() {
        const triggers = document.querySelectorAll('[data-lightbox]');
        if (triggers.length === 0) return;

        const modal = document.createElement('div');
        modal.className = 'lightbox-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', 'Zvětšené schéma');
        modal.innerHTML = `
            <button type="button" class="lightbox-close" aria-label="Zavřít zvětšený obrázek">
                <i class="fa-solid fa-xmark"></i>
            </button>
            <div class="lightbox-scroll">
                <img src="" alt="">
            </div>
            <p class="lightbox-hint">Pro zavření klikněte mimo obrázek nebo na křížek.</p>
        `;
        document.body.appendChild(modal);

        const imgEl = modal.querySelector('img');
        const closeBtn = modal.querySelector('.lightbox-close');

        function closeModal() {
            modal.classList.remove('is-open');
        }

        function openModal(src, alt) {
            if (!src) return;
            imgEl.src = src;
            imgEl.alt = alt || '';
            modal.classList.add('is-open');
        }

        triggers.forEach(trigger => {
            trigger.addEventListener('click', function (e) {
                e.preventDefault();
                const src = trigger.getAttribute('data-lightbox') || trigger.getAttribute('href');
                const innerImg = trigger.querySelector('img');
                const alt = innerImg ? innerImg.alt : trigger.getAttribute('data-alt') || '';
                openModal(src, alt);
            });
        });

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', function (e) {
            if (e.target === modal) closeModal();
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        initHeader();
        initSlideshows();
        initVideoSlots();
        initMapToggle();
        initLightbox();
    });
})();

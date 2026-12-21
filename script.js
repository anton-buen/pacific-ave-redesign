/**
 * Pacific Avelex — Space Taft
 * 2026 UI/UX Interactive Controller (Vanilla ES6+)
 */
document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    /* ----------------------------------------------------------------------
       Toast Utility
       ---------------------------------------------------------------------- */
    let toastTimer = null;
    function showToast(message) {
        let toast = document.getElementById('site-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'site-toast';
            toast.className = 'site-toast';
            toast.setAttribute('role', 'status');
            toast.setAttribute('aria-live', 'polite');
            toast.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M20 6L9 17l-5-5" />
                </svg>
                <span class="site-toast-text"></span>
            `;
            document.body.appendChild(toast);
        }
        const textEl = toast.querySelector('.site-toast-text');
        if (textEl) textEl.textContent = message;
        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove('is-visible');
        }, 3400);
    }

    /* ----------------------------------------------------------------------
       1. Global Shell: Nav State, Sticky Header, Scroll Hairline, Drawer, Pill
       ---------------------------------------------------------------------- */
    function initGlobalShell() {
        const rawPage = window.location.pathname.split('/').pop();
        const currentPage = (!rawPage || rawPage === '') ? 'index.html' : rawPage;

        document.querySelectorAll('.nav-link, .mobile-drawer-link').forEach((link) => {
            const href = link.getAttribute('href');
            if (href === currentPage) {
                link.classList.add('active');
                link.setAttribute('aria-current', 'page');
            } else {
                link.classList.remove('active');
                link.removeAttribute('aria-current');
            }
        });

        // Sticky Header Condensation + Scroll Progress Hairline
        const header = document.querySelector('.site-header');
        const progressBar = document.querySelector('.scroll-progress');
        let ticking = false;

        const updateScrollUI = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            if (header) {
                header.classList.toggle('is-scrolled', scrollTop > 28);
            }
            if (progressBar) {
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
                progressBar.style.setProperty('--scroll-ratio', ratio.toFixed(4));
            }
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(updateScrollUI);
                ticking = true;
            }
        }, { passive: true });
        window.addEventListener('resize', updateScrollUI, { passive: true });
        updateScrollUI();

        // Full-Screen Mobile Drawer
        const menuBtn = document.getElementById('mobile-menu-btn');
        const drawer = document.getElementById('mobile-drawer');
        const closeBtn = document.getElementById('mobile-drawer-close');

        const setDrawerOpen = (open) => {
            if (!drawer || !menuBtn) return;
            drawer.classList.toggle('is-open', open);
            drawer.setAttribute('aria-hidden', String(!open));
            menuBtn.setAttribute('aria-expanded', String(open));
            document.body.classList.toggle('lock-scroll', open);
            if (open && closeBtn) {
                closeBtn.focus();
            } else if (!open) {
                menuBtn.focus();
            }
        };

        if (menuBtn && drawer) {
            menuBtn.addEventListener('click', () => {
                const isOpen = drawer.classList.contains('is-open');
                setDrawerOpen(!isOpen);
            });
            if (closeBtn) {
                closeBtn.addEventListener('click', () => setDrawerOpen(false));
            }
            drawer.querySelectorAll('a').forEach((link) => {
                link.addEventListener('click', () => setDrawerOpen(false));
            });
            window.addEventListener('resize', () => {
                if (window.innerWidth > 1024 && drawer.classList.contains('is-open')) {
                    drawer.classList.remove('is-open');
                    drawer.setAttribute('aria-hidden', 'true');
                    menuBtn.setAttribute('aria-expanded', 'false');
                    document.body.classList.remove('lock-scroll');
                }
            });
        }

        // Safe Anchor Smooth Scroll & Placeholder '#' Guard
        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener('click', (e) => {
                const targetHref = anchor.getAttribute('href');
                if (!targetHref || targetHref === '#') {
                    e.preventDefault();
                    const noticeId = anchor.getAttribute('data-vault-notice');
                    if (noticeId) {
                        const noticeEl = document.getElementById(noticeId);
                        if (noticeEl) {
                            noticeEl.classList.add('is-visible');
                        }
                        showToast('Document coming soon — request a copy via our Leasing Desk.');
                    }
                    return;
                }
                const targetEl = document.querySelector(targetHref);
                if (targetEl) {
                    e.preventDefault();
                    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        // Collapsible Speculative Redesign Portfolio Pill
        const pill = document.getElementById('portfolio-pill');
        const pillTrigger = document.getElementById('portfolio-pill-trigger');
        if (pill && pillTrigger) {
            pillTrigger.addEventListener('click', (e) => {
                e.stopPropagation();
                const expanded = pill.classList.toggle('is-expanded');
                pillTrigger.setAttribute('aria-expanded', String(expanded));
            });
            document.addEventListener('click', (e) => {
                if (pill.classList.contains('is-expanded') && !pill.contains(e.target)) {
                    pill.classList.remove('is-expanded');
                    pillTrigger.setAttribute('aria-expanded', 'false');
                }
            });
        }

        // Global Escape Key Handler for Drawer & Portfolio Pill
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (drawer && drawer.classList.contains('is-open')) {
                    setDrawerOpen(false);
                }
                if (pill && pill.classList.contains('is-expanded')) {
                    pill.classList.remove('is-expanded');
                    if (pillTrigger) pillTrigger.setAttribute('aria-expanded', 'false');
                }
            }
        });
    }

    /* ----------------------------------------------------------------------
       2. Homepage Ken Burns Hero Slideshow + Animated Progress Bar
       ---------------------------------------------------------------------- */
    function initHeroSlideshow() {
        const stage = document.getElementById('hero-stage');
        if (!stage) return;

        const slides = Array.from(stage.querySelectorAll('.hero-slide'));
        const tabs = Array.from(stage.querySelectorAll('.hero-slide-tab'));
        const prevBtn = document.getElementById('hero-prev');
        const nextBtn = document.getElementById('hero-next');
        const captionText = document.getElementById('hero-caption-text');
        const captionIndex = document.getElementById('hero-caption-index');
        const progressFill = document.getElementById('hero-progress-fill');

        if (slides.length === 0) return;

        const SLIDE_DURATION = 5500;
        let activeIdx = 0;
        let elapsed = 0;
        let lastTick = performance.now();
        let isPaused = false;

        const goToSlide = (index) => {
            activeIdx = (index + slides.length) % slides.length;
            elapsed = 0;

            slides.forEach((slide, idx) => {
                slide.classList.toggle('is-active', idx === activeIdx);
            });
            tabs.forEach((tab, idx) => {
                const active = idx === activeIdx;
                tab.classList.toggle('is-active', active);
                tab.setAttribute('aria-selected', String(active));
            });

            const currentSlide = slides[activeIdx];
            if (captionText) {
                captionText.textContent = currentSlide.getAttribute('data-caption') || currentSlide.alt;
            }
            if (captionIndex) {
                captionIndex.textContent = `0${activeIdx + 1} / 0${slides.length}`;
            }
            if (progressFill) {
                progressFill.style.width = '0%';
            }
        };

        tabs.forEach((tab, idx) => {
            tab.addEventListener('click', () => goToSlide(idx));
        });
        if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(activeIdx - 1));
        if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(activeIdx + 1));

        stage.addEventListener('mouseenter', () => { isPaused = true; });
        stage.addEventListener('mouseleave', () => { isPaused = false; lastTick = performance.now(); });
        stage.addEventListener('focusin', () => { isPaused = true; });
        stage.addEventListener('focusout', () => { isPaused = false; lastTick = performance.now(); });

        const tick = (now) => {
            const delta = now - lastTick;
            lastTick = now;

            if (!isPaused) {
                elapsed += delta;
                if (progressFill) {
                    const pct = Math.min((elapsed / SLIDE_DURATION) * 100, 100);
                    progressFill.style.width = `${pct.toFixed(1)}%`;
                }
                if (elapsed >= SLIDE_DURATION) {
                    goToSlide(activeIdx + 1);
                }
            }
            window.requestAnimationFrame(tick);
        };

        goToSlide(0);
        window.requestAnimationFrame(tick);
    }

    /* ----------------------------------------------------------------------
       3. Declarative Category / Year Filter Pills
       ---------------------------------------------------------------------- */
    function initFilterGroups() {
        document.querySelectorAll('[data-filter-group]').forEach((groupEl) => {
            const groupName = groupEl.getAttribute('data-filter-group');
            const buttons = Array.from(groupEl.querySelectorAll('[data-filter]'));
            const items = Array.from(document.querySelectorAll(`[data-filter-target="${groupName}"]`));
            const statusEl = document.querySelector(`[data-filter-status="${groupName}"]`);

            if (buttons.length === 0 || items.length === 0) return;

            const applyFilter = (filterVal) => {
                let visibleCount = 0;
                buttons.forEach((btn) => {
                    const active = btn.getAttribute('data-filter') === filterVal;
                    btn.classList.toggle('is-active', active);
                    btn.setAttribute('aria-pressed', String(active));
                });

                items.forEach((item) => {
                    const cat = item.getAttribute('data-category');
                    const match = filterVal === 'all' || cat === filterVal;
                    item.hidden = !match;
                    if (match) visibleCount += 1;
                });

                if (statusEl) {
                    const noun = statusEl.getAttribute('data-noun') || 'items';
                    statusEl.textContent = `Showing ${visibleCount} of ${items.length} ${noun}`;
                }
            };

            buttons.forEach((btn) => {
                btn.addEventListener('click', () => {
                    applyFilter(btn.getAttribute('data-filter') || 'all');
                });
            });
        });
    }

    /* ----------------------------------------------------------------------
       4. space-taft.html: Floating Sub-Nav Scroll-Spy
       ---------------------------------------------------------------------- */
    function initSubNavSpy() {
        const subNavLinks = Array.from(document.querySelectorAll('.sub-nav-pill[href^="#"]'));
        if (subNavLinks.length === 0) return;

        const sections = subNavLinks
            .map((link) => document.querySelector(link.getAttribute('href')))
            .filter(Boolean);

        if (sections.length === 0) return;

        const setActivePill = (id) => {
            subNavLinks.forEach((link) => {
                const match = link.getAttribute('href') === `#${id}`;
                link.classList.toggle('is-active', match);
                if (match) {
                    const bar = link.closest('.sub-nav-bar');
                    if (bar) {
                        const targetLeft = link.offsetLeft - (bar.clientWidth / 2) + (link.clientWidth / 2);
                        bar.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
                    }
                }
            });
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActivePill(entry.target.id);
                }
            });
        }, {
            rootMargin: '-20% 0px -65% 0px',
            threshold: 0
        });

        sections.forEach((sec) => observer.observe(sec));
    }

    /* ----------------------------------------------------------------------
       5. space-taft.html: Building Features Crossfade Gallery
       ---------------------------------------------------------------------- */
    function initFeaturesGallery() {
        const mainImg = document.getElementById('main-feature-img');
        const mainTitle = document.getElementById('main-feature-title');
        const mainCount = document.getElementById('main-feature-count');
        const thumbs = Array.from(document.querySelectorAll('.feature-thumb-btn'));

        if (!mainImg || thumbs.length === 0) return;

        let currentIndex = 0;
        let autoplayTimer = null;

        const selectFeature = (index) => {
            currentIndex = (index + thumbs.length) % thumbs.length;
            const btn = thumbs[currentIndex];
            const nextSrc = btn.getAttribute('data-src');
            const nextTitle = btn.getAttribute('data-title') || '';

            thumbs.forEach((t, idx) => {
                const active = idx === currentIndex;
                t.classList.toggle('is-active', active);
                t.setAttribute('aria-selected', String(active));
            });

            if (mainImg.getAttribute('src') !== nextSrc) {
                mainImg.classList.add('is-fading');
                setTimeout(() => {
                    mainImg.setAttribute('src', nextSrc);
                    mainImg.setAttribute('alt', nextTitle);
                    if (mainTitle) mainTitle.textContent = nextTitle;
                    if (mainCount) mainCount.textContent = `0${currentIndex + 1} / 0${thumbs.length}`;
                    mainImg.classList.remove('is-fading');
                }, 160);
            } else {
                if (mainTitle) mainTitle.textContent = nextTitle;
                if (mainCount) mainCount.textContent = `0${currentIndex + 1} / 0${thumbs.length}`;
            }
        };

        const startAuto = () => {
            clearInterval(autoplayTimer);
            autoplayTimer = setInterval(() => {
                selectFeature(currentIndex + 1);
            }, 4600);
        };

        thumbs.forEach((btn, idx) => {
            btn.addEventListener('click', () => {
                selectFeature(idx);
                startAuto();
            });
        });

        const container = mainImg.closest('.features-showcase');
        if (container) {
            container.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
            container.addEventListener('mouseleave', startAuto);
        }

        selectFeature(0);
        startAuto();
    }

    /* ----------------------------------------------------------------------
       6. space-taft.html: Interactive Zoom & Pan Blueprint Lightbox Modal
       ---------------------------------------------------------------------- */
    function initBlueprintLightbox() {
        const triggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));
        const modal = document.getElementById('blueprint-lightbox');
        if (triggers.length === 0 || !modal) return;

        const canvas = document.getElementById('lightbox-canvas');
        const img = document.getElementById('lightbox-img');
        const titleEl = document.getElementById('lightbox-title');
        const zoomReadout = document.getElementById('zoom-readout');
        const zoomInBtn = document.getElementById('zoom-in-btn');
        const zoomOutBtn = document.getElementById('zoom-out-btn');
        const zoomResetBtn = document.getElementById('zoom-reset-btn');
        const openRawLink = document.getElementById('lightbox-open-raw');
        const closeBtn = document.getElementById('lightbox-close-btn');

        let scale = 1;
        let panX = 0;
        let panY = 0;
        let isDragging = false;
        let startX = 0;
        let startY = 0;
        let lastTrigger = null;

        const MIN_SCALE = 1;
        const MAX_SCALE = 3.5;

        const applyTransform = () => {
            if (scale <= 1) {
                panX = 0;
                panY = 0;
            } else {
                const maxPanX = (canvas.clientWidth * (scale - 1)) * 0.55;
                const maxPanY = (canvas.clientHeight * (scale - 1)) * 0.55;
                panX = Math.max(-maxPanX, Math.min(maxPanX, panX));
                panY = Math.max(-maxPanY, Math.min(maxPanY, panY));
            }
            img.style.transform = `translate3d(${panX.toFixed(1)}px, ${panY.toFixed(1)}px, 0) scale(${scale.toFixed(2)})`;
            if (zoomReadout) {
                zoomReadout.textContent = `${Math.round(scale * 100)}%`;
            }
        };

        const setZoom = (nextScale) => {
            scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, nextScale));
            applyTransform();
        };

        const openLightbox = (src, title, triggerEl) => {
            lastTrigger = triggerEl || null;
            img.setAttribute('src', src);
            img.setAttribute('alt', title || 'Architectural Plan');
            if (titleEl) titleEl.textContent = title || 'Architectural Plan';
            if (openRawLink) openRawLink.setAttribute('href', src);
            scale = 1;
            panX = 0;
            panY = 0;
            applyTransform();
            modal.classList.add('is-open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.classList.add('lock-scroll');
            if (closeBtn) closeBtn.focus();
        };

        const closeLightbox = () => {
            if (!modal.classList.contains('is-open')) return;
            modal.classList.remove('is-open');
            modal.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('lock-scroll');
            if (lastTrigger) lastTrigger.focus();
        };

        triggers.forEach((trigger) => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                const src = trigger.getAttribute('data-lightbox-src') || trigger.getAttribute('href');
                const title = trigger.getAttribute('data-lightbox-title') || 'Blueprint Inspection';
                openLightbox(src, title, trigger);
            });
        });

        if (zoomInBtn) zoomInBtn.addEventListener('click', () => setZoom(scale + 0.4));
        if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => setZoom(scale - 0.4));
        if (zoomResetBtn) zoomResetBtn.addEventListener('click', () => {
            scale = 1;
            panX = 0;
            panY = 0;
            applyTransform();
        });
        if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeLightbox();
        });

        if (canvas) {
            canvas.addEventListener('wheel', (e) => {
                e.preventDefault();
                const delta = e.deltaY < 0 ? 0.25 : -0.25;
                setZoom(scale + delta);
            }, { passive: false });

            canvas.addEventListener('pointerdown', (e) => {
                if (scale <= 1) {
                    setZoom(1.8);
                    return;
                }
                isDragging = true;
                startX = e.clientX - panX;
                startY = e.clientY - panY;
                canvas.classList.add('is-dragging');
                canvas.setPointerCapture(e.pointerId);
            });

            canvas.addEventListener('pointermove', (e) => {
                if (!isDragging) return;
                panX = e.clientX - startX;
                panY = e.clientY - startY;
                applyTransform();
            });

            const endDrag = () => {
                isDragging = false;
                canvas.classList.remove('is-dragging');
            };
            canvas.addEventListener('pointerup', endDrag);
            canvas.addEventListener('pointercancel', endDrag);
        }

        document.addEventListener('keydown', (e) => {
            if (!modal.classList.contains('is-open')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === '+' || e.key === '=') setZoom(scale + 0.4);
            if (e.key === '-') setZoom(scale - 0.4);
            if (e.key === '0') {
                scale = 1;
                panX = 0;
                panY = 0;
                applyTransform();
            }
        });
    }

    /* ----------------------------------------------------------------------
       7. space-taft.html: Interactive Units Comparison Matrix
       ---------------------------------------------------------------------- */
    function initUnitComparison() {
        const toggleBtns = Array.from(document.querySelectorAll('.compare-toggle-btn[data-unit-id]'));
        const drawer = document.getElementById('unit-compare-drawer');
        const tableContainer = document.getElementById('unit-compare-table-wrap');
        const compareAllBtn = document.getElementById('compare-all-btn');
        const compareClearBtn = document.getElementById('compare-clear-btn');

        if (toggleBtns.length === 0 || !drawer || !tableContainer) return;

        const UNIT_SPECS = {
            '17sqm': {
                title: '17sqm Condormitel',
                area: '17 sqm',
                beds: '3 Beds',
                kitchen: 'Included',
                bath: 'Toilet & Bath',
                storage: 'Built-in Closet',
                study: 'Dedicated Study Table',
                query: '17sqm'
            },
            '19sqm': {
                title: '19sqm Condormitel',
                area: '19 sqm',
                beds: '4 Beds',
                kitchen: 'Included',
                bath: 'Toilet & Bath',
                storage: 'Built-in Closet',
                study: 'Dedicated Study Table',
                query: '19sqm'
            },
            '20sqm': {
                title: '20sqm Condormitel',
                area: '20 sqm',
                beds: '4 Beds',
                kitchen: 'Included',
                bath: 'Toilet & Bath',
                storage: 'Built-in Closet',
                study: 'Dedicated Study Table',
                query: '20sqm'
            }
        };

        const selected = new Set();

        const renderComparison = () => {
            toggleBtns.forEach((btn) => {
                const id = btn.getAttribute('data-unit-id');
                const active = selected.has(id);
                btn.setAttribute('aria-pressed', String(active));
                const labelSpan = btn.querySelector('.compare-btn-label');
                if (labelSpan) labelSpan.textContent = active ? 'Comparing' : 'Compare';
                const card = btn.closest('.unit-explorer-card');
                if (card) card.classList.toggle('is-compared', active);
            });

            if (selected.size === 0) {
                drawer.hidden = true;
                tableContainer.innerHTML = '';
                return;
            }

            const units = Array.from(selected).map((id) => UNIT_SPECS[id]).filter(Boolean);
            drawer.hidden = false;

            const headers = units.map((u) => `<th>${u.title}</th>`).join('');
            const row = (label, key) => `
                <tr>
                    <th>${label}</th>
                    ${units.map((u) => `<td>${u[key]}</td>`).join('')}
                </tr>
            `;
            const actionRow = `
                <tr>
                    <th>Direct Inquiry</th>
                    ${units.map((u) => `
                        <td>
                            <a href="contact.html?unit=${u.query}" class="btn btn-primary btn-sm">Inquire ${u.area}</a>
                        </td>
                    `).join('')}
                </tr>
            `;

            tableContainer.innerHTML = `
                <table class="unit-compare-table">
                    <thead>
                        <tr>
                            <th>Specification</th>
                            ${headers}
                        </tr>
                    </thead>
                    <tbody>
                        ${row('Floor Area', 'area')}
                        ${row('Bed Capacity', 'beds')}
                        ${row('Kitchen Provision', 'kitchen')}
                        ${row('Sanitary Facility', 'bath')}
                        ${row('Wardrobe', 'storage')}
                        ${row('Workspace', 'study')}
                        ${actionRow}
                    </tbody>
                </table>
            `;
        };

        toggleBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-unit-id');
                if (selected.has(id)) {
                    selected.delete(id);
                } else {
                    selected.add(id);
                }
                renderComparison();
            });
        });

        if (compareAllBtn) {
            compareAllBtn.addEventListener('click', () => {
                Object.keys(UNIT_SPECS).forEach((k) => selected.add(k));
                renderComparison();
                drawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            });
        }

        if (compareClearBtn) {
            compareClearBtn.addEventListener('click', () => {
                selected.clear();
                renderComparison();
            });
        }
    }

    /* ----------------------------------------------------------------------
       8. updates.html & downloads.html: In-Page PDF Quick-Preview Modal
       ---------------------------------------------------------------------- */
    function initPdfPreviewModal() {
        const triggers = Array.from(document.querySelectorAll('[data-pdf-preview]'));
        const modal = document.getElementById('pdf-preview-modal');
        if (triggers.length === 0 || !modal) return;

        const titleEl = document.getElementById('pdf-modal-title');
        const bodyEl = document.getElementById('pdf-modal-body');
        const downloadBtn = document.getElementById('pdf-modal-download');
        const closeBtn = document.getElementById('pdf-modal-close');
        let lastTrigger = null;

        const closeModal = () => {
            if (!modal.classList.contains('is-open')) return;
            modal.classList.remove('is-open');
            modal.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('lock-scroll');
            if (lastTrigger) lastTrigger.focus();
        };

        triggers.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                lastTrigger = btn;

                const pdfUrl = btn.getAttribute('data-pdf-url') || '#';
                const docTitle = btn.getAttribute('data-pdf-title') || 'Document Preview';
                const docDate = btn.getAttribute('data-pdf-date') || '';
                const docThumb = btn.getAttribute('data-pdf-thumb') || '';
                const docDesc = btn.getAttribute('data-pdf-desc') || '';
                const pdfAvailable = btn.getAttribute('data-pdf-available') === 'true';

                if (titleEl) {
                    titleEl.textContent = docDate ? `${docTitle} — ${docDate}` : docTitle;
                }
                if (downloadBtn) {
                    downloadBtn.setAttribute('href', pdfUrl);
                }

                if (bodyEl) {
                    if (pdfAvailable) {
                        bodyEl.innerHTML = `<iframe class="pdf-iframe" src="${pdfUrl}" title="${docTitle}"></iframe>`;
                    } else {
                        bodyEl.innerHTML = `
                            <div class="pdf-fallback-card">
                                <div class="pdf-fallback-thumb">
                                    <img src="${docThumb}" alt="${docTitle}" />
                                </div>
                                <div class="pdf-fallback-info">
                                    <span class="eyebrow">${docDate || 'Archival Bulletin'}</span>
                                    <h4>${docTitle}</h4>
                                    <p>${docDesc}</p>
                                    <div class="pdf-path-chip">${pdfUrl}</div>
                                    <div>
                                        <a href="contact.html?unit=general" class="btn btn-outline btn-sm">Request Archival Copy via Leasing Desk</a>
                                    </div>
                                </div>
                            </div>
                        `;
                    }
                }

                modal.classList.add('is-open');
                modal.setAttribute('aria-hidden', 'false');
                document.body.classList.add('lock-scroll');
                if (closeBtn) closeBtn.focus();
            });
        });

        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('is-open')) {
                closeModal();
            }
        });
    }

    /* ----------------------------------------------------------------------
       9. contact.html: Copy-to-Clipboard, ?unit= Pre-Fill & Live Validation
       ---------------------------------------------------------------------- */
    function initContactPage() {
        // Copy-to-Clipboard Buttons
        document.querySelectorAll('[data-copy]').forEach((btn) => {
            btn.addEventListener('click', async () => {
                const value = btn.getAttribute('data-copy') || '';
                const labelEl = btn.querySelector('.copy-btn-label');
                try {
                    if (navigator.clipboard && navigator.clipboard.writeText) {
                        await navigator.clipboard.writeText(value);
                    } else {
                        const temp = document.createElement('textarea');
                        temp.value = value;
                        document.body.appendChild(temp);
                        temp.select();
                        document.execCommand('copy');
                        document.body.removeChild(temp);
                    }
                    btn.classList.add('is-copied');
                    if (labelEl) labelEl.textContent = 'Copied';
                    showToast(`Copied: ${value}`);
                    setTimeout(() => {
                        btn.classList.remove('is-copied');
                        if (labelEl) labelEl.textContent = 'Copy';
                    }, 2000);
                } catch (_) {
                    showToast('Unable to copy automatically.');
                }
            });
        });

        const form = document.getElementById('contact-form');
        if (!form) return;

        const unitSelect = document.getElementById('unit-select');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        const messageInput = document.getElementById('message');
        const prefillBanner = document.getElementById('prefill-banner');
        const prefillBannerText = document.getElementById('prefill-banner-text');
        const prefillClearBtn = document.getElementById('prefill-clear-btn');
        const successState = document.getElementById('form-success-state');
        const successSummary = document.getElementById('form-success-summary');
        const resetBtn = document.getElementById('form-reset-btn');

        const UNIT_TEMPLATES = {
            '17sqm': {
                label: '17sqm Unit (3 Beds)',
                message: 'Hello Space Taft Leasing Team, I would like to inquire about current rates, unit availability, and viewing schedules for the 17sqm condormitel unit (3 beds).'
            },
            '19sqm': {
                label: '19sqm Unit (4 Beds)',
                message: 'Hello Space Taft Leasing Team, I would like to inquire about current rates, unit availability, and viewing schedules for the 19sqm condormitel unit (4 beds).'
            },
            '20sqm': {
                label: '20sqm Unit (4 Beds)',
                message: 'Hello Space Taft Leasing Team, I would like to inquire about current rates, unit availability, and viewing schedules for the 20sqm condormitel unit (4 beds).'
            },
            'retail-rent': {
                label: 'Commercial Retail Space — For Rent',
                message: 'Hello Space Taft Commercial Team, I would like to inquire about leasing commercial retail space on the Ground / Mezzanine Floor at Space Taft.'
            },
            'retail-sale': {
                label: 'Commercial Retail Space — For Sale',
                message: 'Hello Space Taft Commercial Team, I would like to inquire about commercial space for sale (Ground Floor 160 sqm / Mezzanine 224 sqm) at Space Taft.'
            },
            'application-form': {
                label: 'Document Request — Application Form',
                message: 'Hello Space Taft Leasing Team, please send me a copy of the Space Taft Application Form along with current leasing requirements.'
            },
            'lease-agreement': {
                label: 'Document Request — Sample Lease Agreement',
                message: 'Hello Space Taft Leasing Team, please send me a copy of the Sample Lease Agreement so I may review the standard terms and conditions.'
            },
            'general': {
                label: 'General Inquiry',
                message: ''
            }
        };

        let messageManuallyEdited = false;
        if (messageInput) {
            messageInput.addEventListener('input', () => {
                messageManuallyEdited = true;
            });
        }

        const applyUnitPrefill = (rawKey, fromUrl = false) => {
            const key = (rawKey || '').toLowerCase().trim();
            const entry = UNIT_TEMPLATES[key];
            if (!entry || !unitSelect) return;

            unitSelect.value = key;
            if (messageInput && (!messageManuallyEdited || fromUrl) && entry.message) {
                messageInput.value = entry.message;
            }
            if (prefillBanner && prefillBannerText && key !== 'general') {
                prefillBanner.hidden = false;
                prefillBannerText.textContent = `Pre-filled inquiry: ${entry.label}`;
            } else if (prefillBanner) {
                prefillBanner.hidden = true;
            }
        };

        const params = new URLSearchParams(window.location.search);
        const queryUnit = params.get('unit');
        if (queryUnit) {
            applyUnitPrefill(queryUnit, true);
        }

        if (unitSelect) {
            unitSelect.addEventListener('change', () => {
                applyUnitPrefill(unitSelect.value, false);
            });
        }

        if (prefillClearBtn) {
            prefillClearBtn.addEventListener('click', () => {
                if (unitSelect) unitSelect.value = 'general';
                if (messageInput) messageInput.value = '';
                messageManuallyEdited = false;
                if (prefillBanner) prefillBanner.hidden = true;
                if (window.history && window.history.replaceState) {
                    window.history.replaceState({}, '', window.location.pathname);
                }
            });
        }

        // Real-Time Validation
        const validators = {
            name: (val) => {
                if (!val.trim()) return 'Please enter your full name.';
                if (val.trim().length < 2) return 'Name must be at least 2 characters.';
                return '';
            },
            email: (val) => {
                if (!val.trim()) return 'Please enter your email address.';
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim())) {
                    return 'Please enter a valid email address (e.g., name@domain.com).';
                }
                return '';
            },
            phone: (val) => {
                if (!val.trim()) return '';
                const digits = val.replace(/\D/g, '');
                if (!/^[+\d\s()-]+$/.test(val) || digits.length < 7) {
                    return 'Please enter a valid phone number (at least 7 digits).';
                }
                return '';
            },
            message: (val) => {
                if (!val.trim()) return 'Please enter your inquiry message.';
                if (val.trim().length < 10) return 'Please provide at least 10 characters of detail.';
                return '';
            }
        };

        const validateField = (input) => {
            if (!input) return true;
            const rule = validators[input.name];
            if (!rule) return true;
            const errorMsg = rule(input.value);
            const errorEl = document.getElementById(`${input.id}-error`);

            if (errorMsg) {
                input.classList.add('is-invalid');
                input.classList.remove('is-valid');
                input.setAttribute('aria-invalid', 'true');
                if (errorEl) errorEl.textContent = errorMsg;
                return false;
            }
            input.classList.remove('is-invalid');
            if (input.value.trim() !== '') {
                input.classList.add('is-valid');
            } else {
                input.classList.remove('is-valid');
            }
            input.setAttribute('aria-invalid', 'false');
            if (errorEl) errorEl.textContent = '';
            return true;
        };

        [nameInput, emailInput, phoneInput, messageInput].forEach((input) => {
            if (!input) return;
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => {
                if (input.classList.contains('is-invalid') || input.classList.contains('is-valid')) {
                    validateField(input);
                }
            });
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const validName = validateField(nameInput);
            const validEmail = validateField(emailInput);
            const validPhone = validateField(phoneInput);
            const validMessage = validateField(messageInput);

            if (!validName || !validEmail || !validPhone || !validMessage) {
                const firstInvalid = [nameInput, emailInput, phoneInput, messageInput].find(
                    (el) => el && el.classList.contains('is-invalid')
                );
                if (firstInvalid) firstInvalid.focus();
                return;
            }

            const topicLabel = unitSelect
                ? unitSelect.options[unitSelect.selectedIndex].text
                : 'General Inquiry';

            form.hidden = true;
            if (prefillBanner) prefillBanner.hidden = true;
            if (successState) {
                successState.hidden = false;
                if (successSummary) {
                    successSummary.textContent = `Thank you, ${nameInput.value.trim()}. Your inquiry regarding "${topicLabel}" has been logged for our leasing team (${emailInput.value.trim()}).`;
                }
            }
            showToast('Inquiry submitted — thank you for contacting Space Taft.');
        });

        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                form.reset();
                [nameInput, emailInput, phoneInput, messageInput].forEach((el) => {
                    if (!el) return;
                    el.classList.remove('is-invalid', 'is-valid');
                    el.removeAttribute('aria-invalid');
                });
                messageManuallyEdited = false;
                if (successState) successState.hidden = true;
                form.hidden = false;
                if (nameInput) nameInput.focus();
            });
        }
    }

    /* ----------------------------------------------------------------------
       Boot All Modules
       ---------------------------------------------------------------------- */
    initGlobalShell();
    initHeroSlideshow();
    initFilterGroups();
    initSubNavSpy();
    initFeaturesGallery();
    initBlueprintLightbox();
    initUnitComparison();
    initPdfPreviewModal();
    initContactPage();
});

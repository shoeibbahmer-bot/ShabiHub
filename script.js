/* =====================================================
   Shabihub — site interactions
   ===================================================== */

(function () {
    'use strict';

    /* ---------- Mobile navigation ---------- */

    const nav = document.querySelector('.site-nav');
    const burger = document.querySelector('.burger');
    const backdrop = document.querySelector('.nav-backdrop');

    function closeNav() {
        if (!nav) return;
        nav.classList.remove('is-open');
        if (backdrop) backdrop.classList.remove('is-open');
        if (burger) burger.innerHTML = '<i class="fa-solid fa-bars"></i>';
        document.body.style.overflow = '';
    }

    if (burger && nav) {
        burger.addEventListener('click', function () {
            const open = nav.classList.toggle('is-open');
            if (backdrop) backdrop.classList.toggle('is-open', open);
            burger.innerHTML = open
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
            document.body.style.overflow = open ? 'hidden' : '';
        });
    }

    if (backdrop) backdrop.addEventListener('click', closeNav);

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeNav();
    });

    /* ---------- Dropdowns (tap to open on touch / small screens) ---------- */

    document.querySelectorAll('.nav__item--has-menu > .nav__link').forEach(function (link) {
        link.addEventListener('click', function (e) {
            if (window.innerWidth > 980) return;
            e.preventDefault();
            const item = link.parentElement;
            const wasOpen = item.classList.contains('is-open');
            document.querySelectorAll('.nav__item.is-open').forEach(function (el) {
                el.classList.remove('is-open');
            });
            if (!wasOpen) item.classList.add('is-open');
        });
    });

    /* ---------- Sticky header shadow ---------- */

    const header = document.querySelector('.site-header');

    if (header) {
        const onScroll = function () {
            header.classList.toggle('is-stuck', window.scrollY > 8);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    /* ---------- Reveal on scroll ---------- */

    const revealables = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window && revealables.length) {
        const io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-in');
                io.unobserve(entry.target);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

        revealables.forEach(function (el, i) {
            el.style.transitionDelay = (i % 4) * 90 + 'ms';
            io.observe(el);
        });
    } else {
        revealables.forEach(function (el) {
            el.classList.add('is-in');
        });
    }

    /* ---------- Animated counters ---------- */

    function runCounter(el) {
        const target = parseFloat(el.dataset.count || '0');
        const suffix = el.dataset.suffix || '';
        const duration = 1500;
        const start = performance.now();

        function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = target % 1 === 0
                ? Math.round(target * eased)
                : (target * eased).toFixed(1);
            el.textContent = value + suffix;
            if (progress < 1) requestAnimationFrame(tick);
        }

        requestAnimationFrame(tick);
    }

    const counters = document.querySelectorAll('[data-count]');

    if ('IntersectionObserver' in window && counters.length) {
        const co = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                runCounter(entry.target);
                co.unobserve(entry.target);
            });
        }, { threshold: 0.5 });

        counters.forEach(function (el) {
            co.observe(el);
        });
    } else {
        counters.forEach(runCounter);
    }

    /* ---------- Testimonial slider ---------- */

    const quotes = Array.prototype.slice.call(document.querySelectorAll('.quote'));
    const dotsWrap = document.querySelector('.dots');

    if (quotes.length && dotsWrap) {
        let index = 0;
        let timer = null;

        quotes.forEach(function (_, i) {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.setAttribute('aria-label', 'Testimonial ' + (i + 1));
            dot.addEventListener('click', function () {
                show(i);
                restart();
            });
            dotsWrap.appendChild(dot);
        });

        const dots = Array.prototype.slice.call(dotsWrap.children);

        function show(i) {
            index = (i + quotes.length) % quotes.length;
            quotes.forEach(function (q, n) {
                q.classList.toggle('is-active', n === index);
            });
            dots.forEach(function (d, n) {
                d.classList.toggle('is-active', n === index);
            });
        }

        function restart() {
            clearInterval(timer);
            timer = setInterval(function () {
                show(index + 1);
            }, 6000);
        }

        show(0);
        restart();
    }

    /* ---------- FAQ accordion ---------- */

    document.querySelectorAll('.faq__q').forEach(function (btn) {
        btn.setAttribute('aria-expanded', 'false');
        btn.addEventListener('click', function () {
            const item = btn.parentElement;
            const wasOpen = item.classList.contains('is-open');

            item.parentElement.querySelectorAll('.faq__item.is-open').forEach(function (el) {
                el.classList.remove('is-open');
                const q = el.querySelector('.faq__q');
                if (q) q.setAttribute('aria-expanded', 'false');
            });

            if (!wasOpen) {
                item.classList.add('is-open');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    /* ---------- Contact form (front-end only) ---------- */

    document.querySelectorAll('form[data-demo-form]').forEach(function (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const ok = form.querySelector('.form__ok');
            if (ok) {
                ok.classList.add('is-visible');
                ok.textContent =
                    'Thanks! Your enquiry has been recorded. Our team will reach out within one business day.';
            }
            form.reset();
        });
    });

    /* ---------- Close mobile nav on link tap ---------- */

    document.querySelectorAll('.site-nav a').forEach(function (a) {
        a.addEventListener('click', function () {
            if (window.innerWidth <= 980 && !a.parentElement.classList.contains('nav__item--has-menu')) {
                closeNav();
            }
        });
    });

    /* ---------- Footer year ---------- */

    document.querySelectorAll('[data-year]').forEach(function (el) {
        el.textContent = new Date().getFullYear();
    });
})();

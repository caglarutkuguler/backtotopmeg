/**
 * Smart Scroll Buttons
 * Single vanilla-JS controller shared by the Back to Top and Scroll to Bottom
 * buttons, on both the front office and the back office.
 */
(function () {
    'use strict';

    var KNOWN_EFFECTS = ['none', 'spin', 'spin-inverse', 'zoom'];

    // The PrestaShop back office top bar/header sits at a z-index around
    // 1000-1050 depending on the theme. Keep our button above it there,
    // without forcing an unnecessarily high value on the front office.
    var ADMIN_MIN_Z_INDEX = 10000;

    function applyCommonStyles(el, settings, verticalSide) {
        var theme = settings.theme === 'default' ? 'default' : 'fawesome';

        el.classList.add('ps-scrollbtn--theme-' + theme);
        if (KNOWN_EFFECTS.indexOf(settings.effect) !== -1) {
            el.classList.add('ps-scrollbtn--effect-' + settings.effect);
        }

        var zIndex = settings.isAdmin ? Math.max(settings.zIndex, ADMIN_MIN_Z_INDEX) : settings.zIndex;

        el.style.backgroundColor = settings.background;
        el.style.color = settings.color;
        el.style.height = settings.height + 'px';
        el.style.width = settings.width + 'px';
        el.style.lineHeight = settings.height + 'px';
        el.style.fontSize = Math.round(settings.height * 0.45) + 'px';
        el.style.zIndex = zIndex;
        el.style.right = settings.marginX + 'px';
        el.style[verticalSide] = settings.marginY + 'px';
    }

    function bindClick(el, settings, getTargetScrollTop) {
        el.addEventListener('click', function (e) {
            e.preventDefault();
            var top = getTargetScrollTop();
            if (settings.scrollAnimation > 0) {
                window.scrollTo({ top: top, behavior: 'smooth' });
            } else {
                window.scrollTo(0, top);
            }
        });
    }

    // How far the page has been read, 0 to 100: 0 at the top, 100 when the end of the page is in view.
    function readingProgress() {
        var doc = document.documentElement;
        var track = Math.max(doc.scrollHeight, document.body ? document.body.scrollHeight : 0) - window.innerHeight;
        if (track <= 0) {
            return 100;
        }

        return Math.max(0, Math.min(100, Math.round((window.scrollY / track) * 1000) / 10));
    }

    // A ring that follows the outline of the button and fills with the reading progress.
    // It is drawn once and only its dash length changes on scroll - no animation of its own,
    // so there is nothing to switch off for visitors who prefer reduced motion.
    function addProgressRing(el, settings) {
        var NS = 'http://www.w3.org/2000/svg';
        var w = Math.max(1, settings.width);
        var h = Math.max(1, settings.height);
        var stroke = Math.max(2, Math.round(Math.min(w, h) / 13));
        var svg = document.createElementNS(NS, 'svg');
        var shape;

        svg.setAttribute('class', 'ps-scrollbtn__ring');
        svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
        svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('focusable', 'false');
        if (settings.theme === 'default') {
            shape = document.createElementNS(NS, 'ellipse');
            shape.setAttribute('cx', w / 2);
            shape.setAttribute('cy', h / 2);
            shape.setAttribute('rx', (w - stroke) / 2);
            shape.setAttribute('ry', (h - stroke) / 2);
            // Start at twelve o'clock like a clock hand.
            shape.setAttribute('transform', 'rotate(-90 ' + (w / 2) + ' ' + (h / 2) + ')');
        } else {
            shape = document.createElementNS(NS, 'rect');
            shape.setAttribute('x', stroke / 2);
            shape.setAttribute('y', stroke / 2);
            shape.setAttribute('width', w - stroke);
            shape.setAttribute('height', h - stroke);
            shape.setAttribute('rx', Math.max(0, w * 0.25 - stroke / 2));
            shape.setAttribute('ry', Math.max(0, h * 0.25 - stroke / 2));
        }
        shape.setAttribute('fill', 'none');
        shape.setAttribute('stroke', settings.progressColor || '#25B9D7');
        shape.setAttribute('stroke-width', stroke);
        shape.setAttribute('pathLength', '100');
        shape.setAttribute('stroke-dasharray', '0 100');
        svg.appendChild(shape);
        el.appendChild(svg);
        el.classList.add('ps-scrollbtn--progress');

        return shape;
    }

    function initBackToTop(settings) {
        if (!settings || !settings.enabled) {
            return;
        }
        var el = document.getElementById('backToTop');
        if (!el) {
            return;
        }

        // Some back office themes wrap hook output in a container with its own
        // transform/positioning context, which traps position:fixed children
        // and breaks stacking order (e.g. hidden behind the top bar). Moving
        // the button to be a direct child of <body> avoids that entirely.
        document.body.appendChild(el);

        applyCommonStyles(el, settings, 'bottom');

        var ring = settings.progress ? addProgressRing(el, settings) : null;

        function refresh() {
            el.classList.toggle('ps-scrollbtn--visible', window.scrollY > 600);
            if (ring) {
                ring.setAttribute('stroke-dasharray', readingProgress() + ' 100');
            }
        }

        window.addEventListener('scroll', refresh, { passive: true });
        if (ring) {
            window.addEventListener('resize', refresh);
        }
        refresh();

        bindClick(el, settings, function () {
            return 0;
        });
    }

    function initScrollToBottom(settings) {
        if (!settings || !settings.enabled) {
            return;
        }
        var el = document.getElementById('scrollToBottom');
        if (!el) {
            return;
        }

        document.body.appendChild(el);

        applyCommonStyles(el, settings, 'top');

        function refresh() {
            var nearBottom = (window.scrollY + window.innerHeight) >= (document.documentElement.scrollHeight - 2);
            el.classList.toggle('ps-scrollbtn--visible', !nearBottom);
        }

        window.addEventListener('scroll', refresh, { passive: true });
        window.addEventListener('resize', refresh);
        refresh();

        bindClick(el, settings, function () {
            return document.documentElement.scrollHeight;
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        initBackToTop(window.backToTopSettings);
        initScrollToBottom(window.scrollToBottomSettings);
    });
})();

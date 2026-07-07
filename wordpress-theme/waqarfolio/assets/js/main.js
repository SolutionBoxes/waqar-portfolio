/**
 * Waqarfolio front-end behaviour. No dependencies.
 * Respects prefers-reduced-motion: reveals and counters snap to final state.
 */
(function () {
	"use strict";

	var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

	/* Navbar: gain background + shadow after scrolling. */
	var navbar = document.getElementById("wf-navbar");
	function onScroll() {
		if (!navbar) return;
		navbar.classList.toggle("wf-scrolled", window.scrollY > 24);
	}
	window.addEventListener("scroll", onScroll, { passive: true });
	onScroll();

	/* Mobile menu. */
	var toggle = document.getElementById("wf-menu-toggle");
	var overlay = document.getElementById("wf-mobile-overlay");
	var menu = document.getElementById("wf-mobile-menu");

	function setMenu(open) {
		if (!toggle || !overlay || !menu) return;
		toggle.setAttribute("aria-expanded", open ? "true" : "false");
		toggle.classList.toggle("wf-open", open);
		overlay.classList.toggle("wf-visible", open);
		document.body.style.overflow = open ? "hidden" : "";
	}

	if (toggle && overlay) {
		toggle.addEventListener("click", function () {
			setMenu(toggle.getAttribute("aria-expanded") !== "true");
		});
		overlay.addEventListener("click", function (e) {
			if (e.target === overlay) setMenu(false);
		});
		overlay.querySelectorAll("a").forEach(function (link) {
			link.addEventListener("click", function () {
				setMenu(false);
			});
		});
		document.addEventListener("keydown", function (e) {
			if ("Escape" === e.key) setMenu(false);
		});
	}

	/* Counter animation. */
	function animateCounter(el) {
		var target = parseFloat(el.dataset.target || "0");
		var prefix = el.dataset.prefix || "";
		var suffix = el.dataset.suffix || "";
		if (reducedMotion) {
			el.textContent = prefix + target.toLocaleString() + suffix;
			return;
		}
		var duration = 2000;
		var start = null;
		function step(ts) {
			if (!start) start = ts;
			var progress = Math.min((ts - start) / duration, 1);
			var eased = 1 - Math.pow(1 - progress, 3);
			el.textContent = prefix + Math.floor(eased * target).toLocaleString() + suffix;
			if (progress < 1) requestAnimationFrame(step);
		}
		requestAnimationFrame(step);
	}

	/* One observer drives reveals, counters, bars and charts. */
	var revealTargets = document.querySelectorAll(".wf-reveal, .wf-stagger");

	if (reducedMotion || !("IntersectionObserver" in window)) {
		revealTargets.forEach(function (el) {
			el.classList.add("wf-in");
		});
		document.querySelectorAll(".wf-counter").forEach(animateCounter);
		document.querySelectorAll(".wf-bar").forEach(function (bar) {
			bar.style.height = bar.dataset.height + "%";
		});
		document.querySelectorAll(".wf-bar-h").forEach(function (bar) {
			bar.style.width = bar.dataset.width + "%";
		});
		document.querySelectorAll(".wf-chart-line, .wf-chart-area, .wf-chart-dot").forEach(function (el) {
			el.classList.add("wf-in");
		});
	} else {
		var observer = new IntersectionObserver(
			function (entries) {
				entries.forEach(function (entry) {
					if (!entry.isIntersecting) return;
					var el = entry.target;
					el.classList.add("wf-in");

					el.querySelectorAll(".wf-counter").forEach(animateCounter);
					el.querySelectorAll(".wf-bar").forEach(function (bar) {
						bar.style.height = bar.dataset.height + "%";
					});
					el.querySelectorAll(".wf-bar-h").forEach(function (bar) {
						bar.style.width = bar.dataset.width + "%";
					});
					el.querySelectorAll(".wf-chart-line, .wf-chart-area, .wf-chart-dot").forEach(function (part) {
						part.classList.add("wf-in");
					});

					observer.unobserve(el);
				});
			},
			{ threshold: 0.2, rootMargin: "0px 0px -40px 0px" }
		);

		revealTargets.forEach(function (el) {
			observer.observe(el);
		});
	}

	/* Hero stagger delays. */
	document.querySelectorAll(".wf-stagger").forEach(function (el, i) {
		el.style.transitionDelay = 100 + i * 120 + "ms";
	});
})();

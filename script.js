(function() {
	const root = document.documentElement;
	const themeToggle = document.getElementById('themeToggle');
	const navToggle = document.getElementById('navToggle');
	const navMenu = document.getElementById('nav-menu');
	const links = Array.from(document.querySelectorAll('.nav-menu a[href^="#"]'));

	// Theme
	const savedTheme = localStorage.getItem('theme');
	if (savedTheme === 'light') root.classList.add('light');
	if (savedTheme === 'dark') root.classList.remove('light');
	function setTheme(next) {
		if (next === 'light') root.classList.add('light');
		else root.classList.remove('light');
		localStorage.setItem('theme', next);
	}
	if (themeToggle) {
		themeToggle.addEventListener('click', () => {
			const isLight = root.classList.toggle('light');
			localStorage.setItem('theme', isLight ? 'light' : 'dark');
		});
	}

	// Mobile nav
	if (navToggle && navMenu) {
		navToggle.addEventListener('click', () => {
			const open = navMenu.classList.toggle('open');
			navToggle.setAttribute('aria-expanded', String(open));
		});
	}

	// Smooth scroll with header offset
	const header = document.querySelector('.site-header');
	function getHeaderOffset() { return header ? header.getBoundingClientRect().height + 8 : 0; }
	function smoothScrollTo(id) {
		const el = document.querySelector(id);
		if (!el) return;
		const y = el.getBoundingClientRect().top + window.pageYOffset - getHeaderOffset();
		window.scrollTo({ top: y, behavior: 'smooth' });
	}
	links.forEach(link => {
		link.addEventListener('click', (e) => {
			e.preventDefault();
			smoothScrollTo(link.getAttribute('href'));
			if (navMenu && navMenu.classList.contains('open')) {
				navMenu.classList.remove('open');
				navToggle && navToggle.setAttribute('aria-expanded', 'false');
			}
		});
	});

	// Active link highlighting
	const sectionIds = links.map(a => a.getAttribute('href')).filter(Boolean);
	const sections = sectionIds.map(id => document.querySelector(id)).filter(Boolean);
	const observer = new IntersectionObserver((entries) => {
		entries.forEach(entry => {
			const id = '#' + entry.target.id;
			const anchor = links.find(l => l.getAttribute('href') === id);
			if (!anchor) return;
			if (entry.isIntersecting) {
				links.forEach(l => l.classList.remove('active'));
				anchor.classList.add('active');
			}
		});
	}, { rootMargin: '-50% 0px -45% 0px', threshold: 0 });
	sections.forEach(section => observer.observe(section));

	// Footer year
	const yearEl = document.getElementById('year');
	if (yearEl) yearEl.textContent = String(new Date().getFullYear());

	// Contact form validation + mailto fallback
	const form = document.getElementById('contactForm');
	if (form) {
		const status = document.getElementById('formStatus');
		form.addEventListener('submit', (e) => {
			e.preventDefault();
			const name = document.getElementById('name');
			const email = document.getElementById('email');
			const message = document.getElementById('message');
			const nameError = document.getElementById('nameError');
			const emailError = document.getElementById('emailError');
			const messageError = document.getElementById('messageError');

			let valid = true;
			nameError.textContent = '';
			emailError.textContent = '';
			messageError.textContent = '';

			if (!name.value.trim()) { nameError.textContent = 'Please enter your name.'; valid = false; }
			if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { emailError.textContent = 'Please enter a valid email.'; valid = false; }
			if (!message.value.trim()) { messageError.textContent = 'Please enter a message.'; valid = false; }

			if (!valid) return;

			const subject = encodeURIComponent(`Portfolio inquiry from ${name.value.trim()}`);
			const body = encodeURIComponent(`${message.value.trim()}\n\n— ${name.value.trim()} (${email.value.trim()})`);
			const mailto = `mailto:mohammadbilalhassan67@gmail.com?subject=${subject}&body=${body}`;

			status.textContent = 'Opening your email client...';
			window.location.href = mailto;
		});
	}
})();
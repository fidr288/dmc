(function () {
	const currentPage = window.location.pathname.split('/').pop() || 'index.html';

	const links = [
		{ href: 'index.html', label: 'Home 主页' },
		{ href: 'about.html', label: 'About 关于' },
		{ href: 'fees.html', label: 'Fees 收费' },
		{ href: 'resources.html', label: 'Resources 资源' }
	];

	const mount = document.getElementById('site-nav');
	if (!mount) return;

	const navItems = links
		.map(function (link) {
			const activeClass = link.href === currentPage ? ' class="active"' : '';
			return `<li><a href="${link.href}"${activeClass}>${link.label}</a></li>`;
		})
		.join('');

	mount.outerHTML = `
		<header class="site-header">
			<div class="container nav-inner" id="modern-nav-inner">
				<a href="index.html" class="brand-logo">
					<span class="brand-text">
						<strong>Dominion Medical Centre</strong>
						<span>Mt Roskill &middot; English / 普通话 / 粤语</span>
					</span>
				</a>

				<button type="button" class="nav-toggle" id="nav-toggle-btn" aria-label="Toggle menu" aria-expanded="false">
					<i class="fas fa-bars" aria-hidden="true"></i>
				</button>

				<ul class="nav-links">
					${navItems}
				</ul>

				<div class="nav-actions">
					<a href="https://form.jotform.com/241368526496063" class="btn btn-secondary btn-sm">Enrol 注册</a>
					<a href="https://form.jotform.com/230626496244055" class="btn btn-primary btn-sm">Book Online 预约</a>
				</div>
			</div>
		</header>
	`;

	const toggleBtn = document.getElementById('nav-toggle-btn');
	const navInner = document.getElementById('modern-nav-inner');
	if (toggleBtn && navInner) {
		toggleBtn.addEventListener('click', function () {
			const open = navInner.classList.toggle('is-open');
			toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
		});
	}
})();

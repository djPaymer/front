(() => {
	const d = (() => { try { return window.top.document; } catch(e) { return document; } })();

	// только портал (в портале есть portal-ribbon, в дизайнере есть обычный ribbon)
	if (!d.querySelector('visiology-designer-portal-ribbon') || d.querySelector('visiology-designer-ribbon')) return;

	const hide = el => el && el.style.setProperty('display', 'none', 'important');
	const kill = () => {
		hide(d.querySelector('#exports')); // кнопка на панели портала
		d.querySelectorAll('.p-menuitem, .p-menu-item, .p-contextmenu-item').forEach(li => {
			if ((li.textContent || '').replace(/\s+/g,' ').trim().toLowerCase() === 'экспортировать') hide(li);
		});
	};

	kill();
	new MutationObserver(kill).observe(d.documentElement, { subtree: true, childList: true });
})();
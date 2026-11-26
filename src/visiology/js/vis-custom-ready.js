function visLoadCSS(path) {
	return new Promise((resolve, reject) => {
		const link = document.createElement('link');
		link.rel = 'stylesheet';
		link.href = `${path}?_=${Date.now()}`; // cache buster
		link.onload = resolve;
		link.onerror = () => reject(new Error(`Не удалось загрузить ${path}`));
		document.head.appendChild(link);
	});
}

function visLoadJS(path) {
	return new Promise((resolve, reject) => {
		const script = document.createElement('script');
		script.src = `${path}?_=${Date.now()}`; // cache buster
		script.async = true;
		script.onload = resolve;
		script.onerror = () => reject(new Error(`Не удалось загрузить ${path}`));
		document.body.appendChild(script);
	});
}

// Использование с async/await
(async () => {
	try {
		await visLoadCSS('/admin/portal/assets/visiology/vis-custom-styles.min.css');
		await visLoadJS('/admin/portal/assets/visiology/vis-custom-scripts.min.js');
	} catch (err) {
		console.error(err);
	}
})();
(function($){
	function returnTag({ src = '' }) {
		if (src !== "") {
			$('head').append(
				$('<script/>', {
					attr: {
						type: 'text/javascript',
						src: `${src}?_=${Date.now()}`, // cache buster
						defer: ''
					}
				})
			);
		}
	}

	function eachScripts(scripts = null) {
		if (typeof scripts !== "undefined") {
			if (typeof scripts === "object" && Array.isArray(scripts)) {
				scripts.forEach(function(itemScript) {
					if ($(`script[src="${itemScript}"]`).length == 0) {
						returnTag({ src: `${itemScript}` });
					}
				});
			} else if (typeof scripts === "string") {
				if ($(`script[src="${scripts}"]`).length == 0) {
					returnTag({ src: `${scripts}` });
				}
			}
		}
	}

	async function loadScripts() {
		const jsLoadJson = [
			{
				"load": "/admin/portal/assets/front/js/dashboard-lib.min.js",
				"async": {
					"load": [
						"/admin/portal/assets/front/js/dashboard-clear.min.js",
						"/admin/portal/assets/front/js/classes/class-alert.min.js",
						"/admin/portal/assets/front/js/classes/class-kpi.min.js",
						"/admin/portal/assets/front/js/classes/class-progress.min.js",
						"/admin/portal/assets/front/js/classes/class-tab.min.js",
						"/admin/portal/assets/front/js/widgets/widget-cube-map.min.js",
						"/admin/portal/assets/front/js/widgets/widget-dashboard-grid.min.js",
						"/admin/portal/assets/front/js/widgets/widget-datatables.min.js",
						"/admin/portal/assets/front/js/widgets/widget-header.min.js",
						"/admin/portal/assets/front/js/widgets/widget-leaflet.min.js"
					],
					"await": {
						"load": [
							"/admin/portal/assets/front/js/vendors/vendor-calendar.min.js",
							"/admin/portal/assets/front/js/vendors/vendor-error.min.js",
							"/admin/portal/assets/front/js/dashboard-scripts.min.js"
						]
					}
				}
			}
		];

		if (typeof jsLoadJson === "object" && Array.isArray(jsLoadJson)) {
			jsLoadJson.forEach(function(script) {
				if (typeof script === "object") {
					if (script.hasOwnProperty('load')) {
						returnTag({ src: `${script.load}` });
					}

					if (script.hasOwnProperty('async')) {
						if (script.async.hasOwnProperty('await')) {
							async function load() {
								await new Promise(function(resolve, reject) {
									eachScripts(script.async.load);
									resolve(200);
								});

								eachScripts(script.async.await.load);
							}

							load();
						} else {
							eachScripts(script.async.load);
						}
					}
				} else {
					if ($(`script[src="${script}"]`).length == 0) {
						returnTag({ src: `${script}` });
					}
				}
			});
		}
	}

	loadScripts();
}(jQuery));

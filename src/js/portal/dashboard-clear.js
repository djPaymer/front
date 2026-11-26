rmc.dashboardClear = function() {
	let $dClearSheet = {
		array: {
			widgets: $('.va-widgets-container .va-widget-body'),
			guid: [],
			modal: [],
			offcanvas: [],
			watermark: []
		},
		selector: {
			css: '',
			data: '',
			style: ''
		}
	};

	if ($dClearSheet.array.widgets.length) {
		$dClearSheet.array.widgets.each((idx, el) => $dClearSheet.array.guid.push($(el).attr('id')));
		$dClearSheet.selector.data = '[data-source-guid]' + $dClearSheet.array.guid.map(guid => `:not([data-source-guid="${guid}"])`).join('');
		$dClearSheet.selector.style = '[id^="styleId-"]' + $dClearSheet.array.guid.map(guid => `:not(#styleId-${guid})`).join('');

		$(`${$dClearSheet.selector.style}`).each(function() {
			$(this).remove();
		});

		if ($('#dashboard-isolation, .va-widget.va-widget--isolation').length) {
			$dClearSheet.renderer = [];

			$(`.modal${$dClearSheet.selector.data}`).each(function() {
				$dClearSheet.array.modal.push($(this).attr('id'));
			});

			if ($('#dashboard-isolation').length) {
				$dClearSheet.renderer.push($('#dashboard-isolation'));
			} else {
				$('.va-widget.va-widget--isolation').each(function() {
					$dClearSheet.renderer.push($(this));
				});
			}

			// Remove modals, offcanvas and watermark with use DashboardRenderer()
			$dClearSheet.renderer.forEach($renderer => {
				if ($.fn.isDashboardRenderer($renderer)) {
					let renderer = $renderer.DashboardRenderer();

					if (renderer.$watermark.length) {
						renderer.$watermark.forEach($watermark => {
							if ($dClearSheet.array.watermark.includes($($watermark).attr('id'))) {
								renderer.destroyWatermark($watermark);
							}
						});
					}

					if (renderer.$offcanvas.length) {
						renderer.$offcanvas.forEach($offcanvas => {
							if ($dClearSheet.array.offcanvas.includes($($offcanvas).attr('id'))) {
								renderer.destroyOffcanvas($offcanvas);
							}
						});
					}

					if (renderer.$modals.length) {
						renderer.$modals.forEach($modal => {
							if ($dClearSheet.array.modal.includes($($modal).attr('id'))) {
								renderer.destroyModal($modal);
							}
						});
					}
				}
			});
		}

		setTimeout(function() {
			// Remove all html with [data-source-guid] from other sheets
			if ($(`${$dClearSheet.selector.data}`).length) {
				$(`${$dClearSheet.selector.data}`).each(function() {
					$(this).remove();
				});
			}
		}, 0);
	}
}
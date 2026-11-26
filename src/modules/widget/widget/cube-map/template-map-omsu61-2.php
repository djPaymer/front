<?
	$modulePath = "widget/widget/cube-map";
	include "modules/includes.php";
?>
<? if (isset($widgetData_omsu61) && count($widgetData_omsu61) > 0): ?>
	<script type="text/javascript">
		(function($){
			let w = <?= json_encode($widgetData_omsu61["w"][1]); ?>;

			w.data.primaryData.items = <?= json_encode($widgetData_omsu61["data"][1]); ?>;

			w.dataSource = w.data.primaryData.items.filter(item => item.values[0] > 0);
			w.dataSource.lastItem = w.dataSource[w.dataSource.length - 1];

			function renderMap({ action = "", renderTo = null, w = {} }) {
				if ((action === "destroy") || (action === "update")) {
					renderTo.dashboardCubeMapRender('destroy');
				}

				if ((!action || action === "create") || (action === "update")) {
					renderTo.dashboardCubeMapRender(
						'create', {
							dataSource: (w.dataSource ?? w.data.primaryData.items),
							general: w.general,
							options: w.props
						}
					);
				}
			}

			let $renderTo = $(`#${w.general.renderTo}`);
			let $widgetHeader = ($(`#widget-${w.general.renderTo} .va-widget-header`).length) ? $(`#widget-${w.general.renderTo} .va-widget-header`) : undefined;

			if (typeof $widgetHeader !== "undefined") {
				if (!($widgetHeader.siblings('.icon-group').length)) {
					$widgetHeader.after(
						$('<div/>', {
							class: 'icon-group',
							html: [
								$('<button/>', {
									class: 'btn btn-sm btn-secondary',
									attr: {
										'data-map-omsu61': 'false'
									},
									html: 'ОМСУ 39'
								}),
								$('<button/>', {
									class: 'btn btn-sm btn-primary',
									attr: {
										'data-map-omsu61': 'true'
									},
									html: 'ОМСУ 61'
								})
							]
						})
					);
				}
			}

			$(document)
				.off('click', `#widget-${w.general.renderTo} .va-widget-header-container [data-map-omsu61]`)
				.on('click', `#widget-${w.general.renderTo} .va-widget-header-container [data-map-omsu61]`, function() {
					w.props.msTemplateOmsu61Map = (($(this).attr('data-map-omsu61').toString() ?? 'false') === 'true') ? true : false;
					w.props.msSelectDataByMapCellWithActiveCell = (($(this).attr('data-map-omsu61').toString() ?? 'false') !== 'true') ? true : false;

					$(this)
						.addClass('btn-primary').removeClass('btn-secondary')
						.siblings('[data-map-omsu61]')
							.removeClass('btn-primary').addClass('btn-secondary');

					renderMap({
						'action': 'update',
						'renderTo': $renderTo,
						'w': w
					});
				});

			renderMap({
				'action': 'create',
				'renderTo': $renderTo,
				'w': w
			});
		}(jQuery));
	</script>
<? endif; ?>

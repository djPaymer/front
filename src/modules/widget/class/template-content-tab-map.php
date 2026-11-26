<?
	$modulePath = "widget/class";
	include "modules/includes.php";
?>
<script type="text/javascript">
	async function renderTab(renderTo) {
		while (
			$('#43714a41bb614b7495a83d212d0af4fc .map__body.ready').children().length === 0 || 
			$('#f2d3a9a5450e4f2fbfd6ca611c05526a .map__body.ready').children().length === 0
		) {
			await new Promise(resolve => setTimeout(resolve, 20));
		}

		document.lib.renderTab({
			general: {
				renderTo: `${renderTo}`,
				navType: 'hide'
			},
			tabs: [
				{
					nav: {
						title: 'Регион'
					},
					navId: `tab-source-43714a41bb614b7495a83d212d0af4fc`,
					tabId: `tab-pane-43714a41bb614b7495a83d212d0af4fc`,
					content: [
						'<b>Описание:</b><ul><li>Нажатие на карте по клетке города "г. Красноярск" открывает карту города по районам.</li></ul><hr>',
						{
							widgetId: 'tab-pane-43714a41bb614b7495a83d212d0af4fc-widget',
							widgetHeight: '846px'
						}
					]
				},
				{
					nav: {
						title: 'Город'
					},
					navId: `tab-source-f2d3a9a5450e4f2fbfd6ca611c05526a`,
					tabId: `tab-pane-f2d3a9a5450e4f2fbfd6ca611c05526a`,
					content: [
						'<b>Описание:</b><ul><li>Нажатие по кнопке "Вернуться" открывает карту региона.</li></ul><hr>',
						$('<p/>', {
							html: [
								$('<button/>', {
									attr: {
										'type': 'button',
										'data-bs-toggle': 'tab-nav',
										'data-bs-target': `#tab-source-43714a41bb614b7495a83d212d0af4fc`
									},
									class: 'btn btn-secondary',
									html: [
										$('<i/>', { class: 'fa fa-chevron-left' }),
										$('<span/>', { html: '&nbsp;Вернуться' })
									]
								})
							]
						}),
						{
							widgetId: 'tab-pane-f2d3a9a5450e4f2fbfd6ca611c05526a-widget',
							widgetHeight: '846px'
						}
					]
				}
			]
		});
	}

	renderTab('lcpq05y25femmsmjgijk5kdsyz93g6im');
</script>

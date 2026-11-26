<?
	$modulePath = "widget/widget/cube-map";
	include "modules/includes.php";
?>
<? if (isset($widgetData_omsu) && count($widgetData_omsu) > 0): ?>
	<script type="text/javascript">
		(function($){
			let w = <?= json_encode($widgetData_omsu["w"]); ?>;

			w.data.primaryData.items = <?= json_encode($widgetData_omsu["data"]); ?>;
			w.data.primaryData.items.lastItem = w.data.primaryData.items[w.data.primaryData.items.length - 1];

			// w.props.msLegendHiddenTitle = true;
			// w.props.msLegendMinimize = false;

			w.props.msCellItemData = function({ value = null, data = null }) {
				return `${value.toFixed(0)}%`;
			};

			w.props.msGetBodyItemTooltip = function({ map = null, data = null, column = null }) {
				return `
					<div class="map__tooltip__header">
						${data.templates['name'] + map.options.msNamingPostfix}
					</div>
					<div class="map__tooltip__body">
						<span class="map__tooltip--series-name">Процент достижения:</span><span>${data[column].toFixed(0)}%</span>
					</div>`;
			};

			w.props.msClick = function($target) {
				console.log('- w.props.msClick =', $target.data('ОМСУ'));
			};

			w.props.msClickLegend = function($target) {
				console.log('- w.props.msClickLegend =', $target.data());
			};

			/* Задается в "Пользовательские свойства > Расширенные свойства JSON", ключ "updateScheme" */
			w.props.updateScheme = [
				{
					"area": "1 / 4",
					"update": {
						"templates": {
							"otherNames": [
								"городской округ город Норильск"
							]
						}
					}
				},
				{
					"area": "6 / 3",
					"update": {
						"templates": {
							"otherNames": [
								"городской округ город Дивногорск"
							]
						}
					}
				},
				{
					"area": "6 / 4",
					"update": {
						"templates": {
							"otherNames": [
								"городской округ город Красноярск"
							]
						}
					}
				},
				{
					"area": "6 / 5",
					"update": {
						"templates": {
							"otherNames": [
								"городской округ ЗАТО город Железногорск"
							]
						}
					}
				},
				{
					"area": "6 / 6",
					"update": {
						"templates": {
							"otherNames": [
								"городской округ ЗАТО город Зеленогорск"
							]
						}
					}
				},
				{
					"area": "7 / 3",
					"update": {
						"templates": {
							"otherNames": [
								"городской округ ЗАТО поселок Солнечный"
							]
						}
					}
				}
			];

			$(`#${w.general.renderTo}`).dashboardCubeMapRender(
				'create', {
					dataSource: (w.dataSource ?? w.data.primaryData.items),
					general: w.general,
					options: w.props
				}
			);
		}(jQuery));
	</script>
<? endif; ?>

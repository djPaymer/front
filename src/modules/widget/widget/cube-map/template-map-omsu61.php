<?
	$modulePath = "widget/widget/cube-map";
	include "modules/includes.php";
?>
<? if (isset($widgetData_omsu61) && count($widgetData_omsu61) > 0): ?>
	<script type="text/javascript">
		(function($){
			let w = <?= json_encode($widgetData_omsu61["w"][0]); ?>;

			w.data.primaryData.items = <?= json_encode($widgetData_omsu61["data"][0]); ?>;

			w.dataSource = w.data.primaryData.items.filter(item => item.values[0] > 0);
			w.dataSource.lastItem = w.dataSource[w.dataSource.length - 1];

			w.props.msDataMaxValueDisplayColumn = Math.max(
				...w.dataSource.filter(item => item.values[w.props.msColumns.values.indexOf(w.props.msDisplayColumnName)] !== 'NaN').map(item => item.values[w.props.msColumns.values.indexOf(w.props.msDisplayColumnName)])
			);
			// w.props.msDataMaxValueDisplayColumn = function({ map = null }) {
			// 	return Math.max(
			// 		...map.dataSource.filter(item => item.values[map.options.msColumns.values.indexOf(map.options.msDisplayColumnName)] !== 'NaN').map(item => item.values[map.options.msColumns.values.indexOf(map.options.msDisplayColumnName)])
			// 	);
			// };

			w.props.msItemData = function({ map = null, data = null }) {
				return map.options.msColumns.values.reduce((dict, key) => {
					dict[key] ??= data.values[map.options.msColumns.values.indexOf(key)] == 'NaN' ? 0 : data.values[map.options.msColumns.values.indexOf(key)];
					return dict;
				}, map.options.msColumns.keys.reduce((dict, key) => {
					dict[key] ??= data.keys[map.options.msColumns.keys.indexOf(key)];
					return dict;
				}, Object.assign({}, map.options.msDataTemplate)));
			};

			w.props.msCellItemData = function({ value = null, data = null }) {
				return `${value.toLocaleString("ru-RU", { style: "unit", unit: "percent", maximumFractionDigits: 0 }).replace('NaN', 0)}`;
			};

			w.props.msGetBodyItemTooltip = function({ map = null, data = null, column = null }) {
				return `
					<div class="map__tooltip__header">
						${data.templates[map.options.msNamingKey] + map.options.msNamingPostfix}
					</div>
					<div class="map__tooltip__body tooltip-inner--expanded">
						<table width="100%" class="text-sm-start">
							<tr class="messages messages__total background--linear-gradient" data-color-text="${document.lib.getTextColor('#053c8e')}">
								<td><b>Всего&nbsp;сообщений<br>в&nbsp;статусе&nbsp;ВЫПОЛНЕНО</b></td>
								<td>${data['Всего сообщений в статусе ВЫПОЛНЕНО'].toLocaleString("ru-RU")}</td>
							</tr>
							<tr class="messages messages__work background--linear-gradient" data-color-text="${document.lib.getTextColor('#7115b7')}">
								<td><b>Получена обратная связь</b></td>
								<td>${data['Получена обратная связь'].toLocaleString("ru-RU")}</td>
							</tr>
							<tr class="messages messages__done background--linear-gradient" data-color-text="${document.lib.getTextColor('#07818f')}">
								<td><b>Заявитель удовлетворен</b></td>
								<td>${data['Заявитель удовлетворен'].toLocaleString("ru-RU")}</td>
							</tr>
							<tr class="messages messages__process${data['% удовлетворенности'] === 100 ? 'ed' : 'ing'} background--linear-gradient" data-color-text="${document.lib.getTextColor(data['% удовлетворенности'] === 100 ? '#38a169' : '#d64545')}">
								<td><b>%&nbsp;исполнения</b></td>
								<td>${data['% удовлетворенности'].toLocaleString("ru-RU", {style:"unit",unit:"percent",maximumFractionDigits: 0})}</td>
							</tr>
						</table>
					</div>`;
			};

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

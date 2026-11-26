<?
	$modulePath = "widget/widget/cube-map";
	include "modules/includes.php";
?>
<? if (isset($widgetData_iokk) && count($widgetData_iokk) > 0): ?>
	<script type="text/javascript">
		(function($){
			let w = <?= json_encode($widgetData_iokk["w"][1]); ?>;

			w.data.primaryData.items = <?= json_encode($widgetData_iokk["data"][1]); ?>;
			w.data.primaryData.items.lastItem = w.data.primaryData.items[w.data.primaryData.items.length - 1];

			w.props.msCellItemData = function({ value = null, data = null }) {
				return `${value.toLocaleString("ru-RU")}<br><small>из</small>&nbsp;${data['Всего поступило сообщений'].toLocaleString("ru-RU")}`;
			};

			w.props.msGetBodyItemTooltip = function({ map = null, data = null, column = null }) {
				return `
					<div class="map__tooltip__header">
						${data.templates[map.options.msNamingKey] + map.options.msNamingPostfix}
					</div>
					<div class="map__tooltip__body tooltip-inner--expanded">
						<table width="100%" class="text-sm-start">
							<tr class="messages messages__total background--linear-gradient" data-color-text="${document.lib.getTextColor('#053c8e')}">
								<td><b>Всего&nbsp;поступило&nbsp;сообщений</b></td>
								<td>${data['Всего поступило сообщений'].toLocaleString("ru-RU")}</td>
							</tr>
							<tr class="messages messages__mod background--linear-gradient" data-color-text="${document.lib.getTextColor('#dd6b20')}">
								<td><b>На модерации</b></td>
								<td>${data['На модерации'].toLocaleString("ru-RU")}</td>
							</tr>
							<tr class="messages messages__work background--linear-gradient" data-color-text="${document.lib.getTextColor('#7115b7')}">
								<td><b>В работе</b></td>
								<td>${data['В работе'].toLocaleString("ru-RU")}</td>
							</tr>
							<tr class="messages messages__done background--linear-gradient" data-color-text="${document.lib.getTextColor('#07818f')}">
								<td><b>Обработано</b></td>
								<td>${data['Обработано'].toLocaleString("ru-RU")}</td>
							</tr>
							<tr class="messages messages__process${data['% исполнения'] === 100 ? 'ed' : 'ing'} background--linear-gradient" data-color-text="${document.lib.getTextColor(data['% удовлетворенности'] === 100 ? '#38a169' : '#d64545')}">
								<td><b>%&nbsp;исполнения</b></td>
								<td>${data['% исполнения'].toLocaleString("ru-RU")}</td>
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

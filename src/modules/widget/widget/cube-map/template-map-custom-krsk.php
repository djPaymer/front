<?
	$modulePath = "widget/widget/cube-map";
	include "modules/includes.php";
?>
<? if (isset($widgetData_custom) && count($widgetData_custom) > 0): ?>
	<script type="text/javascript">
		(function($){
			let w = <?= json_encode($widgetData_custom["w"][0]); ?>;

			w.data.primaryData.items = <?= json_encode($widgetData_custom["data"][0]); ?>;
			w.data.primaryData.items.lastItem = w.data.primaryData.items[w.data.primaryData.items.length - 1];

			w.props.msGetBodyItemTooltip = function({ map = null, data = null, column = null }) {
				console.log(data)
				let r = data['Процент замены'].values !== null ? data['Процент замены'].values : '-';
				return `
					<div class="map__tooltip__header">
						${data['Район НП']}
					</div>
					<div class="map__tooltip__body tooltip-inner--expanded">
						<table width="100%" class="text-sm-start">
							<tr>
								<td><b>Процент замененных: </b></td>
								<td><b>${Math.round(r*10)/10}%</b></td>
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

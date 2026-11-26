<?
	$modulePath = "widget/widget/cube-map";
	include "modules/includes.php";
?>
<? if (isset($widgetData_iokk) && count($widgetData_iokk) > 0): ?>
	<script type="text/javascript">
		(function($){
			let w = <?= json_encode($widgetData_omsu61["w"][2]); ?>;

			w.data.primaryData.items = <?= json_encode($widgetData_omsu61["data"][2]); ?>;
			w.data.primaryData.items.lastItem = w.data.primaryData.items[w.data.primaryData.items.length - 1];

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

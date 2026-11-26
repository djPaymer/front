<? if (isset($itemKpiWidget)): ?>
	<? if (is_array($itemKpiWidget["props"])): ?>
		<div id="widget-body-<?= $itemKpiWidget["code"]; ?>">
			<script type="text/javascript">
				let $ar_<?= hash('md5', $itemKpiWidget["code"]); ?> = [];

				<? foreach ($itemKpiWidget["props"] as $itemKpiProps): ?>
					$ar_<?= hash('md5', $itemKpiWidget["code"]); ?>.push(document.lib.renderKpiTrend(<?= json_encode($itemKpiProps); ?>));
				<? endforeach; ?>

				$('#widget-body-<?= $itemKpiWidget["code"]; ?>').html($ar_<?= hash('md5', $itemKpiWidget["code"]); ?>);
			</script>
		</div>
	<? else: ?>
		<div id="<?= $itemKpiWidget["props"]["general"]["renderTo"]; ?>">
			<script type="text/javascript">
				document.lib.renderKpiTrend(<?= json_encode($itemKpiWidget["props"]); ?>);
			</script>
		</div>
	<? endif; ?>

	<? $itemKpiWidget = null; ?>
<? endif; ?>
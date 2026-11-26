<? if (isset($itemKpiWidget)): ?>
	<? if (is_array($itemKpiWidget["props"])): ?>
		<div id="widget-body-<?= $itemKpiWidget["code"]; ?>">
			<script type="text/javascript">
				let $ar_<?= hash('md5', $itemKpiWidget["code"]); ?> = [];

				<? foreach ($itemKpiWidget["props"] as $itemKpiProps): ?>
					$ar_<?= hash('md5', $itemKpiWidget["code"]); ?>.push(document.lib.renderKpiWidget(<?= json_encode($itemKpiProps); ?>));
				<? endforeach; ?>

				$('#widget-body-<?= $itemKpiWidget["code"]; ?>').html($ar_<?= hash('md5', $itemKpiWidget["code"]); ?>);
			</script>
		</div>
	<? else: ?>
		<script type="text/javascript">
			document.lib.renderKpiWidget(<?= json_encode($itemKpiWidget["props"]); ?>);
		</script>
	<? endif; ?>

	<? $itemKpiWidget = null; ?>
<? endif; ?>
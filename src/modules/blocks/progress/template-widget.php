<? if (isset($itemProgressWidget)): ?>
	<? if (is_array($itemProgressWidget["props"])): ?>
		<div id="widget-body-<?= $itemProgressWidget["code"]; ?>">
			<script type="text/javascript">
				let $ar_<?= hash('md5', $itemProgressWidget["code"]); ?> = [];

				<? foreach ($itemProgressWidget["props"] as $index => $itemProgressProps): ?>
					let props_<?= hash('md5', $itemProgressWidget["code"]); ?>_<?= $index; ?> = <?= json_encode($itemProgressProps); ?>;

					props_<?= hash('md5', $itemProgressWidget["code"]); ?>_<?= $index; ?>.general.renderTo = `widget-body-<?= $itemProgressWidget["code"]; ?>`;
					$ar_<?= hash('md5', $itemProgressWidget["code"]); ?>.push(
						$('<script/>', { type: 'text/javascript', text: `
							document.lib.renderProgress(${document.lib.strStringifyFuncInText(props_<?= hash('md5', $itemProgressWidget["code"]); ?>_<?= $index; ?>)});`
						})
					);
				<? endforeach; ?>

				$('#widget-body-<?= $itemProgressWidget["code"]; ?>').html($ar_<?= hash('md5', $itemProgressWidget["code"]); ?>);
			</script>
		</div>
	<? else: ?>
		<script type="text/javascript">
			document.lib.renderProgress(<?= json_encode($itemProgressWidget["props"]); ?>);
		</script>
	<? endif; ?>

	<? $itemProgressWidget = null; ?>
<? endif; ?>
<? if (isset($itemAlertWidget)): ?>
	<? if (is_array($itemAlertWidget["props"])): ?>
		<div id="widget-body-<?= $itemAlertWidget["code"]; ?>">
			<script type="text/javascript">
				let $ar_<?= hash('md5', $itemAlertWidget["code"]); ?> = [];

				<? foreach ($itemAlertWidget["props"] as $index => $itemAlertProps): ?>
					let props_<?= hash('md5', $itemAlertWidget["code"]); ?>_<?= $index; ?> = <?= json_encode($itemAlertProps); ?>;

					props_<?= hash('md5', $itemAlertWidget["code"]); ?>_<?= $index; ?>.general.renderTo = `widget-body-<?= $itemAlertWidget["code"]; ?>`;
					$ar_<?= hash('md5', $itemAlertWidget["code"]); ?>.push(
						$('<script/>', { type: 'text/javascript', text: `
							document.lib.renderAlert(${document.lib.strStringifyFuncInText(props_<?= hash('md5', $itemAlertWidget["code"]); ?>_<?= $index; ?>)});`
						})
					);
				<? endforeach; ?>

				$('#widget-body-<?= $itemAlertWidget["code"]; ?>').html($ar_<?= hash('md5', $itemAlertWidget["code"]); ?>);
			</script>
		</div>
	<? else: ?>
		<script type="text/javascript">
			document.lib.renderAlert(<?= json_encode($itemAlertWidget["props"]); ?>);
		</script>
	<? endif; ?>

	<? $itemAlertWidget = null; ?>
<? endif; ?>
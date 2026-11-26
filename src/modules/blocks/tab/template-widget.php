<? if (isset($itemTabWidget)): ?>
	<? if (is_array($itemTabWidget["props"])): ?>
		<div id="widget-body-<?= $itemTabWidget["code"]; ?>">
			<script type="text/javascript">
				let $ar_<?= hash('md5', $itemTabWidget["code"]); ?> = [];

				<? foreach ($itemTabWidget["props"] as $index => $itemTabProps): ?>
					let props_<?= hash('md5', $itemTabWidget["code"]); ?>_<?= $index; ?> = <?= json_encode($itemTabProps); ?>;

					props_<?= hash('md5', $itemTabWidget["code"]); ?>_<?= $index; ?>.general.renderTo = `widget-body-<?= $itemTabWidget["code"]; ?>`;
					$ar_<?= hash('md5', $itemTabWidget["code"]); ?>.push(
						$('<script/>', { type: 'text/javascript', text: `
							document.lib.renderTab(${document.lib.strStringifyFuncInText(props_<?= hash('md5', $itemTabWidget["code"]); ?>_<?= $index; ?>)});`
						})
					);
				<? endforeach; ?>

				$('#widget-body-<?= $itemTabWidget["code"]; ?>').html($ar_<?= hash('md5', $itemTabWidget["code"]); ?>);
			</script>
		</div>
	<? else: ?>
		<script type="text/javascript">
			document.lib.renderTab(<?= json_encode($itemTabWidget["props"]); ?>);
		</script>
	<? endif; ?>

	<? $itemTabWidget = null; ?>
<? endif; ?>
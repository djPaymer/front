<? if (isset($widgetDescription)): ?>
	<? if (!empty($widgetDescription["code"])): ?>
		<div class="row">
			<div class="col-12 col-lg-6">
				<?= $widgetDescription["text"]; ?>
			</div>
			<div class="col-12 col-lg-6">
				<?
					$codeData = $widgetDescription["code"];
					include "modules/blocks/forms/template-code.php";
				?>
			</div>
		</div>
	<? else: ?>
		<?= $widgetDescription["text"]; ?>
	<? endif; ?>

	<? $widgetDescription = null; ?>
<? endif; ?>
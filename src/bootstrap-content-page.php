<?
	include "modules/head.php";

	$headerNavData[1]["active"] = true;
	include "modules/widget/template-header.php";
?>
<div class="container">
	<div class="row">
		<div class="col-12 col-lg-3">
			<?
				$widgetData = array(
					"widgetClass" => "va-widget--sidenav sticky-top",
					"headerContainer" => array(
						"title" => "Навигация",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/content/template-sidenav.php"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>

		<div class="col-12 col-lg-9">
			<? if (isset($widgetsData) && count($widgetsData) > 0): ?>
				<? foreach ($widgetsData as $itemWidget): ?>
					<? if (!(array_key_exists("disabled", $itemWidget) && $itemWidget["disabled"] == true)): ?>
						<?
							$widgetData = array(
								"widgetId" => "content-{$itemWidget["code"]}",
								"widgetClass" => "",
								"headerContainer" => array(
									"title" => "{$itemWidget["name"]}",
									"visible" => true
								),
								"bodyContainer" => array(
									"includePath" => "modules/widget/content/template-{$itemWidget["code"]}.php"
								)
							);

							include "modules/widget/template.php";
						?>
					<? endif; ?>
				<? endforeach; ?>
			<? endif; ?>
		</div>
	</div>
</div>
<?
	include "modules/foot.php";
?>

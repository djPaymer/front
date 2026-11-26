<?
	include "modules/head.php";

	$headerNavData[11]["active"] = true;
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
						"includePath" => "modules/widget/class/template-sidenav-alert.php"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>

		<? if (isset($widgetsAlertData) && count($widgetsAlertData) > 0): ?>
			<div class="col-12 col-lg-9">
				<? foreach ($widgetsAlertData as $itemWidget): ?>
					<section id="class-<?= $itemWidget["code"]; ?>">
						<div>
							<? if ($widgetsAlertSections[$itemWidget["code"]]["content"]): ?>
								<?
									$widgetDescription = $widgetsAlertSections[$itemWidget["code"]]["content"];
									$widgetData = array(
										"widgetId" => $itemWidget["code"],
										"bodyId" => "body-" . $itemWidget["code"],
										"headerContainer" => array(
											"title" => $itemWidget["name"],
											"visible" => true
										),
										"bodyContainer" => array(
											"includePath" => "modules/blocks/alert/template-description.php"
										)
									);

									include "modules/widget/template.php";
								?>
							<? else: ?>
								<h2>
									<strong><?= $itemWidget["name"]; ?></strong>
								</h2>
							<? endif; ?>
						</div>
						<? if (isset($widgetsAlertSections[$itemWidget["code"]]) && count($widgetsAlertSections[$itemWidget["code"]]["widgets"]) > 0): ?>
							<div class="mt-3">
								<h2>Примеры использования</h2>
								<div class="row mt-3">
									<? if (count($widgetsAlertSections[$itemWidget["code"]]["widgets"]) > 0): ?>
										<? foreach ($widgetsAlertSections[$itemWidget["code"]]["widgets"] as $itemAlertWidget): ?>
											<div class="col-6 mb-4">
												<?
													$widgetData = array(
														"widgetId" => $itemAlertWidget["code"],
														"bodyId" => "widget-" . $itemAlertWidget["code"],
														"headerContainer" => array(
															"title" => $itemAlertWidget["name"],
															"visible" => true
														),
														"bodyContainer" => array(
															"includePath" => "modules/blocks/alert/template-widget.php"
														)
													);

													include "modules/widget/template.php";
												?>
											</div>
										<? endforeach; ?>
									<? endif; ?>
								</div>
							</div>
						<? endif; ?>
					</section>
				<? endforeach; ?>
			</div>
		<? endif; ?>
	</div>
</div>
<?
	include "modules/foot.php";
?>

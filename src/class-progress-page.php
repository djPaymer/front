<?
	include "modules/head.php";

	$headerNavData[10]["active"] = true;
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
						"includePath" => "modules/widget/class/template-sidenav-progress.php"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>

		<? if (isset($widgetsProgressData) && count($widgetsProgressData) > 0): ?>
			<div class="col-12 col-lg-9">
				<? foreach ($widgetsProgressData as $itemWidget): ?>
					<section id="class-<?= $itemWidget["code"]; ?>">
						<div>
							<? if ($widgetsProgressSections[$itemWidget["code"]]["content"]): ?>
								<?
									$widgetDescription = $widgetsProgressSections[$itemWidget["code"]]["content"];
									$widgetData = array(
										"widgetId" => $itemWidget["code"],
										"bodyId" => "body-" . $itemWidget["code"],
										"headerContainer" => array(
											"title" => $itemWidget["name"],
											"visible" => true
										),
										"bodyContainer" => array(
											"includePath" => "modules/blocks/progress/template-description.php"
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
						<? if (isset($widgetsProgressSections[$itemWidget["code"]]) && count($widgetsProgressSections[$itemWidget["code"]]["widgets"]) > 0): ?>
							<div class="mt-3">
								<h2>Примеры использования</h2>
								<div class="row mt-3">
									<? if (count($widgetsProgressSections[$itemWidget["code"]]["widgets"]) > 0): ?>
										<? foreach ($widgetsProgressSections[$itemWidget["code"]]["widgets"] as $itemProgressWidget): ?>
											<div class="col-3 mb-4">
												<?
													$widgetData = array(
														"widgetId" => $itemProgressWidget["code"],
														"bodyId" => "widget-" . $itemProgressWidget["code"],
														"headerContainer" => array(
															"title" => $itemProgressWidget["name"],
															"visible" => true
														),
														"bodyContainer" => array(
															"includePath" => "modules/blocks/progress/template-widget.php"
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

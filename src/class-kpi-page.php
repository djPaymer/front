<?
	include "modules/head.php";

	$headerNavData[9]["active"] = true;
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
						"includePath" => "modules/widget/class/template-sidenav-kpi.php"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>

		<? if (isset($widgetsKpiData) && count($widgetsKpiData) > 0): ?>
			<div class="col-12 col-lg-9">
				<? foreach ($widgetsKpiData as $itemWidget): ?>
					<section id="class-<?= $itemWidget["code"]; ?>">
						<div>
							<? if ($widgetsKpiSections[$itemWidget["code"]]["content"]): ?>
								<?
									$widgetDescription = $widgetsKpiSections[$itemWidget["code"]]["content"];
									$widgetData = array(
										"widgetId" => $itemWidget["code"],
										"bodyId" => "body-" . $itemWidget["code"],
										"headerContainer" => array(
											"title" => $itemWidget["name"],
											"visible" => true
										),
										"bodyContainer" => array(
											"includePath" => "modules/blocks/kpi/template-description.php"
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
						<? if (isset($widgetsKpiSections[$itemWidget["code"]]) && count($widgetsKpiSections[$itemWidget["code"]]["widgets"]) > 0): ?>
							<div class="mt-3">
								<h2>Примеры использования</h2>
								<div class="row mt-3">
									<? if (count($widgetsKpiSections[$itemWidget["code"]]["widgets"]) > 0): ?>
										<? foreach ($widgetsKpiSections[$itemWidget["code"]]["widgets"] as $itemKpiWidget): ?>
											<div class="col-3 mb-4">
												<?
													if (array_key_exists("type", $itemKpiWidget) && $itemKpiWidget["type"] === "trend") {
														include "modules/blocks/kpi/template-trend-kpi.php";
													} else {
														$widgetData = array(
															"widgetId" => $itemKpiWidget["code"],
															"bodyId" => "widget-" . $itemKpiWidget["code"],
															"headerContainer" => array(
																"title" => $itemKpiWidget["name"],
																"visible" => true
															),
															"bodyContainer" => array(
																"includePath" => "modules/blocks/kpi/template-widget-kpi.php"
															)
														);

														include "modules/widget/template.php";
													}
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

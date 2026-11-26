<?
	include "modules/head.php";

	$headerNavData[12]["active"] = true;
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
						"includePath" => "modules/widget/class/template-sidenav-tab.php"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>

		<? if (isset($widgetsTabData) && count($widgetsTabData) > 0): ?>
			<div class="col-12 col-lg-9">
				<? foreach ($widgetsTabData as $itemWidget): ?>
					<section id="class-<?= $itemWidget["code"]; ?>">
						<div>
							<? if ($widgetsTabSections[$itemWidget["code"]]["content"]): ?>
								<?
									$widgetDescription = $widgetsTabSections[$itemWidget["code"]]["content"];
									$widgetData = array(
										"widgetId" => $itemWidget["code"],
										"bodyId" => "body-" . $itemWidget["code"],
										"headerContainer" => array(
											"title" => $itemWidget["name"],
											"visible" => true
										),
										"bodyContainer" => array(
											"includePath" => "modules/blocks/tab/template-description.php"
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
						<? if (isset($widgetsTabSections[$itemWidget["code"]]) && count($widgetsTabSections[$itemWidget["code"]]["widgets"]) > 0): ?>
							<div class="mt-3">
								<h2>Примеры использования</h2>
								<div class="row mt-3">
									<? if (is_array($widgetsTabSections[$itemWidget["code"]]["widgets"])): ?>
										<? if (count($widgetsTabSections[$itemWidget["code"]]["widgets"]) > 0): ?>
											<? foreach ($widgetsTabSections[$itemWidget["code"]]["widgets"] as $itemTabWidget): ?>
												<div class="col-6 mb-4">
													<?
														$widgetData = array(
															"widgetId" => $itemTabWidget["code"],
															"bodyId" => "widget-" . $itemTabWidget["code"],
															"headerContainer" => array(
																"title" => $itemTabWidget["name"],
																"visible" => true
															),
															"bodyContainer" => array(
																"includePath" => "modules/blocks/tab/template-widget.php"
															)
														);

														include "modules/widget/template.php";
													?>
												</div>
											<? endforeach; ?>
										<? endif; ?>
									<? else: ?>
										<? include $widgetsTabSections[$itemWidget["code"]]["widgets"]; ?>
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

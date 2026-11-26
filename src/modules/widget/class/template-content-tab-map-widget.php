<section>
	<div class="row">
		<div class="col-6 mb-4">
			<?
				$widgetData = array(
					"widgetId" => "widget-lcpq05y25femmsmjgijk5kdsyz93g6im",
					"bodyId" => "lcpq05y25femmsmjgijk5kdsyz93g6im",
					"headerContainer" => array(
						"title" => "Вкладки 1 и 2 (итог использования вкладок)",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/class/template-content-tab-map.php"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>

		<div class="col-6 mb-4">
			<div id="tab-pane-43714a41bb614b7495a83d212d0af4fc-widget">
				<?
					$widgetData = array(
						"widgetId" => "widget-43714a41bb614b7495a83d212d0af4fc",
						"bodyId" => "43714a41bb614b7495a83d212d0af4fc",
						"headerContainer" => array(
							"title" => "Часть контента вкладки 1 (виджет)",
							"visible" => true
						),
						"bodyContainer" => array(
							"includePath" => "modules/widget/widget/cube-map/template-map-omsu.php"
						)
					);

					include "modules/widget/template.php";
				?>
			</div>

			<div id="tab-pane-f2d3a9a5450e4f2fbfd6ca611c05526a-widget">
				<?
					$widgetData = array(
						"widgetId" => "widget-f2d3a9a5450e4f2fbfd6ca611c05526a",
						"bodyId" => "f2d3a9a5450e4f2fbfd6ca611c05526a",
						"headerContainer" => array(
							"title" => "Часть контента вкладки 2 (виджет)",
							"visible" => true
						),
						"bodyContainer" => array(
							"includePath" => "modules/widget/widget/cube-map/template-map-custom-krsk.php"
						)
					);

					include "modules/widget/template.php";
				?>
			</div>
		</div>
	</div>
</section>

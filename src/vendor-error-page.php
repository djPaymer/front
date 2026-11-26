<?
	include "modules/head.php";

	$headerNavData[5]["active"] = true;
	include "modules/widget/template-header.php";
?>
<div class="container">
	<div class="row">
		<div class="col-12 col-lg-4">
			<?
				$widgetData = array(
					"widgetStyle" => [
						["z-index", "4"]
					],
					"widgetId" => "widget-calendar-vendor-error",
					"bodyId" => "calendar-vendor-error",
					"headerContainer" => array(
						"title" => "Даты",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/vendor/error/template-calendar.php",
						"zIndex" => "4"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>
	</div>

	<div class="row">
		<div class="col-12 col-lg-4">
			<?
				$widgetData = array(
					"widgetStyle" => [
						["z-index", "1"]
					],
					"widgetId" => "widget-3fbd78a7dabe4bcc98708908f974319b",
					"bodyId" => "3fbd78a7dabe4bcc98708908f974319b",
					"headerContainer" => array(
						"title" => "Прямая линия - Перенаправленные сообщения (\"ИОКК\")",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/widget/cube-map/template-map-iokk.php",
						"zIndex" => "1"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>

		<div class="col-12 col-lg-4">
			<?
				$widgetData = array(
					"widgetStyle" => [
						["z-index", "2"]
					],
					"widgetId" => "widget-9824bebc77b7482e8f5b5a8b530e8e0c",
					"bodyId" => "9824bebc77b7482e8f5b5a8b530e8e0c",
					"headerContainer" => array(
						"title" => "Прямая линия - Удовлетворенность заявителей (\"ОМСУ 61\")",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/widget/cube-map/template-map-omsu61.php",
						"zIndex" => "2"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>

		<div class="col-12 col-lg-4">
			<?
				$widgetData = array(
					"widgetStyle" => [
						["z-index", "3"]
					],
					"widgetId" => "widget-2e7583e329b24ee5a74703fb98f6eee4",
					"bodyId" => "2e7583e329b24ee5a74703fb98f6eee4",
					"headerContainer" => array(
						"title" => "Прямая линия - Динамика обработки (\"ИОКК\")",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/widget/cube-map/template-map-iokk-2.php",
						"zIndex" => "3"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>
	</div>
</div>
<?
	include "modules/foot.php";
?>

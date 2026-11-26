<?
	include "modules/head.php";

	$headerNavData[6]["active"] = true;
	include "modules/widget/template-header.php";
?>
<div class="container">
	<div class="row">
		<div class="col-12 col-lg-4">
			<?
				$widgetData = array(
					"widgetId" => "widget-3fbd78a7dabe4bcc98708908f974319b",
					"bodyId" => "3fbd78a7dabe4bcc98708908f974319b",
					"headerContainer" => array(
						"title" => "Прямая линия - Перенаправленные сообщения (\"ИОКК\")",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/widget/cube-map/template-map-iokk.php"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>

		<div class="col-12 col-lg-4">
			<?
				$widgetData = array(
					"widgetId" => "widget-43714a41bb614b7495a83d212d0af4fc",
					"bodyId" => "43714a41bb614b7495a83d212d0af4fc",
					"headerContainer" => array(
						"title" => "ТКО - Места накопления отходов (\"ОМСУ\")",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/widget/cube-map/template-map-omsu.php"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>

		<div class="col-12 col-lg-4">
			<?
				$widgetData = array(
					"widgetId" => "widget-9824bebc77b7482e8f5b5a8b530e8e0c",
					"bodyId" => "9824bebc77b7482e8f5b5a8b530e8e0c",
					"headerContainer" => array(
						"title" => "Прямая линия - Удовлетворенность заявителей (\"ОМСУ 61\")",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/widget/cube-map/template-map-omsu61.php"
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
					"widgetId" => "widget-2e7583e329b24ee5a74703fb98f6eee4",
					"bodyId" => "2e7583e329b24ee5a74703fb98f6eee4",
					"headerContainer" => array(
						"title" => "Прямая линия - Динамика обработки (\"ИОКК\")",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/widget/cube-map/template-map-iokk-2.php"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>

		<div class="col-12 col-lg-4">
			<?
				$widgetData = array(
					"widgetId" => "widget-e0c66321b2454cac83caad333dc7b67e",
					"bodyId" => "e0c66321b2454cac83caad333dc7b67e",
					"headerContainer" => array(
						"title" => "Тестовый виджет",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/widget/cube-map/template-map-omsu61-2.php"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>

		<div class="col-12 col-lg-4">
			<?
				$widgetData = array(
					"widgetId" => "widget-d8354c93469a488592de956537e6fb4e",
					"bodyId" => "d8354c93469a488592de956537e6fb4e",
					"headerContainer" => array(
						"title" => "Рейтинг ОМСУ",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/widget/cube-map/template-map-omsu61-3.php"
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

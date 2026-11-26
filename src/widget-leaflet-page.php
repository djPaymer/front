<?
	include "modules/head.php";

	$headerNavData[8]["active"] = true;
	include "modules/widget/template-header.php";

	$modulePath = "widget/class";
	include "modules/includes.php";
?>
<div class="container">
	<div class="row">
		<div class="col-12">
			<?
				$widgetData = array(
					"widgetStyle" => [
						["width", "100%"],
						["height", "85vh"]
					],
					"bodyStyle" => [
						["height", "100%"]
					],
					"widgetId" => "widget-7ng0xtewjlvv73dme0fxwfz90xwzqpvq",
					"bodyId" => "7ng0xtewjlvv73dme0fxwfz90xwzqpvq",
					"headerContainer" => array(
						"title" => "Дефолтная карта (leaflet)",
						"visible" => false
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/widget/leaflet/template-default.php"
					)
				);

				include "modules/widget/template.php";
			?>
			<?
				$widgetData = array(
					"widgetStyle" => [
						["width", "100%"],
						["height", "85vh"]
					],
					"bodyStyle" => [
						["height", "100%"]
					],
					"widgetId" => "widget-b4c4d2f3cc624435badb82e0d9d54f98",
					"bodyId" => "b4c4d2f3cc624435badb82e0d9d54f98",
					"headerContainer" => array(
						"title" => "Карта с расширенным функционалом (leaflet)",
						"visible" => false
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/widget/leaflet/template-extension.php"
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

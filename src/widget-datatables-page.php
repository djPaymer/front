<?
	include "modules/head.php";

	$headerNavData[7]["active"] = true;
	include "modules/widget/template-header.php";
?>
<div class="container">
	<div class="row">
		<div class="col-12">
			<?
				$widgetData = array(
					"widgetId" => "widget-5794b5eff4af4d05aae92479d64fc684",
					"bodyId" => "5794b5eff4af4d05aae92479d64fc684",
					"headerContainer" => array(
						"title" => "Перечень объектов (\"КАИП\")",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/widget/datatables/template-kaip.php"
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

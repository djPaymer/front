<?
	include "modules/head.php";
	include "modules/widget/template-header.php";
?>
<div class="container">
	<div class="row">
		<div class="col-12">
			<?
				$widgetData = array(
					"headerContainer" => array(
						"title" => "Верстка шаблона дашбордов РКЦ",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/template-page-index.php"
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

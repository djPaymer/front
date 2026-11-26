<?
	include "modules/head.php";

	$headerNavData[3]["active"] = true;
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
						"includePath" => "modules/widget/components/template-sidenav.php"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>

		<div class="col-12 col-lg-9">
			<? if (isset($widgetsData) && count($widgetsData) > 0): ?>
				<? foreach ($widgetsData as $itemWidget): ?>
					<? if (!(array_key_exists("disabled", $itemWidget) && $itemWidget["disabled"] == true)): ?>
						<?
							$widgetData = array(
								"widgetId" => "components-{$itemWidget["code"]}",
								"widgetClass" => "",
								"headerContainer" => array(
									"title" => "{$itemWidget["name"]}",
									"visible" => true
								),
								"bodyContainer" => array(
									"includePath" => "modules/widget/components/template-{$itemWidget["code"]}.php"
								)
							);

							include "modules/widget/template.php";
						?>
					<? endif; ?>
				<? endforeach; ?>
			<? endif; ?>
		</div>
	</div>

	<div class="offcanvas offcanvas-start" data-bs-backdrop="false" data-bs-keyboard="false" data-bs-scroll="true" tabindex="-1" id="offcanvasScrolling">
		<div class="offcanvas-header">
			<div class="offcanvas-title text-truncate">Offcanvas с прокруткой страницы</div>
			<button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Закрыть"></button>
		</div>
		<div class="offcanvas-body">
			<p>Попробуйте прокрутить оставшуюся часть страницы, чтобы увидеть эту опцию в действии.</p>
		</div>
	</div>

	<script type="text/javascript">
		let offcanvasPropsArr = [
			{
				'offcanvasId': 'offcanvasPosTop',
				'offcanvasPosition': 'top',
				'offcanvasTitle': 'Размещение offcanvas сверху',
				'offcanvasBody': $('<p/>', {
					html: [
						$('<code/>', { text: '.offcanvas-top' }),
						' помещает offcanvas в верхнюю часть области просмотра.'
					]
				})
			},
			{
				'offcanvasId': 'offcanvasPosEnd',
				'offcanvasPosition': 'end',
				'offcanvasTitle': 'Размещение offcanvas справа',
				'offcanvasBody': $('<p/>', {
					html: [
						$('<code/>', { text: '.offcanvas-end' }),
						' помещает offcanvas в правую часть области просмотра.'
					]
				})
			},
			{
				'offcanvasId': 'offcanvasPosBottom',
				'offcanvasPosition': 'bottom',
				'offcanvasTitle': 'Размещение offcanvas снизу',
				'offcanvasBody': $('<p/>', {
					html: [
						$('<code/>', { text: '.offcanvas-bottom' }),
						' помещает offcanvas в нижнюю часть области просмотра.'
					]
				})
			},
			{
				'offcanvasId': 'offcanvasPosStart',
				'offcanvasPosition': 'start',
				'offcanvasTitle': 'Размещение offcanvas слева',
				'offcanvasBody': $('<p/>', {
					html: [
						$('<code/>', { text: '.offcanvas-start' }),
						' помещает offcanvas в левую часть области просмотра.'
					]
				})
			}
		];

		document.addEventListener("DOMContentLoaded", () => {
			if ($('#dashboard-isolation').length) {
				offcanvasPropsArr.forEach(function(offcanvasPropsItem) {
					document.DashboardRenderer.onLoadClass.createOffcanvas.push(offcanvasPropsItem);
				});
			} else {
				setTimeout(function() {
					offcanvasPropsArr.forEach(function(offcanvasPropsItem) {
						$('#components-offcanvas').DashboardRenderer().createOffcanvas(offcanvasPropsItem);
					});
				}, 0);
			}
		});
	</script>
</div>
<?
	include "modules/foot.php";
?>

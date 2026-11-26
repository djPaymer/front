<?
	include "modules/head.php";

	$headerNavData[2]["active"] = true;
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
						"includePath" => "modules/widget/forms/template-sidenav.php"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>

		<div class="col-12 col-lg-9">
			<div class="row">
				<div class="col-12 col-sm-6">
					<div class="mb-3">
						<label for="exampleFormControlInputAlt1" class="form-label">Адрес электронной почты</label>
						<input type="email" class="form-control form-control-alt" id="exampleFormControlInputAlt1" placeholder="name@example.com">
					</div>
					<div class="mb-3">
						<label for="exampleFormControlTextareaAlt1" class="form-label">Пример текстового поля (с текстом)</label>
						<textarea class="form-control form-control-alt" id="exampleFormControlTextareaAlt1" rows="3">Текст в текстовом поле</textarea>
					</div>
				</div>
				<div class="col-12 col-sm-6">
					<div class="mb-3">
						<label for="exampleFormControlInputAlt2" class="form-label">Адрес электронной почты</label>
						<input type="email" class="form-control form-control-alt" id="exampleFormControlInputAlt2" placeholder="name@example.com" disabled>
					</div>
					<div class="mb-3">
						<label for="exampleFormControlTextareaAlt2" class="form-label">Пример текстового поля (с текстом)</label>
						<textarea class="form-control form-control-alt" id="exampleFormControlTextareaAlt2" rows="3" disabled>Текст в текстовом поле</textarea>
					</div>
				</div>
			</div>

			<div class="row">
				<div class="col-12">
					<? if (isset($widgetsData) && count($widgetsData) > 0): ?>
						<? foreach ($widgetsData as $itemWidget): ?>
							<? if (!(array_key_exists("disabled", $itemWidget) && $itemWidget["disabled"] == true)): ?>
								<?
									$widgetData = array(
										"widgetId" => "forms-{$itemWidget["code"]}",
										"widgetClass" => "",
										"headerContainer" => array(
											"title" => "{$itemWidget["name"]}",
											"visible" => true
										),
										"bodyContainer" => array(
											"includePath" => "modules/widget/forms/template-{$itemWidget["code"]}.php"
										)
									);

									include "modules/widget/template.php";
								?>
							<? endif; ?>
						<? endforeach; ?>
					<? endif; ?>
				</div>
			</div>
		</div>
	</div>
</div>
<?
	include "modules/foot.php";
?>

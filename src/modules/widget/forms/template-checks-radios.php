<section>
	<h3>Флажки</h3>

	<div class="row">
		<div class="col-12 col-lg-6">
			<div class="form-check">
				<input class="form-check-input" type="checkbox" value="" id="flexCheckDefault1">
				<label class="form-check-label" for="flexCheckDefault1">
					Флажок по умолчанию
				</label>
			</div>
			<div class="form-check">
				<input class="form-check-input" type="checkbox" value="" id="flexCheckDefault2" checked>
				<label class="form-check-label" for="flexCheckDefault2">
					Выбранный флажок
				</label>
			</div>
			<?
				$codeData = array(
					"hx" => "2",
					"code" => '
&lt;div class="form-check"&gt;
	&lt;input class="form-check-input" type="checkbox" value="" id="flexCheckDefault1"&gt;
	&lt;label class="form-check-label" for="flexCheckDefault1"&gt;
		Флажок по умолчанию
	&lt;/label&gt;
&lt;/div&gt;
&lt;div class="form-check"&gt;
	&lt;input class="form-check-input" type="checkbox" value="" id="flexCheckDefault2" checked&gt;
	&lt;label class="form-check-label" for="flexCheckDefault2"&gt;
		Выбранный флажок
	&lt;/label&gt;
&lt;/div&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
		<div class="col-12 col-lg-6">
			<div class="form-check">
				<input class="form-check-input" type="checkbox" value="" id="flexCheckDisabled1" disabled>
				<label class="form-check-label" for="flexCheckDisabled1">
					Отключенный флажок
				</label>
			</div>
			<div class="form-check">
				<input class="form-check-input" type="checkbox" value="" id="flexCheckDisabled2" checked disabled>
				<label class="form-check-label" for="flexCheckDisabled2">
					Отключенный выбранный флажок
				</label>
			</div>
			<?
				$codeData = array(
					"hx" => "2",
					"code" => '
&lt;div class="form-check"&gt;
	&lt;input class="form-check-input" type="checkbox" value="" id="flexCheckDisabled1" disabled&gt;
	&lt;label class="form-check-label" for="flexCheckDisabled1"&gt;
		Отключенный флажок
	&lt;/label&gt;
&lt;/div&gt;
&lt;div class="form-check"&gt;
	&lt;input class="form-check-input" type="checkbox" value="" id="flexCheckDisabled2" checked disabled&gt;
	&lt;label class="form-check-label" for="flexCheckDisabled2"&gt;
		Отключенный выбранный флажок
	&lt;/label&gt;
&lt;/div&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>
</section>

<section>
	<h3>Радио</h3>

	<div class="row">
		<div class="col-12 col-lg-6">
			<div class="form-check">
				<input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault1">
				<label class="form-check-label" for="flexRadioDefault1">
					Радио по умолчанию
				</label>
			</div>
			<div class="form-check">
				<input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault2" checked>
				<label class="form-check-label" for="flexRadioDefault2">
					Радио выбранное по умолчанию
				</label>
			</div>
			<?
				$codeData = array(
					"hx" => "2",
					"code" => '
&lt;div class="form-check"&gt;
	&lt;input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault1"&gt;
	&lt;label class="form-check-label" for="flexRadioDefault1"&gt;
		Радио по умолчанию
	&lt;/label&gt;
&lt;/div&gt;
&lt;div class="form-check"&gt;
	&lt;input class="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault2" checked&gt;
	&lt;label class="form-check-label" for="flexRadioDefault2"&gt;
		Радио выбранное по умолчанию
	&lt;/label&gt;
&lt;/div&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
		<div class="col-12 col-lg-6">
			<div class="form-check">
				<input class="form-check-input" type="radio" name="flexRadioDisabled" id="flexRadioDisabled1" disabled>
				<label class="form-check-label" for="flexRadioDisabled1">
					Отключенное радио
				</label>
			</div>
			<div class="form-check">
				<input class="form-check-input" type="radio" name="flexRadioDisabled" id="flexRadioDisabled2" checked disabled>
				<label class="form-check-label" for="flexRadioDisabled2">
					Отключенное выбранное радио
				</label>
			</div>
			<?
				$codeData = array(
					"hx" => "2",
					"code" => '
&lt;div class="form-check"&gt;
	&lt;input class="form-check-input" type="radio" name="flexRadioDisabled" id="flexRadioDisabled1" disabled&gt;
	&lt;label class="form-check-label" for="flexRadioDisabled1"&gt;
		Отключенное радио
	&lt;/label&gt;
&lt;/div&gt;
&lt;div class="form-check"&gt;
	&lt;input class="form-check-input" type="radio" name="flexRadioDisabled" id="flexRadioDisabled2" checked disabled&gt;
	&lt;label class="form-check-label" for="flexRadioDisabled2"&gt;
		Отключенное выбранное радио
	&lt;/label&gt;
&lt;/div&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>
</section>

<section>
	<h3>Строчные</h3>

	<div class="row">
		<div class="col-12 col-lg-6">
			<div class="form-check form-check-inline">
				<input class="form-check-input" type="checkbox" id="inlineCheckbox1" value="option1">
				<label class="form-check-label" for="inlineCheckbox1">1</label>
			</div>
			<div class="form-check form-check-inline">
				<input class="form-check-input" type="checkbox" id="inlineCheckbox2" value="option2">
				<label class="form-check-label" for="inlineCheckbox2">2</label>
			</div>
			<div class="form-check form-check-inline">
				<input class="form-check-input" type="checkbox" id="inlineCheckbox3" value="option3" disabled>
				<label class="form-check-label" for="inlineCheckbox3">3 (отключенный)</label>
			</div>
			<?
				$codeData = array(
					"hx" => "2",
					"code" => '
&lt;div class="col-12 col-lg-6"&gt;
	&lt;div class="form-check form-check-inline"&gt;
		&lt;input class="form-check-input" type="checkbox" id="inlineCheckbox1" value="option1"&gt;
		&lt;label class="form-check-label" for="inlineCheckbox1"&gt;1&lt;/label&gt;
	&lt;/div&gt;
	&lt;div class="form-check form-check-inline"&gt;
		&lt;input class="form-check-input" type="checkbox" id="inlineCheckbox2" value="option2"&gt;
		&lt;label class="form-check-label" for="inlineCheckbox2"&gt;2&lt;/label&gt;
	&lt;/div&gt;
	&lt;div class="form-check form-check-inline"&gt;
		&lt;input class="form-check-input" type="checkbox" id="inlineCheckbox3" value="option3" disabled&gt;
		&lt;label class="form-check-label" for="inlineCheckbox3"&gt;3 (отключенный)&lt;/label&gt;
	&lt;/div&gt;
&lt;/div&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
		<div class="col-12 col-lg-6">
			<div class="form-check form-check-inline">
				<input class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio1" value="option1">
				<label class="form-check-label" for="inlineRadio1">1</label>
			</div>
			<div class="form-check form-check-inline">
				<input class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio2" value="option2">
				<label class="form-check-label" for="inlineRadio2">2</label>
			</div>
			<div class="form-check form-check-inline">
				<input class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio3" value="option3" disabled>
				<label class="form-check-label" for="inlineRadio3">3 (отключенный)</label>
			</div>
			<?
				$codeData = array(
					"hx" => "2",
					"code" => '
&lt;div class="form-check form-check-inline"&gt;
	&lt;input class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio1" value="option1"&gt;
	&lt;label class="form-check-label" for="inlineRadio1"&gt;1&lt;/label&gt;
&lt;/div&gt;
&lt;div class="form-check form-check-inline"&gt;
	&lt;input class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio2" value="option2"&gt;
	&lt;label class="form-check-label" for="inlineRadio2"&gt;2&lt;/label&gt;
&lt;/div&gt;
&lt;div class="form-check form-check-inline"&gt;
	&lt;input class="form-check-input" type="radio" name="inlineRadioOptions" id="inlineRadio3" value="option3" disabled&gt;
	&lt;label class="form-check-label" for="inlineRadio3"&gt;3 (отключенный)&lt;/label&gt;
&lt;/div&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>
</section>

<section>
	<h3>Переключатели</h3>

	<div class="row">
		<div class="col-12 col-lg-6">
			<div class="form-check form-switch">
				<input class="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckDefault">
				<label class="form-check-label" for="flexSwitchCheckDefault">Переключатель с флажком</label>
			</div>
			<div class="form-check form-switch">
				<input class="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckChecked" checked>
				<label class="form-check-label" for="flexSwitchCheckChecked">Переключатель с выбранным флажком</label>
			</div>
			<div class="form-check form-switch">
				<input class="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckDisabled" disabled>
				<label class="form-check-label" for="flexSwitchCheckDisabled">Отключенный переключатель с флажком</label>
			</div>
			<div class="form-check form-switch">
				<input class="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckCheckedDisabled" checked disabled>
				<label class="form-check-label" for="flexSwitchCheckCheckedDisabled">Отключенный переключатель с выбранным флажком</label>
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"hx" => "2",
					"code" => '
&lt;div class="form-check form-switch"&gt;
	&lt;input class="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckDefault"&gt;
	&lt;label class="form-check-label" for="flexSwitchCheckDefault"&gt;Переключатель с флажком&lt;/label&gt;
&lt;/div&gt;
&lt;div class="form-check form-switch"&gt;
	&lt;input class="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckChecked" checked&gt;
	&lt;label class="form-check-label" for="flexSwitchCheckChecked"&gt;Переключатель с выбранным флажком&lt;/label&gt;
&lt;/div&gt;
&lt;div class="form-check form-switch"&gt;
	&lt;input class="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckDisabled" disabled&gt;
	&lt;label class="form-check-label" for="flexSwitchCheckDisabled"&gt;Отключенный переключатель с флажком&lt;/label&gt;
&lt;/div&gt;
&lt;div class="form-check form-switch"&gt;
	&lt;input class="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckCheckedDisabled" checked disabled&gt;
	&lt;label class="form-check-label" for="flexSwitchCheckCheckedDisabled"&gt;Отключенный переключатель с выбранным флажком&lt;/label&gt;
&lt;/div&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>
</section>

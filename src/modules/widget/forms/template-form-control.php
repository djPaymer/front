<section>
	<h3>Текстовые поля и области</h3>

	<div class="row">
		<div class="col-12 col-lg-6">
			<div class="mb-3">
				<label for="exampleFormControlInput1" class="form-label">Адрес электронной почты</label>
				<input type="email" class="form-control" id="exampleFormControlInput1" placeholder="name@example.com">
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;div class="mb-3"&gt;
	&lt;label for="exampleFormControlInput1" class="form-label"&gt;Адрес электронной почты&lt;/label&gt;
	&lt;input type="email" class="form-control" id="exampleFormControlInput1" placeholder="name@example.com"&gt;
&lt;/div&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>

	<div class="row">
		<div class="col-12 col-lg-6">
			<div class="mb-3">
				<label for="exampleFormControlTextarea1" class="form-label">Пример текстового поля</label>
				<textarea class="form-control" id="exampleFormControlTextarea1" rows="3"></textarea>
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;div class="mb-3"&gt;
	&lt;label for="exampleFormControlTextarea1" class="form-label"&gt;Пример текстового поля&lt;/label&gt;
	&lt;textarea class="form-control" id="exampleFormControlTextarea1" rows="3"&gt;&lt;/textarea&gt;
&lt;/div&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>
</section>

<section>
	<h3>Размеры</h3>

	<div class="row">
		<div class="col-12 col-lg-6">
			<input class="form-control form-control-lg" type="text" placeholder=".form-control-lg" aria-label="Пример .form-control-lg"><br>
			<input class="form-control" type="text" placeholder="Поле ввода по умолчанию" aria-label="пример ввода по умолчанию"><br>
			<input class="form-control form-control-sm" type="text" placeholder=".form-control-sm" aria-label="Пример .form-control-sm">
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;input class="form-control form-control-lg" type="text" placeholder=".form-control-lg" aria-label="Пример .form-control-lg"&gt;
&lt;input class="form-control" type="text" placeholder="Поле ввода по умолчанию" aria-label="пример ввода по умолчанию"&gt;
&lt;input class="form-control form-control-sm" type="text" placeholder=".form-control-sm" aria-label="Пример .form-control-sm"&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>
</section>

<section>
	<h3>Текст формы</h3>

	<div class="row">
		<div class="col-12 col-lg-6">
			<label for="inputPassword5" class="form-label">Пароль</label>
			<input type="password" id="inputPassword5" class="form-control" aria-labelledby="passwordHelpBlock">
			<div id="passwordHelpBlock" class="form-text">
				Ваш пароль должен состоять из 8-20 символов, содержать буквы и цифры и не должен содержать пробелов, специальных символов или эмодзи.
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;label for="inputPassword5" class="form-label"&gt;Пароль&lt;/label&gt;
&lt;input type="password" id="inputPassword5" class="form-control" aria-labelledby="passwordHelpBlock"&gt;
&lt;div id="passwordHelpBlock" class="form-text"&gt;
	Ваш пароль должен состоять из 8-20 символов, содержать буквы и цифры и не должен содержать пробелов, специальных символов или эмодзи.
&lt;/div&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>

	<div class="row">
		<div class="col-12 col-lg-6">
			<div class="row g-3 align-items-center">
				<div class="col-auto">
					<label for="inputPassword6" class="col-form-label">Пароль</label>
				</div>
				<div class="col-auto">
					<input type="password" id="inputPassword6" class="form-control" aria-labelledby="passwordHelpInline">
				</div>
				<div class="col-auto">
					<span id="passwordHelpInline" class="form-text">
						Должно быть 8-20 символов.
					</span>
				</div>
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;div class="row g-3 align-items-center"&gt;
	&lt;div class="col-auto"&gt;
		&lt;label for="inputPassword6" class="col-form-label"&lt;Пароль&gt;/label&gt;
	&lt;/div&gt;
	&lt;div class="col-auto"&gt;
		&lt;input type="password" id="inputPassword6" class="form-control" aria-labelledby="passwordHelpInline"&gt;
	&lt;/div&gt;
	&lt;div class="col-auto"&gt;
		&lt;span id="passwordHelpInline" class="form-text"&gt;
			Должно быть 8-20 символов.
		&lt;/span&gt;
	&lt;/div&gt;
&lt;/div&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>
</section>

<section>
	<h3>Отключенный</h3>

	<div class="row">
		<div class="col-12 col-lg-6">
			<input class="form-control" type="text" placeholder="Отключенный ввод" aria-label="Пример отключенного входа" disabled>
			<br>
			<input class="form-control" type="text" value="Отключенный ввод, только для чтения" aria-label="Пример отключенного входа" disabled readonly>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;input class="form-control" type="text" placeholder="Отключенный ввод" aria-label="Пример отключенного входа" disabled&gt;
&lt;input class="form-control" type="text" value="Отключенный ввод, только для чтения" aria-label="Пример отключенного входа" disabled readonly&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>
</section>

<section>
	<h3>Только для чтения</h3>

	<div class="row">
		<div class="col-12 col-lg-6">
			<input class="form-control" type="text" value="Ввод здесь только для чтения..." aria-label="привер ввода только для чтения" readonly>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;input class="form-control" type="text" value="Ввод здесь только для чтения..." aria-label="привер ввода только для чтения" readonly&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>
</section>

<section>
	<h3>Обычный текст только для чтения</h3>

	<div class="row">
		<div class="col-12 col-lg-6">
			<div class="mb-3 row">
				<label for="staticEmail" class="col-sm-2 col-form-label">Эл. адрес</label>
				<div class="col-sm-10">
					<input type="text" readonly class="form-control-plaintext" id="staticEmail" value="email@example.com">
				</div>
			</div>
			<div class="mb-3 row">
				<label for="inputPassword" class="col-sm-2 col-form-label">Пароль</label>
				<div class="col-sm-10">
					<input type="password" class="form-control" id="inputPassword">
				</div>
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;div class="mb-3 row"&gt;
	&lt;label for="staticEmail" class="col-sm-2 col-form-label"&lt;Эл. адрес&gt;/label&gt;
	&lt;div class="col-sm-10"&gt;
		&lt;input type="text" readonly class="form-control-plaintext" id="staticEmail" value="email@example.com"&gt;
	&lt;/div&gt;
&lt;/div&gt;
&lt;div class="mb-3 row"&gt;
	&lt;label for="inputPassword" class="col-sm-2 col-form-label"&lt;Пароль&gt;/label&gt;
	&lt;div class="col-sm-10"&gt;
		&lt;input type="password" class="form-control" id="inputPassword"&gt;
	&lt;/div&gt;
&lt;/div&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>

	<div class="row">
		<div class="col-12 col-lg-6">
			<form class="row g-3">
				<div class="col-auto">
					<label for="staticEmail2" class="visually-hidden">Эл. адрес</label>
					<input type="text" readonly class="form-control-plaintext" id="staticEmail2" value="email@example.com">
				</div>
				<div class="col-auto">
					<label for="inputPassword2" class="visually-hidden">Пароль</label>
					<input type="password" class="form-control" id="inputPassword2" placeholder="Password">
				</div>
				<div class="col-auto">
					<button type="submit" class="btn btn-primary mb-3">Подтвердить</button>
				</div>
			</form>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;form class="row g-3"&gt;
	&lt;div class="col-auto"&gt;
		&lt;label for="staticEmail2" class="visually-hidden"&gt;Эл. адрес&lt;/label&gt;
		&lt;input type="text" readonly class="form-control-plaintext" id="staticEmail2" value="email@example.com"&gt;
	&lt;/div&gt;
	&lt;div class="col-auto"&gt;
		&lt;label for="inputPassword2" class="visually-hidden"&gt;Пароль&lt;/label&gt;
		&lt;input type="password" class="form-control" id="inputPassword2" placeholder="Password"&gt;
	&lt;/div&gt;
	&lt;div class="col-auto"&gt;
		&lt;button type="submit" class="btn btn-primary mb-3"&gt;Подтвердить&lt;/button&gt;
	&lt;/div&gt;
&lt;/form&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>
</section>

<section>
	<h3>Выбор файла</h3>

	<div class="row">
		<div class="col-12 col-lg-6">
			<div class="mb-3">
				<label for="formFile" class="form-label">Пример ввода файла по умолчанию</label>
				<input class="form-control" type="file" id="formFile">
			</div>
			<div class="mb-3">
				<label for="formFileMultiple" class="form-label">Пример ввода нескольких файлов</label>
				<input class="form-control" type="file" id="formFileMultiple" multiple>
			</div>
			<div class="mb-3">
				<label for="formFileDisabled" class="form-label">Пример отключенного ввода файла</label>
				<input class="form-control" type="file" id="formFileDisabled" disabled>
			</div>
			<div class="mb-3">
				<label for="formFileSm" class="form-label">Пример небольшого ввода файла</label>
				<input class="form-control form-control-sm" id="formFileSm" type="file">
			</div>
			<div>
				<label for="formFileLg" class="form-label">Пример большого ввода файла</label>
				<input class="form-control form-control-lg" id="formFileLg" type="file">
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"hx" => "4",
					"code" => '
&lt;div class="mb-3"&gt;
	&lt;label for="formFile" class="form-label"&gt;Пример ввода файла по умолчанию&lt;/label&gt;
	&lt;input class="form-control" type="file" id="formFile"&gt;
&lt;/div&gt;
&lt;div class="mb-3"&gt;
	&lt;label for="formFileMultiple" class="form-label"&gt;Пример ввода нескольких файлов&lt;/label&gt;
	&lt;input class="form-control" type="file" id="formFileMultiple" multiple&gt;
&lt;/div&gt;
&lt;div class="mb-3"&gt;
	&lt;label for="formFileDisabled" class="form-label"&gt;Пример отключенного ввода файла&lt;/label&gt;
	&lt;input class="form-control" type="file" id="formFileDisabled" disabled&gt;
&lt;/div&gt;
&lt;div class="mb-3"&gt;
	&lt;label for="formFileSm" class="form-label"&gt;Пример небольшого ввода файла&lt;/label&gt;
	&lt;input class="form-control form-control-sm" id="formFileSm" type="file"&gt;
&lt;/div&gt;
&lt;div&gt;
	&lt;label for="formFileLg" class="form-label"&gt;Пример большого ввода файла&lt;/label&gt;
	&lt;input class="form-control form-control-lg" id="formFileLg" type="file"&gt;
&lt;/div&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>
</section>

<section>
	<h3>Цвет</h3>

	<div class="row">
		<div class="col-12 col-lg-6">
			<label for="exampleColorInput" class="form-label">Палитра цветов</label>
			<input type="color" class="form-control form-control-color" id="exampleColorInput" value="#563d7c" title="Выбери свой цвет">
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;label for="exampleColorInput" class="form-label"&gt;Палитра цветов&lt;/label&gt;
&lt;input type="color" class="form-control form-control-color" id="exampleColorInput" value="#563d7c" title="Выбери свой цвет"&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>
</section>

<section>
	<h3>Списки данных</h3>

	<div class="row">
		<div class="col-12 col-lg-6">
			<label for="exampleDataList" class="form-label">Пример списка данных</label>
			<input class="form-control" list="datalistOptions" id="exampleDataList" placeholder="Введите для поиска...">
			<datalist id="datalistOptions">
				<option value="Москва">
				<option value="Санкт-Петербург">
				<option value="Брянск">
				<option value="Екатеринбург">
				<option value="Волгоград">
			</datalist>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;label for="exampleDataList" class="form-label"&gt;Пример списка данных&lt;/label&gt;
&lt;input class="form-control" list="datalistOptions" id="exampleDataList" placeholder="Введите для поиска..."&gt;
&lt;datalist id="datalistOptions"&gt;
	&lt;option value="Москва"&gt;
	&lt;option value="Санкт-Петербург"&gt;
	&lt;option value="Брянск"&gt;
	&lt;option value="Екатеринбург"&gt;
	&lt;option value="Волгоград"&gt;
&lt;/datalist&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>
</section>

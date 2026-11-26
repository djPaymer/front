<section>
	<h3>Варианты кнопок</h3>

	<div class="row">
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;button type="button" class="btn"&gt;Button&lt;/button&gt;
&lt;button type="button" class="btn btn-primary"&gt;Primary&lt;/button&gt;
&lt;button type="button" class="btn btn-secondary"&gt;Secondary&lt;/button&gt;
&lt;button type="button" class="btn btn-secondary btn-secondary--alt"&gt;Secondary (alt)&lt;/button&gt;
&lt;button type="button" class="btn btn-light"&gt;Light&lt;/button&gt;
&lt;button type="button" class="btn btn-dark"&gt;Dark&lt;/button&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
			<div class="btn-group">
				<button type="button" class="btn">Button</button>
				<button type="button" class="btn btn-primary">Primary</button>
				<button type="button" class="btn btn-secondary">Secondary</button>
				<button type="button" class="btn btn-secondary btn-secondary--alt">Secondary (alt)</button>
				<button type="button" class="btn btn-light">Light</button>
				<button type="button" class="btn btn-dark">Dark</button>
			</div>
			<div>
				<br><strong>Важно!</strong>
				<br>Если "secondary" кнопка выводится на фоне дашборда, то на кнопку добавляется доп. класс "btn-secondary--alt", т.е. получается след. код кнопки:
				<br><code>&lt;button type="button" class="btn btn-secondary btn-secondary--alt"&gt;Secondary (alt)&lt;/button&gt;</code>
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;button type="button" class="btn btn-success"&gt;Success&lt;/button&gt;
&lt;button type="button" class="btn btn-danger"&gt;Danger&lt;/button&gt;
&lt;button type="button" class="btn btn-warning"&gt;Warning&lt;/button&gt;
&lt;button type="button" class="btn btn-info"&gt;Info&lt;/button&gt;
&lt;button type="button" class="btn btn-link"&gt;Link&lt;/button&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
			<div class="btn-group">
				<button type="button" class="btn btn-success">Success</button>
				<button type="button" class="btn btn-danger">Danger</button>
				<button type="button" class="btn btn-warning">Warning</button>
				<button type="button" class="btn btn-info">Info</button>
				<button type="button" class="btn btn-link">Link</button>
			</div>
		</div>
	</div>
</section>

<section>
	<h3>Размеры кнопок</h3>

	<div class="row">
		<div class="col-12 col-lg-6">
			<h4>Стандартный размер кнопки</h4>

			<div class="btn-group">
				<button type="button" class="btn btn-primary">Primary</button>
				<button type="button" class="btn btn-secondary">Secondary</button>
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;button type="button" class="btn btn-primary"&gt;Primary&lt;/button&gt;
&lt;button type="button" class="btn btn-secondary"&gt;Secondary&lt;/button&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>

	<div class="row">
		<div class="col-12 col-lg-6">
			<h4>Большой размер кнопки</h4>

			<div class="btn-group">
				<button type="button" class="btn btn-primary btn-lg">Primary</button>
				<button type="button" class="btn btn-secondary btn-lg">Secondary</button>
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;button type="button" class="btn btn-primary btn-lg"&gt;Primary&lt;/button&gt;
&lt;button type="button" class="btn btn-secondary btn-lg"&gt;Secondary&lt;/button&gt;'
				);

				include "modules/blocks/forms/template-code.php"
			?>
		</div>
	</div>

	<div class="row">
		<div class="col-12 col-lg-6">
			<h4>Маленький размер кнопки</h4>

			<div class="btn-group">
				<button type="button" class="btn btn-primary btn-sm">Primary</button>
				<button type="button" class="btn btn-secondary btn-sm">Secondary</button>
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;button type="button" class="btn btn-primary btn-sm"&gt;Primary&lt;/button&gt;
&lt;button type="button" class="btn btn-secondary btn-sm"&gt;Secondary&lt;/button&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>
</section>

<section>
	<h3>Отключенное состояние</h3>

	<div class="row">
		<div class="col-12 col-lg-6">
			<div class="btn-group">
				<button type="button" class="btn" disabled>Button</button>
				<button type="button" class="btn btn-primary" disabled>Primary</button>
				<button type="button" class="btn btn-secondary" disabled>Secondary</button>
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;button type="button" class="btn" disabled&gt;Button&lt;/button&gt;
&lt;button type="button" class="btn btn-primary" disabled&gt;Основная кнопка&lt;/button&gt;
&lt;button type="button" class="btn btn-secondary" disabled&gt;Кнопка&lt;/button&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>
</section>

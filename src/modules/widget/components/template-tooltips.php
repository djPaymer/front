<section>
	<div class="row">
		<div class="col-12 col-lg-6">
			<h4>Направления подсказок</h4>

			<div class="btn-group">
				<button type="button" class="btn btn-secondary" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title="Подсказка вверху">Сверху</button>
				<button type="button" class="btn btn-secondary" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Подсказка справа">Справа</button>
				<button type="button" class="btn btn-secondary" data-bs-toggle="tooltip" data-bs-placement="bottom" data-bs-title="Подсказка внизу">Снизу</button>
				<button type="button" class="btn btn-secondary" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Подсказка слева">Слева</button>
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;button type="button" class="btn btn-secondary" data-bs-toggle="tooltip" data-bs-placement="top" data-bs-title="Подсказка вверху"&gt;Сверху&lt;/button&gt;
&lt;button type="button" class="btn btn-secondary" data-bs-toggle="tooltip" data-bs-placement="right" data-bs-title="Подсказка справа"&gt;Справа&lt;/button&gt;
&lt;button type="button" class="btn btn-secondary" data-bs-toggle="tooltip" data-bs-placement="bottom" data-bs-title="Подсказка внизу"&gt;Снизу&lt;/button&gt;
&lt;button type="button" class="btn btn-secondary" data-bs-toggle="tooltip" data-bs-placement="left" data-bs-title="Подсказка слева"&gt;Слева&lt;/button&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>

	<div class="row">
		<div class="col-12 col-lg-6">
			<h4>Подсказка с HTML</h4>

			<div class="btn-group">
				<button type="button" class="btn btn-secondary" data-bs-toggle="tooltip" data-bs-html="true" data-bs-title="<em>Подсказка</em> <u>с</u> <b>HTML</b>">
					Всплывающая подсказка с HTML
				</button>
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;button type="button" class="btn btn-secondary" data-bs-toggle="tooltip" data-bs-html="true" data-bs-title="&lt;em&gt;Подсказка&lt;/em&gt; &lt;u&gt;с&lt;/u&gt; &lt;b&gt;HTML&lt;/b&gt;"&gt;
	Всплывающая подсказка с HTML
&lt;/button&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>

	<div class="row">
		<div class="col-12 col-lg-6">
			<h4>Подсказка по клику</h4>

			<div class="btn-group">
				<button type="button" class="btn btn-secondary" data-bs-toggle="tooltip" data-bs-trigger="click" data-bs-title="Подсказка по клику">
					Подсказка по клику
				</button>
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;button type="button" class="btn btn-secondary" data-bs-toggle="tooltip" data-bs-trigger="click" data-bs-title="Подсказка по клику"&gt;
	Подсказка по клику
&lt;/button&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>
</section>

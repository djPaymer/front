<section>
	<div class="row">
		<div class="col-12 col-lg-6">
			<h4>Offcanvas с прокруткой страницы</h4>

			<div class="btn-group">
				<button type="button" class="btn btn-secondary" data-bs-toggle="offcanvas" data-bs-target="#offcanvasScrolling" aria-controls="offcanvasScrolling">
					Включить прокрутку страницы
				</button>
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;button type="button" class="btn btn-secondary" data-bs-toggle="offcanvas" data-bs-target="#offcanvasScrolling" aria-controls="offcanvasScrolling"&gt;
	Включить прокрутку страницы
&lt;/button&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>

	<div class="row">
		<div class="col-12 col-lg-6">
			<h4>Направления offcanvas</h4>

			<div class="btn-group">
				<button type="button" class="btn btn-secondary" data-bs-toggle="offcanvas" data-bs-target="#offcanvasPosTop" aria-controls="offcanvasPosTop">Сверху</button>
				<button type="button" class="btn btn-secondary" data-bs-toggle="offcanvas" data-bs-target="#offcanvasPosEnd" aria-controls="offcanvasPosEnd">Справа</button>
				<button type="button" class="btn btn-secondary" data-bs-toggle="offcanvas" data-bs-target="#offcanvasPosBottom" aria-controls="offcanvasPosBottom">Снизу</button>
				<button type="button" class="btn btn-secondary" data-bs-toggle="offcanvas" data-bs-target="#offcanvasPosStart" aria-controls="offcanvasPosStart">Слева</button>
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"code" => '
&lt;button type="button" class="btn btn-secondary" data-bs-toggle="offcanvas" data-bs-target="#offcanvasPosTop" aria-controls="offcanvasPosTop"&gt;Сверху&lt;/button&gt;
&lt;button type="button" class="btn btn-secondary" data-bs-toggle="offcanvas" data-bs-target="#offcanvasPosEnd" aria-controls="offcanvasPosEnd"&gt;Справа&lt;/button&gt;
&lt;button type="button" class="btn btn-secondary" data-bs-toggle="offcanvas" data-bs-target="#offcanvasPosBottom" aria-controls="offcanvasPosBottom"&gt;Снизу&lt;/button&gt;
&lt;button type="button" class="btn btn-secondary" data-bs-toggle="offcanvas" data-bs-target="#offcanvasPosStart" aria-controls="offcanvasPosStart"&gt;Слева&lt;/button&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>
</section>

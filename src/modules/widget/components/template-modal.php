<section>
	<div class="row">
		<div class="col-12 col-lg-6">
			<h3>Создание модального окна из кода виджета</h3>
			<div class="btn-group">
				<p>Код модального окна передается до выполнения инициализации класса DashboardRenderer.</p>
				<p>Инициализация DashboardRenderer происходит при visApi().onAllWidgetsLoadedListener.</p>
				<button type="button" class="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#modalDemo">
					Модальное окно
				</button>
			</div>
			<br>
			<?
				$codeData = array(
					"code" => '
&lt;button type="button" class="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#modalDemo"&gt;
	Модальное окно
&lt;/button&gt;'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"hx" => "3",
					"type" => "js",
					"code" => '
document.DashboardRenderer.onLoadClass.createModals.push({
	modalId: \'modalDemo\',
	modalTitle: \'Демонстрационное модальное окно\',
	modalBody: `
		&lt;section&gt;
			&lt;h2 class="fs-5"&gt;Поповер в модальном окне&lt;/h2&gt;
			&lt;p&gt;Эта &lt;button class="btn btn-secondary" data-bs-toggle="popover" title="Заголовок поповера" data-bs-content="Содержимое тела всплывающего окна задается в этом атрибуте."&gt;кнопка&lt;/button&gt; вызывает всплывающее окно при нажатии.&lt;/p&gt;
			&lt;hr&gt;
			&lt;h2 class="fs-5"&gt;Подсказки в модальном окне&lt;/h2&gt;
			&lt;p&gt;&lt;a href="#" data-bs-toggle="tooltip" title="Тултип"&gt;Эта ссылка&lt;/a&gt; и &lt;a href="#" data-bs-toggle="tooltip" title="Тултип"&gt;эта ссылка&lt;/a&gt; имеет всплывающие подсказки при наведении.&lt;/p&gt;
		&lt;/section&gt;

		&lt;section&gt;
			&lt;p&gt;Это некий заполнитель, показывающий поведение при прокрутке модальных окон. Мы используем повторяющиеся перенос строк, чтобы продемонстрировать, как контент может превышать минимальную внутреннюю высоту, тем самым показывая внутреннюю прокрутку. Когда содержимое становится длиннее, чем предопределенная максимальная высота модального окна, содержимое будет обрезано и прокручивается внутри модального окна.&lt;/p&gt;
			&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;&lt;br&gt;
			&lt;p&gt;Это содержимое должно появиться внизу после прокрутки.&lt;/p&gt;
		&lt;/section&gt;`,
	modalFooter: `
		&lt;div class="btn-group"&gt;
			&lt;button type="button" class="btn btn-primary"&gt;Много контента&lt;/button&gt;
			&lt;button type="button" class="btn btn-secondary"&gt;Пустое окно&lt;/button&gt;
			&lt;button type="button" class="btn btn-secondary"&gt;Виджет&lt;/button&gt;
		&lt;/div&gt;`
});'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>
</section>

<section>
	<h3>Размеры модального окна</h3>

	<div class="row">
		<div class="col-12 col-lg-6">
			<h4>Большой размер модального окна</h4>
			<div class="btn-group">
				<button type="button" class="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#modalDemoLarge">
					Модальное окно
				</button>
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"type" => "js",
					"code" => '
document.DashboardRenderer.onLoadClass.createModals.push({
	modalId: \'modalDemoLarge\',
	modalDialogLarge: \'true\',
	...
});'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>

	<div class="row">
		<div class="col-12 col-lg-6">
			<h4>Маленький размер модального окна</h4>
			<div class="btn-group">
				<button type="button" class="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#modalDemoSmall">
					Модальное окно
				</button>
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"type" => "js",
					"code" => '
document.DashboardRenderer.onLoadClass.createModals.push({
	modalId: \'modalDemoSmall\',
	modalDialogSmall: \'true\',
	...
});'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>

	<div class="row">
		<div class="col-12 col-lg-6">
			<h4>Расширенный контент модального окна</h4>
			<div class="btn-group">
				<button type="button" class="btn btn-secondary" data-bs-toggle="modal" data-bs-target="#modalDemoContentFull">
					Модальное окно
				</button>
			</div>
		</div>
		<div class="col-12 col-lg-6">
			<?
				$codeData = array(
					"type" => "js",
					"code" => '
document.DashboardRenderer.onLoadClass.createModals.push({
	modalId: \'modalDemoContentFull\',
	modalContentFull: \'true\',
	...
});'
				);

				include "modules/blocks/forms/template-code.php";
			?>
		</div>
	</div>
</section>

<script type="text/javascript">
	function modalDemoContent(el) {
		let $modal = $(`#${$(el).closest('.modal').attr('id')}`);
		let $modalBody = [modalBase.body.content[0].clone(), modalBase.body.content[1].clone()];

		// Change modal content
		$('#dashboard-isolation, .va-widget--isolation').DashboardRenderer().updateModal({
			modalId: $modal.attr('id'),
			modalBody: $modalBody
		});

		// Change classes on button in footer block of the modal
		$modal.find('.modal-footer .btn:eq(0)').removeClass('btn-secondary').addClass('btn-primary');
		$modal.find('.modal-footer .btn:eq(1), .modal-footer .btn:eq(2)').removeClass('btn-primary').addClass('btn-secondary');
	}

	function modalDemoEmpty(el) {
		let $modal = $(`#${$(el).closest('.modal').attr('id')}`);
		let $modalBody = modalBase.body.empty;

		// Change modal content
		$('#dashboard-isolation, .va-widget--isolation').DashboardRenderer().updateModal({
			modalId: $modal.attr('id'),
			modalBody: $modalBody
		});

		// Change classes on button in footer block of the modal
		$modal.find('.modal-footer .btn:eq(1)').removeClass('btn-secondary').addClass('btn-primary');
		$modal.find('.modal-footer .btn:eq(0), .modal-footer .btn:eq(2)').removeClass('btn-primary').addClass('btn-secondary');
	}

	function modalDemoWidget(el) {
		let $modal = $(`#${$(el).closest('.modal').attr('id')}`);
		let $modalBody = [
			$('<div/>', { id: `${$modal.attr('id')}Widget` }),
			$('<script/>', { type: 'text/javascript', text: `
				// Create the chart
				Highcharts.chart('${$modal.attr('id')}Widget', {
					chart: {
						type: 'pie'
					},
					title: {
						text: 'Browser market shares. January, 2022'
					},
					subtitle: {
						text: 'Click the slices to view versions. Source: <a href="http://statcounter.com" target="_blank">statcounter.com</a>'
					},

					accessibility: {
						announceNewData: {
							enabled: true
						},
						point: {
							valueSuffix: '%'
						}
					},

					plotOptions: {
						pie: {
							borderRadius: 5,
							dataLabels: [{
								enabled: true,
								distance: 15,
								format: '{point.name}'
							}, {
								enabled: true,
								distance: '-30%',
								filter: {
									property: 'percentage',
									operator: '>',
									value: 5
								},
								format: '{point.y:.1f}%',
								style: {
									fontSize: '0.9em',
									textOutline: 'none'
								}
							}]
						}
					},

					tooltip: {
						headerFormat: '<span style="font-size:11px">{series.name}</span><br>',
						pointFormat: '<span style="color:{point.color}">{point.name}</span>: ' +
							'<b>{point.y:.2f}%</b> of total<br/>'
					},

					series: [
						{
							name: 'Browsers',
							colorByPoint: true,
							data: [
								{
									name: 'Chrome',
									y: 61.04,
									drilldown: 'Chrome'
								},
								{
									name: 'Safari',
									y: 9.47,
									drilldown: 'Safari'
								},
								{
									name: 'Edge',
									y: 9.32,
									drilldown: 'Edge'
								},
								{
									name: 'Firefox',
									y: 8.15,
									drilldown: 'Firefox'
								},
								{
									name: 'Other',
									y: 11.02,
									drilldown: null
								}
							]
						}
					],
					drilldown: {
						series: [
							{
								name: 'Chrome',
								id: 'Chrome',
								data: [
									[
										'v97.0',
										36.89
									],
									[
										'v96.0',
										18.16
									],
									[
										'v95.0',
										0.54
									],
									[
										'v94.0',
										0.7
									],
									[
										'v93.0',
										0.8
									],
									[
										'v92.0',
										0.41
									],
									[
										'v91.0',
										0.31
									],
									[
										'v90.0',
										0.13
									],
									[
										'v89.0',
										0.14
									],
									[
										'v88.0',
										0.1
									],
									[
										'v87.0',
										0.35
									],
									[
										'v86.0',
										0.17
									],
									[
										'v85.0',
										0.18
									],
									[
										'v84.0',
										0.17
									],
									[
										'v83.0',
										0.21
									],
									[
										'v81.0',
										0.1
									],
									[
										'v80.0',
										0.16
									],
									[
										'v79.0',
										0.43
									],
									[
										'v78.0',
										0.11
									],
									[
										'v76.0',
										0.16
									],
									[
										'v75.0',
										0.15
									],
									[
										'v72.0',
										0.14
									],
									[
										'v70.0',
										0.11
									],
									[
										'v69.0',
										0.13
									],
									[
										'v56.0',
										0.12
									],
									[
										'v49.0',
										0.17
									]
								]
							},
							{
								name: 'Safari',
								id: 'Safari',
								data: [
									[
										'v15.3',
										0.1
									],
									[
										'v15.2',
										2.01
									],
									[
										'v15.1',
										2.29
									],
									[
										'v15.0',
										0.49
									],
									[
										'v14.1',
										2.48
									],
									[
										'v14.0',
										0.64
									],
									[
										'v13.1',
										1.17
									],
									[
										'v13.0',
										0.13
									],
									[
										'v12.1',
										0.16
									]
								]
							},
							{
								name: 'Edge',
								id: 'Edge',
								data: [
									[
										'v97',
										6.62
									],
									[
										'v96',
										2.55
									],
									[
										'v95',
										0.15
									]
								]
							},
							{
								name: 'Firefox',
								id: 'Firefox',
								data: [
									[
										'v96.0',
										4.17
									],
									[
										'v95.0',
										3.33
									],
									[
										'v94.0',
										0.11
									],
									[
										'v91.0',
										0.23
									],
									[
										'v78.0',
										0.16
									],
									[
										'v52.0',
										0.15
									]
								]
							}
						]
					},

					navigation: {
						breadcrumbs: {
							buttonTheme: {
								style: {
									color: 'var(--highcharts-highlight-color-100)'
								}
							}
						}
					}
				});`
			})
		];

		// Change modal content
		$('#dashboard-isolation, .va-widget--isolation').DashboardRenderer().updateModal({
			modalId: $modal.attr('id'),
			modalBody: $modalBody
		});

		// Change classes on button in footer block of the modal
		$modal.find('.modal-footer .btn:eq(2)').removeClass('btn-secondary').addClass('btn-primary');
		$modal.find('.modal-footer .btn:eq(0), .modal-footer .btn:eq(1)').removeClass('btn-primary').addClass('btn-secondary');
	}

	let modalBase = {
			body: {
				content: [
					$(`<section>
						<h2 class="fs-5">Поповер в модальном окне</h2>
						<p>Эта <button class="btn btn-secondary" data-bs-toggle="popover" title="Заголовок поповера" data-bs-content="Содержимое тела всплывающего окна задается в этом атрибуте.">кнопка</button> вызывает всплывающее окно при нажатии.</p>
						<hr>
						<h2 class="fs-5">Подсказки в модальном окне</h2>
						<p><a href="#" data-bs-toggle="tooltip" title="Тултип">Эта ссылка</a> и <a href="#" data-bs-toggle="tooltip" title="Тултип">эта ссылка</a> имеет всплывающие подсказки при наведении.</p>
					</section>`),
					$(`<section>
						<p>Это некий заполнитель, показывающий поведение при прокрутке модальных окон. Мы используем повторяющиеся перенос строк, чтобы продемонстрировать, как контент может превышать минимальную внутреннюю высоту, тем самым показывая внутреннюю прокрутку. Когда содержимое становится длиннее, чем предопределенная максимальная высота модального окна, содержимое будет обрезано и прокручивается внутри модального окна.</p>
						<br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br>
						<p>Это содержимое должно появиться внизу после прокрутки.</p>
					</section>`)
				],
				empty: ''
			},
			footer: [
				$('<button/>', { class: 'btn btn-primary', onclick: 'modalDemoContent(this);', text: 'Много контента' }),
				$('<button/>', { class: 'btn btn-secondary', onclick: 'modalDemoEmpty(this);', text: 'Пустое окно' }),
				$('<button/>', { class: 'btn btn-secondary', onclick: 'modalDemoWidget(this);', text: 'Виджет' }),
				$('<button/>', { class: 'btn btn-secondary', attr: { 'data-bs-target': '#modalDemo', 'data-bs-toggle': 'modal' }, text: 'Смена модального окна' }),
				$('<button/>', { class: 'btn btn-secondary', attr: { 'data-bs-target': '#modalDemoLarge', 'data-bs-toggle': 'modal' }, text: 'Смена модального окна' })
			]
		};
	let modalPropsArr = [
			{
				'modalId': 'modalDemo',
				'modalTitle': 'Демонстрационное модальное окно (modalDemo)',
				'modalBody': [modalBase.body.content[0].clone(), modalBase.body.content[1].clone()],
				'modalFooter': [modalBase.footer[0].clone(), modalBase.footer[1].clone(), modalBase.footer[2].clone(), modalBase.footer[4].clone()]
			},
			{
				'modalId': 'modalDemoLarge',
				'modalTitle': 'Демонстрационное модальное окно (modalDemoLarge)',
				'modalBody': [modalBase.body.content[0].clone(), modalBase.body.content[1].clone()],
				'modalFooter': [modalBase.footer[0].clone(), modalBase.footer[1].clone(), modalBase.footer[2].clone(), modalBase.footer[3].clone()],
				'modalDialogLarge': true
			},
			{
				'modalId': 'modalDemoSmall',
				'modalTitle': 'Демонстрационное модальное окно (modalDemoSmall)',
				'modalBody': [modalBase.body.content[0].clone(), modalBase.body.content[1].clone()],
				'modalFooter': [modalBase.footer[0].clone(), modalBase.footer[1].clone(), modalBase.footer[2].clone()],
				'modalDialogSmall': true
			},
			{
				'modalId': 'modalDemoContentFull',
				'modalTitle': 'Демонстрационное модальное окно (modalContentFull)',
				'modalBody': [
					$('<iframe src="widget-leaflet-page.php" width="1840" height="980" />')
				],
				'modalFooter': [],
				'modalDialogLarge': true,
				'modalContentFull': true
			}
		];

	document.addEventListener("DOMContentLoaded", () => {
		if ($('#dashboard-isolation').length) {
			modalPropsArr.forEach(function(modalPropsItem) {
				document.DashboardRenderer.onLoadClass.createModals.push(modalPropsItem);
			});
		} else {
			setTimeout(function() {
				modalPropsArr.forEach(function(modalPropsItem) {
					$('#components-modal').DashboardRenderer().createModal(modalPropsItem);
				});
			}, 0);
		}
	});
</script>

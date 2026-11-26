<script type="text/javascript">
	// Контент хлебных крошек в шапке дашборда
	let headerBreadcrumb = {
		"home": {
			"href": "/",
			"trigger": "link"
		},
		"list": [
			{
				"title": "КАИП",
				"href": "/",
				"trigger": "link"
			},
			{
				"title": "Перечень объектов",
				"href": "/",
				"trigger": "link"
			},
			{
				"title": "2-квартирный жилой дом в п. Бахта Туруханского района",
				"href": "/",
				"trigger": "link"
			}
		]
	};

	// Контент меню в шапке дашборда
	let headerNavs = [];

	<? if (isset($headerNavData) && count($headerNavData) > 0): ?>
		<? foreach ($headerNavData as $itemNav): ?>
			headerNavs.push({
				"title": "<?= $itemNav["name"]; ?>",
				"href": "<?= $itemNav["href"]; ?>",
				"trigger": "link"<?= (($itemNav["active"] == true) ? ", \"active\": true" : ""); ?>
			});
		<? endforeach; ?>
	<? endif; ?>

	// Контент модального окно паспорта дашборда
	let dashboardInfo = [
		{
			"name": "Наименование",
			"value": "Реализация краткосрочного плана 2023-2025 Региональной программы капитального ремонта в МКД."
		},
		{
			"name": "Краткое описание",
			"value": "исходными данными являются плановые и фактические показатели проведения капитального ремонта общего имущества многоквартирных домов на территории Красноярского края в разрезе многоквартирных домов и в разрезе видов работ. Контрольными точками служат ежемесячные и ежеквартальные показатели выполнения работ."
		},
		{
			"name": "Цель разработки",
			"value": "создание инструмента для визуализации и анализа данных, который позволяет быстро и удобно получать информацию о показателях проведения капитального ремонта в реальном времени."
		},
		{
			"name": "Эффект от внедрения",
			"value": "улучшение принятия решений, прогнозирование и планирование, идентификация проблем и возможностей, оптимизация бизнес-процессов, повышение прозрачности, персонализация отчетности."
		},
		{
			"name": "Владелец",
			"value": [
				"<b>1.&ensp;Шанина Олеся Монсуровна</b>",
				"начальник отдела мониторинга и внутреннего контроля",
				"<i class=\"fa fa-phone\"></i>&ensp;988-93-25&nbsp;(4011)",
				"<i class=\"fa fa-envelope\"></i>&ensp;<a href=\"mailto:tz309@mail.ru\" target=\"_blank\">tz309@mail.ru</a>"
			]
		},
		{
			"name": "Ответственный методолог",
			"value": [
				"<b>1.&ensp;Шанина Олеся Монсуровна</b>",
				"начальник отдела мониторинга и внутреннего контроля",
				"<i class=\"fa fa-phone\"></i>&ensp;988-93-25&nbsp;(4011)",
				"<i class=\"fa fa-envelope\"></i>&ensp;<a href=\"mailto:tz309@mail.ru\" target=\"_blank\">tz309@mail.ru</a>"
			]
		},
		{
			"name": "Ответственный за данные",
			"value": [
				[
					"<b>1.&ensp;Шанина Олеся Монсуровна</b>",
					"начальник отдела мониторинга и внутреннего контроля",
					"<i class=\"fa fa-phone\"></i>&ensp;988-93-25&nbsp;(4011)",
					"<i class=\"fa fa-envelope\"></i>&ensp;<a href=\"mailto:tz309@mail.ru\" target=\"_blank\">tz309@mail.ru</a>"
				],
				[
					"<b>2.&ensp;Коршунов Сергей Сергеевич</b>",
					"заместитель начальника отдела мониторинга и внутреннего контроля",
					"<i class=\"fa fa-phone\"></i>&ensp;988-93-25&nbsp;(4012)",
					"<i class=\"fa fa-envelope\"></i>&ensp;<a href=\"mailto:kss@fondkr24.ru\" target=\"_blank\">kss@fondkr24.ru</a>"
				]
			]
		},
		{
			"name": "Периодичность обновления",
			"value": "ежемесячно, по истечении отчетного периода до 5-го числа месяца, следующего за отчетным."
		},
		{
			"name": "Синхронизация данных",
			"value": "ежедневно, в 11:20."
		},
		{
			"name": "СРОКИ ЗАПОЛНЕНИЯ ФОРМ СБОРА ДАННЫХ ОРГАНАМИ МЕСТНОГО САМОУПРАВЛЕНИЯ<br>(в лице представителей ЕДДС)<br>в периоды опасных гидрологических явлений",
			"value": [
				[
					"<b>в режиме ПОВСЕДНЕВНОЙ ДЕЯТЕЛЬНОСТИ:</b>&ensp;ежесуточно к&thinsp;00:00&thinsp;(КРСК)"
				],
				[
					"<b>в режиме ПОВЫШЕННОЙ ГОТОВНОСТИ:</b>&ensp;ежесуточно<br/>к&thinsp;00:00&thinsp;(КРСК) и&thinsp;14:00&thinsp;(КРСК)"
				],
				[
					"<b>в режиме ЧРЕЗВЫЧАЙНОЙ СИТУАЦИИ:</b>&ensp;ежесуточно к&thinsp;00:00&thinsp;(КРСК)<br/>и далее каждые 2&thinsp;часа<br/>с момента возникновения ЧС"
				]
			]
		}
	];

	let w = {
		general: {
			renderTo: '<?= $widgetData["bodyId"]; ?>'
		},
		props: {
			dhrDashboardIsolation: true,
			dhrThemeIsDefaultDark: false,
			dhrHeaderTitle: 'Шаблон стилей дашбордов',
			dhrOffcanvasShow: true,
			dhrUpdateInfoDateValue: 'дата не определена',
			dhrUpdateInfoPeriodValue: 'ежедневно',
			dhrIconThemeSwitchIconDark: '<?= THEME["dark"]["icon"]; ?>',
			dhrIconThemeSwitchTooltipDark: '<?= THEME["dark"]["tooltip"]; ?>',
			dhrIconThemeSwitchIconLight: '<?= THEME["light"]["icon"]; ?>',
			dhrIconThemeSwitchTooltipLight: '<?= THEME["light"]["tooltip"]; ?>',
			breadcrumb: headerBreadcrumb,
			navs: headerNavs
		}
	};
	w.props['dashboard-info'] = dashboardInfo;

	w.props.offcanvasBody = [
		`<ul class="navbar-nav">
			<li class="nav-item">
				<a data-trigger="click" class="nav-link active" href="#">Рейтинг интегральный</a>
				<ul>
					<li class="nav-item">
						<a data-trigger="click" class="nav-link" href="#">Экономика</a>
					</li>
					<li class="nav-item">
						<a data-trigger="click" class="nav-link" href="#">Качество управления</a>
					</li>
					<li class="nav-item">
						<a data-trigger="click" class="nav-link disabled" href="#">Социология</a>
					</li>
				</ul>
			</li>
			<li class="nav-item">
				<a data-trigger="click" class="nav-link" href="#">Эффективность МО</a>
				<ul>
					<li class="nav-item">
						<a data-trigger="click" class="nav-link" href="#">Экономика</a>
					</li>
					<li class="nav-item">
						<a data-trigger="click" class="nav-link" href="#">Качество управления</a>
						<ul>
							<li class="nav-item">
								<a data-trigger="click" class="nav-link" href="#">Приоритеты на контроле</a>
							</li>
						</ul>
					</li>
					<li class="nav-item">
						<a data-trigger="click" class="nav-link" href="#">Социология</a>
						<ul>
							<li class="nav-item">
								<a data-trigger="click" class="nav-link" href="#">Доверие населения</a>
							</li>
							<li class="nav-item">
								<a data-trigger="click" class="nav-link" href="#">Качество жизни</a>
							</li>
							<li class="nav-item">
								<a data-trigger="click" class="nav-link" href="#">Качество услуг</a>
							</li>
							<li class="nav-item">
								<a data-trigger="click" class="nav-link" href="#">Социальное самочувствие</a>
							</li>
						</ul>
					</li>
				</ul>
			</li>
		</ul>`,
		$('<hr>'),
		$(`<section>
			<h2 class="fs-5">Поповер в боковой панели</h2>
			<p>Эта <button class="btn btn-secondary" data-bs-toggle="popover" title="Заголовок поповера" data-bs-content="Содержимое тела всплывающего окна задается в этом атрибуте.">кнопка</button> вызывает всплывающее окно при нажатии.</p>
			<hr>
			<h2 class="fs-5">Подсказки в боковой панели</h2>
			<p><a href="#" data-bs-toggle="tooltip" title="Тултип">Эта ссылка</a> и <a href="#" data-bs-toggle="tooltip" title="Тултип">эта ссылка</a> имеет всплывающие подсказки при наведении.</p>
		</section>`),
		$('<hr>'),
		$('<div/>', { id: `${w.general.renderTo}Widget` }),
		$('<script/>', { type: 'text/javascript', text: `
			// Create the chart
			Highcharts.chart('${w.general.renderTo}Widget', {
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

	$(`#${w.general.renderTo}`).dashboardHeaderRender(
		'create', {
			breadcrumb: (w.props.breadcrumb ?? []),
			callbacks: (w.props.callbacks ?? {}),
			dashboardInfo: (w.props['dashboard-info'] ?? []),
			general: w.general,
			headerSettings: w.props,
			navs: (w.props.navs ?? [])
		}
	);
</script>

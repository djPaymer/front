<?
/*
 * В данный файл пишутся переменные списков данных для созданных в модуле template файлов
 */

if (!isset($widgetsKpiData)) $widgetsKpiData = array(
	array("code" => "widgets-kpi-default", "name" => "Карточка KPI: Стандартный вид"),
	array("code" => "widgets-kpi-text-label", "name" => "Карточка KPI: Заголовок показателя KPI"),
	array("code" => "widgets-kpi-addit", "name" => "Карточка KPI: Типы доп. элемента"),
	array("code" => "widgets-kpi-addit-tooltip", "name" => "Карточка KPI: Доп. элемент, всплывающая подсказка"),
	array("code" => "widgets-kpi-addit-onclick", "name" => "Карточка KPI: Доп. элемент, событие нажатия на доп. элемент"),
	array("code" => "widgets-kpi-number-size", "name" => "Карточка KPI: Размер показателя KPI"),
	array("code" => "widgets-kpi-label-pos", "name" => "Карточка KPI: Расположение подписи"),
	array("code" => "widgets-kpi-trend-vert", "name" => "Карточка KPI: Расположение динамики"),
	array("code" => "widgets-kpi-color", "name" => "Карточка KPI: Цвета текста элементов"),
	array("code" => "trends-kpi-default", "name" => "Динамика: Стандартный вид"),
	array("code" => "trends-kpi-empty-colored", "name" => "Динамика: Цвет при отсутствии динамики"),
	array("code" => "trends-kpi-use-background", "name" => "Динамика: Фон динамики"),
	array("code" => "trends-kpi-format-options", "name" => "Динамика: Изменение форматирования числа"),
	array("code" => "trends-kpi-unit", "name" => "Динамика: Добавление ед. измерения"),
	array("code" => "trends-kpi-invert-color", "name" => "Динамика: Инверсия направления динамики"),
	array("code" => "trends-kpi-invert-icon", "name" => "Динамика: Инверсия иконки динамики"),
	array("code" => "trends-kpi-tooltip", "name" => "Динамика: Всплывающая подсказка"),
	array("code" => "trends-kpi-onclick", "name" => "Динамика: Событие нажатия на динамику")
);

if (!isset($widgetsKpiSections)) $widgetsKpiSections = array(
	"widgets-kpi-default" => array(
		"content" => array(
			"text" => "\n
<p>Для вывода стандартного вида карточки KPI нужно в js коде использовать функцию <code>document.lib.renderKpiWidget();</code></p>\n
<p>Для вывода карточки KPI определен минимальный набор обязательных парамертов относящийся к группе параметров <code>\"general\"</code>:</p>\n
<ul>\n
<li><code>\"number\"</code> - значение показателя KPI;</li>\n
<li><code>\"trend\"</code> - динамика показателя KPI.</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderKpiWidget({
	general: {
		number: 3671,
		trend: 143
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "kpi-default-up", "name" => "Заголовок виджета",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-default-up",
							"number" => 3671,
							"trend" => 143
						)
					)
				))
			),
			array("code" => "kpi-default-down", "name" => "Заголовок виджета",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-default-down",
							"number" => 4832,
							"trend" => -186
						)
					)
				))
			),
			array("code" => "kpi-default-none", "name" => "Заголовок виджета",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-default-none",
							"number" => 2764,
							"trend" => 0
						)
					)
				))
			)
		)
	),
	"widgets-kpi-text-label" => array(
		"content" => array(
			"text" => "\n
<p>Для вывода заголовка показателя KPI в параметрах должна быть определена группа <code>\"number\"</code> с параметром <code>\"textLabel\"</code>.</p>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderKpiWidget({
	general: {
		number: 3671,
		trend: 143
	},
	number: {
		textLabel: "Заголовок карточки KPI"
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "kpi-text-label-up", "name" => "Заголовок виджета",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-text-label-up",
							"number" => 3671,
							"trend" => 143
						),
						"number" => array(
							"textLabel" => "Заголовок карточки KPI"
						)
					)
				))
			),
			array("code" => "kpi-text-label-down", "name" => "Заголовок виджета",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-text-label-down",
							"number" => 4832,
							"trend" => -186
						),
						"number" => array(
							"textLabel" => "Заголовок карточки KPI"
						)
					)
				))
			),
			array("code" => "kpi-text-label-none", "name" => "Заголовок виджета",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-text-label-none",
							"number" => 2764,
							"trend" => 0
						),
						"number" => array(
							"textLabel" => "Заголовок карточки KPI"
						)
					)
				))
			)
		)
	),
	"widgets-kpi-addit" => array(
		"content" => array(
			"text" => "\n
<p>Для вывода доп. элемента в параметрах должна быть определена группа <code>\"addit\"</code> с параметром <code>\"type\"</code> (желательно должен быть задан заголовок показателя KPI).</p>\n
<p>Типы доп. элементов (параметр <code>\"type\"</code> в группе <code>\"addit\"</code>):</p>\n
<ul>\n
<li><code>\"icon\"</code> - иконка;</li>\n
<li><code>\"status\"</code> - статус;</li>\n
<li><code>\"badge\"</code> - значок.</li>\n
</ul>\n
<p>Настройки элемента <b>\"Иконка\"</b>:</p>\n
<ul>\n
<li>Параметр <code>\"icon\"</code> в группе <code>\"addit\"</code> - иконка (по умолчанию используется иконка <i class=\"fa fa-line-chart\"></i> - <code>\"fa fa-line-chart\"</code>).</li>\n
</ul>\n
<p>Настройки элемента <b>\"Статус\"</b> (подгруппа <code>\"status\"</code> в группе <code>\"addit\"</code>):</p>\n
<ul>\n
<li>Параметр <code>\"state\"</code> - состояние статуса, возможные значения: <code>\"up\"</code>, <code>\"down\"</code>, <code>\"none\"</code> (по умолчанию <code>\"none\"</code>).</li>\n
</ul>\n
<p>Настройки элемента <b>\"Значок\"</b> (подгруппа <code>\"badge\"</code> в группе <code>\"addit\"</code>):</p>\n
<ul>\n
<li>Параметр <code>\"state\"</code> - состояние значка, возможные значения: <code>\"up\"</code>, <code>\"down\"</code>, <code>\"none\"</code> (по умолчанию <code>\"none\"</code>);</li>\n
<li>Параметр <code>\"text\"</code> - текст значка.</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => '// Пример вывода доп. элемента типа "Значок"

document.lib.renderKpiWidget({
	general: {
		number: 1295,
		trend: 38
	},
	number: {
		textLabel: "С элементом"
	},
	addit: {
		type: "badge",
		badge: {
			state: "down",
			text: "Просрочено"
		}
	}
});

/* Где, значения "state" для элементов "Статус" и "Значок":
 * - "up" - фон элемента зеленого цвета;
 * - "down" - фон элемента красного цвета;
 * - "none" - фон элемент жёлтого цвета (либо серого если отключена настройка покраски элемента динамики при её отсутствии);
 */'
			)
		),
		"widgets" => array(
			array("code" => "kpi-addit-none", "name" => "По умолчанию",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-addit-none",
							"number" => 3671,
							"trend" => 143
						),
						"number" => array(
							"textLabel" => "Без элемента"
						)
					)
				))
			),
			array("code" => "kpi-addit-icon", "name" => "Иконка",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-addit-icon",
							"number" => 4832,
							"trend" => -186
						),
						"number" => array(
							"textLabel" => "С элементом"
						),
						"addit" => array(
							"type" => "icon"
						)
					)
				))
			),
			array("code" => "kpi-addit-status", "name" => "Статус",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-addit-status",
							"number" => 2764,
							"trend" => 0
						),
						"number" => array(
							"textLabel" => "С элементом"
						),
						"addit" => array(
							"type" => "status",
							"status" => array(
								"state" => "up"
							)
						)
					)
				))
			),
			array("code" => "kpi-addit-badge", "name" => "Значок",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-addit-badge",
							"number" => 1295,
							"trend" => 38
						),
						"number" => array(
							"textLabel" => "С элементом"
						),
						"addit" => array(
							"type" => "badge",
							"badge" => array(
								"state" => "down",
								"text" => "Просрочено"
							)
						)
					)
				))
			)
		)
	),
	"widgets-kpi-addit-tooltip" => array(
		"content" => array(
			"text" => "\n
<p>Для вывода всплывающей подсказки доп. элемента в параметрах должна быть определена группа <code>\"addit\"</code> с подгруппой <code>\"tooltip\"</code> и параметрами: <code>\"use\"</code> и <code>\"text\"</code>.</p>\n
<p>Параметр <code>\"use\"</code> принимает след. значения:</p>\n
<ul>\n
<li><code>false</code> - по умолчанию отключен вывод всплывающей подсказки доп. элемента;</li>\n
<li><code>true</code> - включить вывод всплывающей подсказки доп. элемента.</li>\n
</ul>\n
<p>Параметр <code>\"text\"</code> принимает строковые значения.</p>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderKpiWidget({
	general: {
		number: 2764,
		trend: 0
	},
	number: {
		textLabel: "С элементом"
	},
	addit: {
		type: "status",
		status: {
			state: "up"
		},
		tooltip: {
			use: true,
			text: "Пример всплывающей подсказки на доп. элементе \"Статус\""
		}
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "kpi-addit-tooltip-none", "name" => "По умолчанию",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-addit-tooltip-none",
							"number" => 3671,
							"trend" => 143
						),
						"number" => array(
							"textLabel" => "Без элемента (без подсказки)"
						)
					)
				))
			),
			array("code" => "kpi-addit-tooltip-icon", "name" => "Иконка",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-addit-tooltip-icon",
							"number" => 4832,
							"trend" => -186
						),
						"number" => array(
							"textLabel" => "С элементом"
						),
						"addit" => array(
							"type" => "icon",
							"tooltip" => array(
								"use" => true,
								"text" => "Пример всплывающей подсказки на доп. элементе \"Иконка\""
							)
						)
					)
				))
			),
			array("code" => "kpi-addit-tooltip-status", "name" => "Статус",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-addit-tooltip-status",
							"number" => 2764,
							"trend" => 0
						),
						"number" => array(
							"textLabel" => "С элементом"
						),
						"addit" => array(
							"type" => "status",
							"status" => array(
								"state" => "up"
							),
							"tooltip" => array(
								"use" => true,
								"text" => "Пример всплывающей подсказки на доп. элементе \"Статус\""
							)
						)
					)
				))
			),
			array("code" => "kpi-addit-tooltip-badge", "name" => "Значок",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-addit-tooltip-badge",
							"number" => 1295,
							"trend" => 38
						),
						"number" => array(
							"textLabel" => "С элементом"
						),
						"addit" => array(
							"type" => "badge",
							"badge" => array(
								"state" => "down",
								"text" => "Просрочено"
							),
							"tooltip" => array(
								"use" => true,
								"text" => "Пример всплывающей подсказки на доп. элементе \"Значок\""
							)
						)
					)
				))
			)
		)
	),
	"widgets-kpi-addit-onclick" => array(
		"content" => array(
			"text" => "\n
<p>Для назначения события нажатия на доп. элемент в параметрах должна быть определена группа <code>\"addit\"</code> с подгруппой <code>\"onclick\"</code> и параметрами: <code>\"funcName\"</code> и <code>\"funcArgs\"</code>.</p>\n
<p>Параметр <code>\"funcName\"</code> принимает строковые значения (название функции).</p>\n
<p>Параметр <code>\"funcArgs\"</code> принимает массив параметров функции.</p>\n
<script type=\"text/javascript\">\n
\tfunction additClickExample(number, trend, addit) {\n
\t\talert('Показатель: ' + number.toString() + '; Динамика: ' + trend.toString() + '; Доп. элемент: ' + addit.toString());\n
\t}\n
</script>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => '// Пример объявления функции нажатия на доп. элемент
function additClickExample(number, trend, addit) {
	alert("Показатель: " + number.toString() + "; Динамика: " + trend.toString() + "; Доп. элемент: " + addit.toString());
}

document.lib.renderKpiWidget({
	general: {
		number: 4832,
		trend: -186
	},
	number: {
		textLabel: "С элементом"
	},
	addit: {
		type: "icon",
		onclick: {
			funcName: "additClickExample",
			funcArgs: [4832, -186, "Иконка"]
		}
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "kpi-addit-onclick-none", "name" => "По умолчанию",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-addit-onclick-none",
							"number" => 3671,
							"trend" => 143
						),
						"number" => array(
							"textLabel" => "Без элемента (без события)"
						)
					)
				))
			),
			array("code" => "kpi-addit-onclick-icon", "name" => "Иконка",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-addit-onclick-icon",
							"number" => 4832,
							"trend" => -186
						),
						"number" => array(
							"textLabel" => "С элементом"
						),
						"addit" => array(
							"type" => "icon",
							"onclick" => array(
								"funcName" => "additClickExample",
								"funcArgs" => array(4832, -186, "Иконка")
							)
						)
					)
				))
			),
			array("code" => "kpi-addit-onclick-status", "name" => "Статус",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-addit-onclick-status",
							"number" => 2764,
							"trend" => 0
						),
						"number" => array(
							"textLabel" => "С элементом"
						),
						"addit" => array(
							"type" => "status",
							"status" => array(
								"state" => "up"
							),
							"onclick" => array(
								"funcName" => "additClickExample",
								"funcArgs" => array(2764, 0, "Статус")
							)
						)
					)
				))
			),
			array("code" => "kpi-addit-onclick-badge", "name" => "Значок",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-addit-onclick-badge",
							"number" => 1295,
							"trend" => 38
						),
						"number" => array(
							"textLabel" => "С элементом"
						),
						"addit" => array(
							"type" => "badge",
							"badge" => array(
								"state" => "down",
								"text" => "Просрочено"
							),
							"onclick" => array(
								"funcName" => "additClickExample",
								"funcArgs" => array(1295, 38, "Значок")
							)
						)
					)
				))
			)
		)
	),
	"widgets-kpi-number-size" => array(
		"content" => array(
			"text" => "\n
<p>Для изменения размера показателя KPI в параметрах должна быть определена группа <code>\"number\"</code> с параметром <code>\"valSize\"</code>.</p>\n
<p>Данный параметр принимает след. значения:</p>\n
<ul>\n
<li><code>\"large\"</code> - увеличенный размер показателя KPI (размер шрифта в 32px);</li>\n
<li><code>\"base\"</code> - стандартный размер показателя KPI (размер шрифта в 28px);</li>\n
<li><code>\"small\"</code> - уменьшенный размер показателя KPI (размер шрифта в 24px);</li>\n
<li><code>\"extra-small\"</code> - сильно уменьшенный размер показателя KPI (размер шрифта в 20px).</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => '
document.lib.renderKpiWidget({
	general: {
		number: 2764,
		trend: 0
	},
	number: {
		valSize: "small",
		textLabel: "Измененный размер текста"
	},
	addit: {
		type: "status",
		status: {
			state: "up"
		}
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "kpi-number-size-base", "name" => "По умолчанию",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-number-size-base",
							"number" => 3671,
							"trend" => 143
						),
						"number" => array(
							"textLabel" => "Базовый размер текста"
						)
					)
				))
			),
			array("code" => "kpi-number-size-large", "name" => "Увеличенный",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-number-size-large",
							"number" => 4832,
							"trend" => -186
						),
						"number" => array(
							"valSize" => "large",
							"textLabel" => "Измененный размер текста"
						),
						"addit" => array(
							"type" => "icon"
						)
					)
				))
			),
			array("code" => "kpi-number-size-small", "name" => "Уменьшенный",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-number-size-small",
							"number" => 2764,
							"trend" => 0
						),
						"number" => array(
							"valSize" => "small",
							"textLabel" => "Измененный размер текста"
						),
						"addit" => array(
							"type" => "status",
							"status" => array(
								"state" => "up"
							)
						)
					)
				))
			),
			array("code" => "kpi-number-size-extra-small", "name" => "Сильно уменьшенный",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-number-size-extra-small",
							"number" => 1295,
							"trend" => 38
						),
						"number" => array(
							"valSize" => "extra-small",
							"textLabel" => "Измененный размер текста"
						),
						"addit" => array(
							"type" => "badge",
							"badge" => array(
								"state" => "down",
								"text" => "Просрочено"
							)
						)
					)
				))
			)
		)
	),
	"widgets-kpi-label-pos" => array(
		"content" => array(
			"text" => "\n
<p>Для изменения расположения подписи в параметрах должна быть определена группа <code>\"number\"</code> с параметром <code>\"posLabel\"</code>.</p>\n
<p>Данный параметр принимает след. значения:</p>\n
<ul>\n
<li><code>\"top\"</code> - стандартное расположение подписи;</li>\n
<li><code>\"bottom\"</code> - расположение подписи после показателя KPI;</li>\n
<li><code>\"none\"</code> - скрытие подписи из карточки KPI.</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => '
document.lib.renderKpiWidget({
	general: {
		number: 4832,
		trend: -186
	},
	number: {
		posLabel: "bottom",
		textLabel: "Подпись после показателя KPI"
	},
	addit: {
		type: "icon"
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "kpi-label-pos-top", "name" => "По умолчанию",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-label-pos-top",
							"number" => 3671,
							"trend" => 143
						),
						"number" => array(
							"textLabel" => "Базовое расположение подписи"
						)
					)
				))
			),
			array("code" => "kpi-label-pos-bottom", "name" => "С подписью",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-label-pos-bottom",
							"number" => 4832,
							"trend" => -186
						),
						"number" => array(
							"posLabel" => "bottom",
							"textLabel" => "Подпись после показателя KPI"
						),
						"addit" => array(
							"type" => "icon"
						)
					)
				))
			),
			array("code" => "kpi-label-pos-none", "name" => "Без подписи",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-label-pos-none",
							"number" => 2764,
							"trend" => 0
						),
						"number" => array(
							"posLabel" => "none",
							"textLabel" => "Скрытие подписи из карточки KPI"
						),
						"addit" => array(
							"type" => "status",
							"status" => array(
								"state" => "up"
							)
						)
					)
				))
			)
		)
	),
	"widgets-kpi-trend-vert" => array(
		"content" => array(
			"text" => "\n
<p>Для изменения расположения динамики в параметрах должна быть определена группа <code>\"trend\"</code> с параметром <code>\"isVertical\"</code>.</p>\n
<p>Данный параметр принимает след. значения:</p>\n
<ul>\n
<li><code>false</code> - по умолчанию отключено вертикальное расположение динамики;</li>\n
<li>\n
	<code>true</code> - применяет вертикальное расположение динамики относительно показателя KPI:\n
	<ul>\n
		<li>после показателя KPI - если подпись расположена до показателя;</li>\n
		<li>до показателя KPI - если подпись расположена после показателя.</li>\n
	</ul>\n
</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => '
document.lib.renderKpiWidget({
	general: {
		number: 2764,
		trend: 0
	},
	number: {
		posLabel: "bottom",
		textLabel: "Вертикальное расположение динамики к показателю KPI (обратное)"
	},
	trend: {
		isVertical: true
	},
	addit: {
		type: "status",
		status: {
			state: "up"
		}
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "kpi-trend-vert-false", "name" => "По умолчанию",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-trend-vert-false",
							"number" => 3671,
							"trend" => 143
						),
						"number" => array(
							"textLabel" => "Базовое расположение динамики справа от показателя KPI"
						)
					)
				))
			),
			array("code" => "kpi-trend-vert-true", "name" => "Вертикально",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-trend-vert-true",
							"number" => 4832,
							"trend" => -186
						),
						"number" => array(
							"textLabel" => "Вертикальное расположение динамики к показателю KPI"
						),
						"trend" => array(
							"isVertical" => true
						),
						"addit" => array(
							"type" => "icon"
						)
					)
				))
			),
			array("code" => "kpi-trend-vert-true-reverse", "name" => "Вертикально",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-kpi-trend-vert-true-reverse",
							"number" => 2764,
							"trend" => 0
						),
						"number" => array(
							"posLabel" => "bottom",
							"textLabel" => "Вертикальное расположение динамики к показателю KPI (обратное)"
						),
						"trend" => array(
							"isVertical" => true
						),
						"addit" => array(
							"type" => "status",
							"status" => array(
								"state" => "up"
							)
						)
					)
				))
			),
			array("code" => "kpi-trend-vert-true-reverse", "name" => "Без заголовка",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"number" => 4832,
								"trend" => -186
							),
							"trend" => array(
								"isVertical" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"number" => 2764,
								"trend" => 0
							),
							"number" => array(
								"posLabel" => "bottom"
							),
							"trend" => array(
								"isVertical" => true
							)
						)
					))
				)
			)
		)
	),
	"widgets-kpi-color" => array(
		"content" => array(
			"text" => "\n
<p>Задать индивидуальный цвет текста можно след. элементам карточки KPI:</p>\n
<ul>\n
<li><code>\"label\"</code> - заголовок карточки KPI;</li>\n
<li><code>\"number\"</code> - значение показателя KPI;</li>\n
<li><code>\"directionTrend\"</code> - направление динамики показателя KPI;</li>\n
<li><code>\"trend\"</code> - динамика показателя KPI.</li>\n
</ul>\n
<p>Для задания цвета элементов в параметрах должна быть определена группа <code>\"colors\"</code> с параметрами соответствующими описанным выше элементам.</p>\n
<p>Данные параметры принимают строковые значения.</p>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => '
document.lib.renderKpiWidget({
	general: {
		number: 3671,
		trend: 143
	},
	colors: {
		label: "var(--dashboard-color-status-red)"
	},
	number: {
		textLabel: "Цвета светофора (красный)"
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "kpi-color-label", "name" => "Цвет заголовка карточки KPI",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"number" => 3671,
								"trend" => 143
							),
							"colors" => array(
								"label" => "var(--dashboard-color-status-red)"
							),
							"number" => array(
								"textLabel" => "Цвета светофора (красный)"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"number" => 3671,
								"trend" => 143
							),
							"colors" => array(
								"label" => "var(--dashboard-color-status-yellow)"
							),
							"number" => array(
								"textLabel" => "Цвета светофора (желтый)"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"number" => 3671,
								"trend" => 143
							),
							"colors" => array(
								"label" => "var(--dashboard-color-status-green)"
							),
							"number" => array(
								"textLabel" => "Цвета светофора (зеленый)"
							)
						)
					))
				)
			),
			array("code" => "kpi-color-number", "name" => "Цвет значения показателя KPI",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"number" => 4832,
								"trend" => -186
							),
							"colors" => array(
								"number" => "var(--dashboard-color-status-red)"
							),
							"number" => array(
								"textLabel" => "Цвета светофора (красный)"
							),
							"addit" => array(
								"type" => "icon"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"number" => 4832,
								"trend" => -186
							),
							"colors" => array(
								"number" => "var(--dashboard-color-status-yellow)"
							),
							"number" => array(
								"textLabel" => "Цвета светофора (желтый)"
							),
							"addit" => array(
								"type" => "icon"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"number" => 4832,
								"trend" => -186
							),
							"colors" => array(
								"number" => "var(--dashboard-color-status-green)"
							),
							"number" => array(
								"textLabel" => "Цвета светофора (зеленый)"
							),
							"addit" => array(
								"type" => "icon"
							)
						)
					))
				)
			),
			array("code" => "kpi-color-trend", "name" => "Цвет динамики показателя KPI",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"number" => 2764,
								"trend" => 0
							),
							"colors" => array(
								"directionTrend" => "var(--dashboard-color-status-red)",
								"trend" => "var(--dashboard-color-status-red)"
							),
							"number" => array(
								"textLabel" => "Цвета светофора (красный)"
							),
							"trend" => array(
								"emptyColored" => false
							),
							"addit" => array(
								"type" => "status",
								"status" => array(
									"state" => "up"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"number" => 2764,
								"trend" => 0
							),
							"colors" => array(
								"directionTrend" => "var(--dashboard-color-status-yellow)",
								"trend" => "var(--dashboard-color-status-yellow)"
							),
							"number" => array(
								"textLabel" => "Цвета светофора (желтый)"
							),
							"trend" => array(
								"emptyColored" => false
							),
							"addit" => array(
								"type" => "status",
								"status" => array(
									"state" => "up"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"number" => 2764,
								"trend" => 0
							),
							"colors" => array(
								"directionTrend" => "var(--dashboard-color-status-green)",
								"trend" => "var(--dashboard-color-status-green)"
							),
							"number" => array(
								"textLabel" => "Цвета светофора (зеленый)"
							),
							"trend" => array(
								"emptyColored" => false
							),
							"addit" => array(
								"type" => "status",
								"status" => array(
									"state" => "up"
								)
							)
						)
					))
				)
			),
			array("code" => "kpi-color-trend-withoutBackground", "name" => "Цвет динамики показателя KPI (без фона)",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"number" => 2764,
								"trend" => 0
							),
							"colors" => array(
								"trend" => "var(--dashboard-color-status-red)"
							),
							"number" => array(
								"textLabel" => "Цвета светофора (красный)"
							),
							"trend" => array(
								"emptyColored" => false,
								"useBackground" => false
							),
							"addit" => array(
								"type" => "status",
								"status" => array(
									"state" => "up"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"number" => 2764,
								"trend" => 0
							),
							"colors" => array(
								"trend" => "var(--dashboard-color-status-yellow)"
							),
							"number" => array(
								"textLabel" => "Цвета светофора (желтый)"
							),
							"trend" => array(
								"emptyColored" => false,
								"useBackground" => false
							),
							"addit" => array(
								"type" => "status",
								"status" => array(
									"state" => "up"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"number" => 2764,
								"trend" => 0
							),
							"colors" => array(
								"trend" => "var(--dashboard-color-status-green)"
							),
							"number" => array(
								"textLabel" => "Цвета светофора (зеленый)"
							),
							"trend" => array(
								"emptyColored" => false,
								"useBackground" => false
							),
							"addit" => array(
								"type" => "status",
								"status" => array(
									"state" => "up"
								)
							)
						)
					))
				)
			)
		)
	),
	"trends-kpi-default" => array(
		"content" => array(
			"text" => "\n
<p>Для вывода стандартного вида динамики KPI нужно в js коде использовать функцию <code>document.lib.renderKpiTrend();</code></p>\n
<p>Для вывода динамики KPI определен минимальный набор обязательных парамертов относящийся к группе параметров <code>\"general\"</code>:</p>\n
<ul>\n
<li><code>\"trend\"</code> - динамика показателя KPI.</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderKpiTrend({
	general: {
		trend: 143
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "trend-default-up", "type" => "trend",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-trend-default-up",
							"trend" => 143
						)
					)
				))
			),
			array("code" => "trend-default-down", "type" => "trend",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-trend-default-down",
							"trend" => -186
						)
					)
				))
			),
			array("code" => "trend-default-none", "type" => "trend",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-trend-default-none",
							"trend" => 0
						)
					)
				))
			)
		)
	),
	"trends-kpi-empty-colored" => array(
		"content" => array(
			"text" => "\n
<p>Для управления цветом элемента при отсутствии динамики в параметрах должна быть определена группа <code>\"trend\"</code> с параметром <code>\"emptyColored\"</code>.</p>\n
<p>Данный параметр принимает след. значения:</p>\n
<ul>\n
<li><code>true</code> - по умолчанию красить элемент при отсутствии динамики (желтый цвет);</li>\n
<li><code>false</code> - отключить покраску элемента при отсутствии динамики (серый цвет).</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderKpiTrend({
	general: {
		trend: 0
	},
	trend: {
		emptyColored: false
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "trend-empty-colored-true", "type" => "trend",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-trend-empty-colored-true",
							"trend" => 0
						)
					)
				))
			),
			array("code" => "trend-empty-colored-false", "type" => "trend",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-trend-empty-colored-false",
							"trend" => 0
						),
						"trend" => array(
							"emptyColored" => false
						)
					)
				))
			)
		)
	),
	"trends-kpi-use-background" => array(
		"content" => array(
			"text" => "\n
<p>Для управления фоном элемента динамики в параметрах должна быть определена группа <code>\"trend\"</code> с параметром <code>\"useBackground\"</code>.</p>\n
<p>Данный параметр принимает след. значения:</p>\n
<ul>\n
<li><code>true</code> - по умолчанию выводить фон для динамики;</li>\n
<li><code>false</code> - отключить вывод фона для динамики.</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderKpiTrend({
	general: {
		trend: 0
	},
	trend: {
		useBackground: false
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "trend-use-background-up", "type" => "trend",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => 143
							),
							"trend" => array(
								"tooltip" => array(
									"use" => true,
									"text" => "Динамика с фоном (по умолчанию)"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => 143
							),
							"trend" => array(
								"useBackground" => false,
								"tooltip" => array(
									"use" => true,
									"text" => "Динамика без фона"
								)
							)
						)
					))
				)
			),
			array("code" => "trend-use-background-down", "type" => "trend",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => -186
							),
							"trend" => array(
								"tooltip" => array(
									"use" => true,
									"text" => "Динамика с фоном (по умолчанию)"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => -186
							),
							"trend" => array(
								"useBackground" => false,
								"tooltip" => array(
									"use" => true,
									"text" => "Динамика без фона"
								)
							)
						)
					))
				)
			),
			array("code" => "trend-use-background-none-1", "type" => "trend",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => 0
							),
							"trend" => array(
								"tooltip" => array(
									"use" => true,
									"text" => "Динамика с фоном (по умолчанию)"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => 0
							),
							"trend" => array(
								"useBackground" => false,
								"tooltip" => array(
									"use" => true,
									"text" => "Динамика без фона"
								)
							)
						)
					))
				)
			),
			array("code" => "trend-use-background-none-2", "type" => "trend",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => 0
							),
							"trend" => array(
								"emptyColored" => false,
								"tooltip" => array(
									"use" => true,
									"text" => "Динамика с фоном (по умолчанию)"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => 0
							),
							"trend" => array(
								"emptyColored" => false,
								"useBackground" => false,
								"tooltip" => array(
									"use" => true,
									"text" => "Динамика без фона"
								)
							)
						)
					))
				)
			)
		)
	),
	"trends-kpi-format-options" => array(
		"content" => array(
			"text" => "\n
<p>Изменение форматирования динамики проводится аналогично прописыванию опций при использовании функции <code>document.lib.useFormat</code>.</p>
<p>Для изменения форматирования динамики в параметрах должна быть определена группа <code>\"trend\"</code> с параметром <code>\"formatOptions\"</code>.</p>\n
<p>Данный параметр принимает объект в качестве значения.</p>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderKpiTrend({
	general: {
		trend: 0.918273645
	},
	trend: {
		formatOptions: {
			maximumFractionDigits: 3
		}
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "trend-format-options-1", "type" => "trend",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => 918.273645
							),
							"trend" => array(
								"formatOptions" => array(
									"maximumFractionDigits" => 3
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => 918.273645
							),
							"trend" => array(
								"useBackground" => false,
								"formatOptions" => array(
									"maximumFractionDigits" => 3
								)
							)
						)
					))
				)
			)
		)
	),
	"trends-kpi-unit" => array(
		"content" => array(
			"text" => "\n
<p>Для добавления в динамику единицы измерения в параметрах должна быть определена группа <code>\"trend\"</code> с параметром <code>\"unit\"</code>.</p>\n
<p>Данный параметр принимает строковые значения.</p>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderKpiTrend({
	general: {
		trend: 0
	},
	trend: {
		unit: " %"
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "trend-unit-1", "type" => "trend",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => 143
							),
							"trend" => array(
								"unit" => " млн."
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => 143
							),
							"trend" => array(
								"useBackground" => false,
								"unit" => " млн."
							)
						)
					))
				)
			),
			array("code" => "trend-unit-2", "type" => "trend",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"renderTo" => "widget-trend-unit-2",
								"trend" => -186
							),
							"trend" => array(
								"unit" => " тыс."
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"renderTo" => "widget-trend-unit-2",
								"trend" => -186
							),
							"trend" => array(
								"useBackground" => false,
								"unit" => " тыс."
							)
						)
					))
				)
			),
			array("code" => "trend-unit-3", "type" => "trend",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"renderTo" => "widget-trend-unit-3",
								"trend" => 0
							),
							"trend" => array(
								"unit" => " %"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"renderTo" => "widget-trend-unit-3",
								"trend" => 0
							),
							"trend" => array(
								"useBackground" => false,
								"unit" => " %"
							)
						)
					))
				)
			),
			array("code" => "trend-unit-4", "type" => "trend",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"renderTo" => "widget-trend-unit-4",
								"trend" => 0
							),
							"trend" => array(
								"emptyColored" => false,
								"unit" => " шт."
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"renderTo" => "widget-trend-unit-4",
								"trend" => 0
							),
							"trend" => array(
								"useBackground" => false,
								"emptyColored" => false,
								"unit" => " шт."
							)
						)
					))
				)
			)
		)
	),
	"trends-kpi-invert-color" => array(
		"content" => array(
			"text" => "\n
<p>При инверсии направления динамики отрицательные значения начинают считаться положительной динамикой и наоборот.</p>\n
<p>Для применения инверсии направления динамики в параметрах должна быть определена группа <code>\"trend\"</code> с подгруппой <code>\"invert\"</code> и параметром <code>\"color\"</code>.</p>\n
<p>Данный параметр принимает след. значения:</p>\n
<ul>\n
<li><code>false</code> - по умолчанию отключена инверсия направления динамики;</li>\n
<li><code>true</code> - включить инверсию направления динамики.</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderKpiTrend({
	general: {
		trend: 143
	},
	trend: {
		invert: {
			color: true
		}
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "trend-invert-color-1", "type" => "trend",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => 143
							),
							"trend" => array(
								"tooltip" => array(
									"use" => true,
									"text" => "Отключена инверсия направления динамики (по умолчанию)"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => 143
							),
							"trend" => array(
								"invert" => array(
									"color" => true
								),
								"tooltip" => array(
									"use" => true,
									"text" => "Включена инверсия направления динамики"
								)
							)
						)
					))
				)
			),
			array("code" => "trend-invert-color-2", "type" => "trend",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => -186
							),
							"trend" => array(
								"tooltip" => array(
									"use" => true,
									"text" => "Отключена инверсия направления динамики (по умолчанию)"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => -186
							),
							"trend" => array(
								"invert" => array(
									"color" => true
								),
								"tooltip" => array(
									"use" => true,
									"text" => "Включена инверсия направления динамики"
								)
							)
						)
					))
				)
			),
			array("code" => "trend-invert-color-3", "type" => "trend",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => 143
							),
							"trend" => array(
								"useBackground" => false,
								"tooltip" => array(
									"use" => true,
									"text" => "Отключена инверсия направления динамики (по умолчанию)"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => 143
							),
							"trend" => array(
								"useBackground" => false,
								"invert" => array(
									"color" => true
								),
								"tooltip" => array(
									"use" => true,
									"text" => "Включена инверсия направления динамики"
								)
							)
						)
					))
				)
			),
			array("code" => "trend-invert-color-4", "type" => "trend",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => -186
							),
							"trend" => array(
								"useBackground" => false,
								"tooltip" => array(
									"use" => true,
									"text" => "Отключена инверсия направления динамики (по умолчанию)"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => -186
							),
							"trend" => array(
								"useBackground" => false,
								"invert" => array(
									"color" => true
								),
								"tooltip" => array(
									"use" => true,
									"text" => "Включена инверсия направления динамики"
								)
							)
						)
					))
				)
			)
		)
	),
	"trends-kpi-invert-icon" => array(
		"content" => array(
			"text" => "\n
<p>Для применения инверсии направления иконки динамики в параметрах должна быть определена группа <code>\"trend\"</code> с подгруппой <code>\"invert\"</code> и параметром <code>\"icon\"</code>.</p>\n
<p>Данный параметр принимает след. значения:</p>\n
<ul>\n
<li><code>false</code> - по умолчанию отключена инверсия направления иконки динамики;</li>\n
<li><code>true</code> - включить инверсию направления иконки динамики.</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderKpiTrend({
	general: {
		trend: 143
	},
	trend: {
		invert: {
			icon: true
		}
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "trend-invert-icon-1", "type" => "trend",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => 143
							),
							"trend" => array(
								"tooltip" => array(
									"use" => true,
									"text" => "Отключена инверсия направления иконки динамики (по умолчанию)"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => 143
							),
							"trend" => array(
								"invert" => array(
									"icon" => true
								),
								"tooltip" => array(
									"use" => true,
									"text" => "Включена инверсия направления иконки динамики"
								)
							)
						)
					))
				)
			),
			array("code" => "trend-invert-icon-2", "type" => "trend",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => -186
							),
							"trend" => array(
								"tooltip" => array(
									"use" => true,
									"text" => "Отключена инверсия направления иконки динамики (по умолчанию)"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => -186
							),
							"trend" => array(
								"invert" => array(
									"icon" => true
								),
								"tooltip" => array(
									"use" => true,
									"text" => "Включена инверсия направления иконки динамики"
								)
							)
						)
					))
				)
			),
			array("code" => "trend-invert-icon-3", "type" => "trend",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => 143
							),
							"trend" => array(
								"useBackground" => false,
								"tooltip" => array(
									"use" => true,
									"text" => "Отключена инверсия направления иконки динамики (по умолчанию)"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => 143
							),
							"trend" => array(
								"useBackground" => false,
								"invert" => array(
									"icon" => true
								),
								"tooltip" => array(
									"use" => true,
									"text" => "Включена инверсия направления иконки динамики"
								)
							)
						)
					))
				)
			),
			array("code" => "trend-invert-icon-4", "type" => "trend",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => -186
							),
							"trend" => array(
								"useBackground" => false,
								"tooltip" => array(
									"use" => true,
									"text" => "Отключена инверсия направления иконки динамики (по умолчанию)"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"trend" => -186
							),
							"trend" => array(
								"useBackground" => false,
								"invert" => array(
									"icon" => true
								),
								"tooltip" => array(
									"use" => true,
									"text" => "Включена инверсия направления иконки динамики"
								)
							)
						)
					))
				)
			)
		)
	),
	"trends-kpi-tooltip" => array(
		"content" => array(
			"text" => "\n
<p>Для вывода всплывающей подсказки динамики в параметрах должна быть определена группа <code>\"trend\"</code> с подгруппой <code>\"tooltip\"</code> и параметрами: <code>\"use\"</code> и <code>\"text\"</code>.</p>\n
<p>Параметр <code>\"use\"</code> принимает след. значения:</p>\n
<ul>\n
<li><code>false</code> - по умолчанию отключен вывод всплывающей подсказки динамики;</li>\n
<li><code>true</code> - включить вывод всплывающей подсказки динамики.</li>\n
</ul>\n
<p>Параметр <code>\"text\"</code> принимает строковые значения.</p>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderKpiTrend({
	general: {
		trend: 143
	},
	trend: {
		tooltip: {
			use: true,
			text: "Пример всплывающей подсказки"
		}
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "trend-tooltip", "type" => "trend",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-trend-tooltip",
							"trend" => 143
						),
						"trend" => array(
							"tooltip" => array(
								"use" => true,
								"text" => "Пример всплывающей подсказки"
							)
						)
					)
				))
			)
		)
	),
	"trends-kpi-onclick" => array(
		"content" => array(
			"text" => "\n
<p>Для назначения события нажатия на динамику в параметрах должна быть определена группа <code>\"trend\"</code> с подгруппой <code>\"onclick\"</code> и параметрами: <code>\"funcName\"</code> и <code>\"funcArgs\"</code>.</p>\n
<p>Параметр <code>\"funcName\"</code> принимает строковые значения (название функции).</p>\n
<p>Параметр <code>\"funcArgs\"</code> принимает массив параметров функции.</p>\n
<script type=\"text/javascript\">\n
\tfunction trendClickExample(trend) {\n
\t\talert('Динамика: ' + trend.toString());\n
\t}\n
</script>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => '// Пример объявления функции нажатия на динамику
function trendClickExample(trend) {
	alert("Динамика: " + trend.toString());
}

document.lib.renderKpiTrend({
	general: {
		trend: 143
	},
	trend: {
		onclick: {
			funcName: "trendClickExample",
			funcArgs: [143]
		}
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "trend-onclick-up", "type" => "trend",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-trend-onclick-up",
							"trend" => 143
						),
						"trend" => array(
							"onclick" => array(
								"funcName" => "trendClickExample",
								"funcArgs" => array(143)
							)
						)
					)
				))
			),
			array("code" => "trend-onclick-down", "type" => "trend",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-trend-onclick-down",
							"trend" => -186
						),
						"trend" => array(
							"onclick" => array(
								"funcName" => "trendClickExample",
								"funcArgs" => array(-186)
							)
						)
					)
				))
			),
			array("code" => "trend-onclick-none", "type" => "trend",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-trend-onclick-none",
							"trend" => 0
						),
						"trend" => array(
							"onclick" => array(
								"funcName" => "trendClickExample",
								"funcArgs" => array(0)
							)
						)
					)
				))
			)
		)
	)
);

<?
/*
 * В данный файл пишутся переменные списков данных для созданных в модуле template файлов
 */

if (!isset($widgetsProgressData)) $widgetsProgressData = array(
	array("code" => "widgets-progress-default", "name" => "Общее: Стандартный вид"),
	array("code" => "widgets-progress-general-text-label", "name" => "Общее: Подпись прогресс бара"),
	array("code" => "widgets-progress-general-render", "name" => "Общее: Место вставки прогресс бара"),
	array("code" => "widgets-progress-general-striped", "name" => "Общее: Полосатый прогресс бар"),
	array("code" => "widgets-progress-general-value-max", "name" => "Общее: Изменение диапазона значений"),
	array("code" => "widgets-progress-general-fraction-digits", "name" => "Общее: Количество символов в дробной части значения прогресса"),
	array("code" => "widgets-progress-colors-palette", "name" => "Цвет: Определенная цветовая палитра"),
	array("code" => "widgets-progress-colors-gradient", "name" => "Цвет: Определенный градиент"),
	array("code" => "widgets-progress-colors-palette-changed", "name" => "Цвет: Задание своего цвета"),
	array("code" => "widgets-progress-colors-gradient-changed", "name" => "Цвет: Задание своего градиента"),
	array("code" => "widgets-progress-colors-function", "name" => "Цвет: Функция определения цвета"),
	array("code" => "widgets-progress-bar-text-hide", "name" => "Бар: Скрытие текста в прогресс баре"),
	array("code" => "widgets-progress-bar-text-function", "name" => "Бар: Функция задания текста бара")
);

if (!isset($widgetsProgressSections)) $widgetsProgressSections = array(
	"widgets-progress-default" => array(
		"content" => array(
			"text" => "\n
<p>Для вывода стандартного вида прогресс бара нужно в js коде использовать функцию <code>document.lib.renderProgress();</code></p>\n
<p>Для вывода прогресс бара определен минимальный набор обязательных парамертов относящийся к группе параметров <code>\"general\"</code>:</p>\n
<ul>\n
<li><code>\"value\"</code> - значение прогресс бара.</li>\n
</ul>\n
<p><b>Важно!</b> Значение прогресс бара задается в диапазоне от 0 до 100, если переданное значение превышает 100, то в прогресс баре будет выводиться \"100 %\".</p>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderProgress({
	general: {
		value: (100 / 3)
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "progress-default", "name" => "Заголовок виджета",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 0
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => (100 / 3)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 3) * 2)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 100
							)
						)
					))
				)
			)
		)
	),
	"widgets-progress-general-text-label" => array(
		"content" => array(
			"text" => "\n
<p>Для вывода подписи прогресс бара в параметрах должна быть определена группа <code>\"general\"</code> с параметром <code>\"textLabel\"</code>.</p>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderProgress({
	general: {
		value: 50,
		textLabel: "Подпись прогресс бара"
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "progress-general-text-label-1", "name" => "Без заголовка",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-progress-general-text-label-1",
							"value" => 50
						)
					)
				))
			),
			array("code" => "progress-general-text-label-2", "name" => "С заголовком",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-progress-general-text-label-2",
							"value" => 50,
							"textLabel" => "Подпись прогресс бара"
						)
					)
				))
			)
		)
	),
	"widgets-progress-general-render" => array(
		"content" => array(
			"text" => "\n
<p>Для вывода прогресс бара в нужном блоке в параметрах должна быть определена группа <code>\"general\"</code> с параметром <code>\"renderTo\"</code>.</p>\n
<p>Парамерт <code>\"renderTo\"</code> принимает строку в которую передается id элемента в который нужно вывести прогресс бар.</p>\n
<p>Для настройки типа вставки прогресс бара в заданный в <code>\"renderTo\"</code> блок нужно задать параметр <code>\"renderType\"</code>, параметр принимает след. значения:</p>
<ul>\n
<li><code>\"append\"</code> - по умолчанию вставка прогресс бара идет в конец контента выбранного блока;</li>\n
<li><code>\"prepend\"</code> - вставка прогресс бара идет в начало контента выбранного блока;</li>\n
<li><code>\"html\"</code> - вставка прогресс бара заменяет контент выбранного блока.</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderProgress({
	general: {
		renderTo: "widget-progress-general-render-type-prepend",
		renderType: "prepend",
		value: 25
	}
});

document.lib.renderProgress({
	general: {
		renderTo: "widget-progress-general-render-type-prepend",
		renderType: "prepend",
		value: 50
	}
});

document.lib.renderProgress({
	general: {
		renderTo: "widget-progress-general-render-type-prepend",
		renderType: "prepend",
		value: 75,
		textLabel: "Вставка в начало блока"
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "progress-general-render-type-append", "name" => "renderType = \"append\"",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 25,
								"textLabel" => "Вставка в конец блока"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 50
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75
							)
						)
					))
				)
			),
			array("code" => "progress-general-render-type-prepend", "name" => "renderType = \"prepend\"",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"renderType" => "prepend",
								"value" => 25
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"renderType" => "prepend",
								"value" => 50
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"renderType" => "prepend",
								"value" => 75,
								"textLabel" => "Вставка в начало блока"
							)
						)
					))
				)
			),
			array("code" => "progress-general-render-type-html", "name" => "renderType = \"html\"",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"renderType" => "html",
								"value" => 25,
								"textLabel" => "Замена контента блока"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"renderType" => "html",
								"value" => 50
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"renderType" => "html",
								"value" => 75
							)
						)
					))
				)
			)
		)
	),
	"widgets-progress-general-striped" => array(
		"content" => array(
			"text" => "\n
<p>Для раскраски прогресс бара полосками в параметрах должна быть определена группа <code>\"general\"</code> с параметром <code>\"striped\"</code>.</p>\n
<p>Данный параметр принимает след. значения:</p>\n
<ul>\n
<li><code>\"false\"</code> - по умолчанию отключена покраска прогресс бара полосками;</li>\n
<li><code>\"true\"</code> - включить покраску прогресс бара полосками.</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderProgress({
	general: {
		value: (100 / 3),
		striped: true
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "progress-general-striped-1", "name" => "Стандартный вид",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 0
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => (100 / 3)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 3) * 2)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 100
							)
						)
					))
				)
			),
			array("code" => "progress-general-striped-2", "name" => "Полосатый вид",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 0,
								"striped" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => (100 / 3),
								"striped" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 3) * 2),
								"striped" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 100,
								"striped" => true
							)
						)
					))
				)
			)
		)
	),
	"widgets-progress-general-value-max" => array(
		"content" => array(
			"text" => "\n
<p>Для изменения стандартного диапазона значений прогресс бара в параметрах должна быть определена группа <code>\"general\"</code> с параметром <code>\"valueMax\"</code>.</p>\n
<p>Данный параметр принимает числовые значения больше 0.</p>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderProgress({
	general: {
		value: 50,
		valueMax: 150
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "progress-general-value-max", "name" => "value = 50",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 50,
								"valueMax" => 50,
								"textLabel" => "valueMax = (value * 1)"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 50,
								"valueMax" => 100,
								"textLabel" => "valueMax = (value * 2)"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 50,
								"valueMax" => 150,
								"textLabel" => "valueMax = (value * 3)"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 50,
								"valueMax" => 200,
								"textLabel" => "valueMax = (value * 4)"
							)
						)
					))
				)
			)
		)
	),
	"widgets-progress-general-fraction-digits" => array(
		"content" => array(
			"text" => "\n
<p>Для изменения количества символов в дробной части значения прогресса в параметрах должна быть определена группа <code>\"general\"</code> с параметром <code>\"fractionDigits\"</code>.</p>\n
<p>Данный параметр принимает числовые значения начиная с 0 включительно.</p>\n
<p><b>Важно!</b> По умолчанию значение параметра <code>\"fractionDigits\"</code> равно <code>2</code>.</p>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderProgress({
	general: {
		value: 75.49382,
		fractionDigits: 4
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "progress-general-fraction-digits-1", "name" => "fractionDigits = 0",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75.49382,
								"fractionDigits" => 0,
								"textLabel" => "value = 75.49382"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75.59382,
								"fractionDigits" => 0,
								"textLabel" => "value = 75.59382"
							)
						)
					))
				)
			),
			array("code" => "progress-general-fraction-digits-2", "name" => "fractionDigits = 1",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75.49382,
								"fractionDigits" => 1,
								"textLabel" => "value = 75.49382"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75.59382,
								"fractionDigits" => 1,
								"textLabel" => "value = 75.59382"
							)
						)
					))
				)
			),
			array("code" => "progress-general-fraction-digits-3", "name" => "fractionDigits = 3",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75.49382,
								"fractionDigits" => 3,
								"textLabel" => "value = 75.49382"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75.59382,
								"fractionDigits" => 3,
								"textLabel" => "value = 75.59382"
							)
						)
					))
				)
			),
			array("code" => "progress-general-fraction-digits-4", "name" => "fractionDigits = 4",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75.49382,
								"fractionDigits" => 4,
								"textLabel" => "value = 75.49382"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75.59382,
								"fractionDigits" => 4,
								"textLabel" => "value = 75.59382"
							)
						)
					))
				)
			)
		)
	),
	"widgets-progress-colors-palette" => array(
		"content" => array(
			"text" => "\n
<p>Для применения цвета из определенной цветовой палитры в параметрах должна быть определена группа <code>\"colors\"</code> с подгруппой <code>\"progress\"</code> и параметром <code>\"bg\"</code>.</p>\n
<p>Данный параметр принимает след. значения:</p>\n
<ul>\n
<li><code>\"success\"</code> - прогресс бар зелёного цвета;</li>\n
<li><code>\"info\"</code> - прогресс бар голубого цвета;</li>\n
<li><code>\"warning\"</code> - прогресс бар жёлтого цвета;</li>\n
<li><code>\"danger\"</code> - прогресс бар красного цвета.</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderProgress({
	general: {
		value: 25
	},
	colors: {
		progress: {
			bg: "success"
		}
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "progress-colors-palette-success", "name" => "Заголовок виджета",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 25,
								"textLabel" => "\"success\""
							),
							"colors" => array(
								"progress" => array(
									"bg" => "success"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 50
							),
							"colors" => array(
								"progress" => array(
									"bg" => "success"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75
							),
							"colors" => array(
								"progress" => array(
									"bg" => "success"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 25,
								"textLabel" => "\"success\" (полосатый)",
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"bg" => "success"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 50,
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"bg" => "success"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75,
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"bg" => "success"
								)
							)
						)
					))
				)
			),
			array("code" => "progress-colors-palette-info", "name" => "Заголовок виджета",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 25,
								"textLabel" => "\"info\""
							),
							"colors" => array(
								"progress" => array(
									"bg" => "info"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 50
							),
							"colors" => array(
								"progress" => array(
									"bg" => "info"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75
							),
							"colors" => array(
								"progress" => array(
									"bg" => "info"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 25,
								"textLabel" => "\"info\" (полосатый)",
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"bg" => "info"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 50,
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"bg" => "info"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75,
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"bg" => "info"
								)
							)
						)
					))
				)
			),
			array("code" => "progress-colors-palette-warning", "name" => "Заголовок виджета",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 25,
								"textLabel" => "\"warning\""
							),
							"colors" => array(
								"progress" => array(
									"bg" => "warning"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 50
							),
							"colors" => array(
								"progress" => array(
									"bg" => "warning"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75
							),
							"colors" => array(
								"progress" => array(
									"bg" => "warning"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 25,
								"textLabel" => "\"warning\" (полосатый)",
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"bg" => "warning"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 50,
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"bg" => "warning"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75,
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"bg" => "warning"
								)
							)
						)
					))
				)
			),
			array("code" => "progress-colors-palette-danger", "name" => "Заголовок виджета",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 25,
								"textLabel" => "\"danger\""
							),
							"colors" => array(
								"progress" => array(
									"bg" => "danger"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 50
							),
							"colors" => array(
								"progress" => array(
									"bg" => "danger"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75
							),
							"colors" => array(
								"progress" => array(
									"bg" => "danger"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 25,
								"textLabel" => "\"danger\" (полосатый)",
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"bg" => "danger"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 50,
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"bg" => "danger"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75,
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"bg" => "danger"
								)
							)
						)
					))
				)
			)
		)
	),
	"widgets-progress-colors-gradient" => array(
		"content" => array(
			"text" => "\n
<p>Для применения цвета из определенного градиента в параметрах должна быть определена группа <code>\"colors\"</code> с подгруппой <code>\"progress\"</code> и параметром <code>\"type\"</code>.</p>\n
<p>Данный параметр принимает след. значения:</p>\n
<ul>\n
<li><code>\"palette\"</code> - цветовая палитра (значение по умолчанию);</li>\n
<li><code>\"gradient\"</code> - градиент.</li>\n
</ul>\n
<p><b>Важно!</b> При выбранном типе бара в градиент цвет меняется от значения бара.</p>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderProgress({
	general: {
		value: 25
	},
	colors: {
		progress: {
			type: "gradient"
		}
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "progress-colors-gradient-base", "name" => "Заголовок виджета",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 0,
								"textLabel" => "\"gradient\""
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 1)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 2)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 3)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 4)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 5)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 6)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 100
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient"
								)
							)
						)
					))
				)
			),
			array("code" => "progress-colors-gradient-striped", "name" => "Заголовок виджета",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 0,
								"textLabel" => "\"gradient\" (полосатый)",
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 1),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 2),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 3),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 4),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 5),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 6),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 100,
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient"
								)
							)
						)
					))
				)
			)
		)
	),
	"widgets-progress-colors-palette-changed" => array(
		"content" => array(
			"text" => "\n
<p>Для использования своего цвета в прогресс баре в параметрах должна быть определена группа <code>\"colors\"</code> с подгруппой <code>\"progress\"</code> и параметрами: <code>\"changed\"</code> и <code>\"bg\"</code>.</p>\n
<p>Параметр <code>\"changed\"</code> принимает след. значения:</p>\n
<ul>\n
<li><code>\"false\"</code> - по умолчанию отключено задание своего цвета прогресс бара;</li>\n
<li><code>\"true\"</code> - включить задание своего цвета прогресс бара.</li>\n
</ul>\n
<p>Параметр <code>\"bg\"</code> принимает значение цвета в цветовой палитре HEX.</p>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderProgress({
	general: {
		value: 75
	},
	colors: {
		progress: {
			changed: true,
			bg: "#FF00FF"
		}
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "progress-colors-palette-changed-1", "name" => "RGB",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75,
								"textLabel" => "Red (красный: \"#FF0000\")"
							),
							"colors" => array(
								"progress" => array(
									"changed" => true,
									"bg" => "#FF0000"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75,
								"textLabel" => "Green (зелёный: \"#00FF00\")"
							),
							"colors" => array(
								"progress" => array(
									"changed" => true,
									"bg" => "#00FF00"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75,
								"textLabel" => "Blue (синий: \"#0000FF\")"
							),
							"colors" => array(
								"progress" => array(
									"changed" => true,
									"bg" => "#0000FF"
								)
							)
						)
					))
				)
			),
			array("code" => "progress-colors-palette-changed-2", "name" => "RGB (полосатый)",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75,
								"striped" => true,
								"textLabel" => "Red (красный: \"#FF0000\")"
							),
							"colors" => array(
								"progress" => array(
									"changed" => true,
									"bg" => "#FF0000"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75,
								"striped" => true,
								"textLabel" => "Green (зелёный: \"#00FF00\")"
							),
							"colors" => array(
								"progress" => array(
									"changed" => true,
									"bg" => "#00FF00"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75,
								"striped" => true,
								"textLabel" => "Blue (синий: \"#0000FF\")"
							),
							"colors" => array(
								"progress" => array(
									"changed" => true,
									"bg" => "#0000FF"
								)
							)
						)
					))
				)
			),
			array("code" => "progress-colors-palette-changed-3", "name" => "CMYK",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75,
								"textLabel" => "Cyan (голубой: \"#00FFFF\")"
							),
							"colors" => array(
								"progress" => array(
									"changed" => true,
									"bg" => "#00FFFF"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75,
								"textLabel" => "Magenta (пурпурный: \"#FF00FF\")"
							),
							"colors" => array(
								"progress" => array(
									"changed" => true,
									"bg" => "#FF00FF"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75,
								"textLabel" => "Yellow (жёлтый: \"#FFFF00\")"
							),
							"colors" => array(
								"progress" => array(
									"changed" => true,
									"bg" => "#FFFF00"
								)
							)
						)
					))
				)
			),
			array("code" => "progress-colors-palette-changed-4", "name" => "CMYK (полосатый)",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75,
								"striped" => true,
								"textLabel" => "Cyan (голубой: \"#00FFFF\")"
							),
							"colors" => array(
								"progress" => array(
									"changed" => true,
									"bg" => "#00FFFF"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75,
								"striped" => true,
								"textLabel" => "Magenta (пурпурный: \"#FF00FF\")"
							),
							"colors" => array(
								"progress" => array(
									"changed" => true,
									"bg" => "#FF00FF"
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 75,
								"striped" => true,
								"textLabel" => "Yellow (жёлтый: \"#FFFF00\")"
							),
							"colors" => array(
								"progress" => array(
									"changed" => true,
									"bg" => "#FFFF00"
								)
							)
						)
					))
				)
			)
		)
	),
	"widgets-progress-colors-gradient-changed" => array(
		"content" => array(
			"text" => "\n
<p>Для использования своего градиента в прогресс баре в параметрах должна быть определена группа <code>\"colors\"</code> с подгруппой <code>\"progress\"</code> и параметрами: <code>\"type\"</code>, <code>\"changed\"</code> и <code>\"bg\"</code>.</p>\n
<p>Параметр <code>\"type\"</code> должен быть задан в градиент: значение <code>\"gradient\"</code>.</p>\n
<p>Параметр <code>\"changed\"</code> принимает след. значения:</p>\n
<ul>\n
<li><code>\"false\"</code> - по умолчанию отключено задание своего цвета прогресс бара;</li>\n
<li><code>\"true\"</code> - включить задание своего цвета прогресс бара.</li>\n
</ul>\n
<p>Параметр <code>\"bg\"</code> принимает объект с цветами градиента от минимального к максимальному значению прогресса в цветовой палитре HEX.</p>\n
<p>\n
<b>Важно!</b>\n
<ol>\n
<li>В параметре должно быть минимум 2 пары ключ-значение;</li>\n
<li>Ключи должны быть уникальны;</li>\n
<li>Cколько пар ключ-значение будет задано, столько цветов будет применено в градиенте на прогресс баре.</li>\n
</ul>\n
</p>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderProgress({
	general: {
		value: 57.14
	},
	colors: {
		progress: {
			type: "gradient",
			changed: true,
			bg: {
				colorMin: "#FF0000",
				colorAvg: "#FF00FF",
				colorMax: "#FFFF00"
			}
		}
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "progress-colors-gradient-changed-1", "name" => "RMY",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 0,
								"textLabel" => "Красный > пурпурный > жёлтый"
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FF0000",
										"colorAvg" => "#FF00FF",
										"colorMax" => "#FFFF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 1)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FF0000",
										"colorAvg" => "#FF00FF",
										"colorMax" => "#FFFF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 2)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FF0000",
										"colorAvg" => "#FF00FF",
										"colorMax" => "#FFFF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 3)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FF0000",
										"colorAvg" => "#FF00FF",
										"colorMax" => "#FFFF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 4)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FF0000",
										"colorAvg" => "#FF00FF",
										"colorMax" => "#FFFF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 5)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FF0000",
										"colorAvg" => "#FF00FF",
										"colorMax" => "#FFFF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 6)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FF0000",
										"colorAvg" => "#FF00FF",
										"colorMax" => "#FFFF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 100
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FF0000",
										"colorAvg" => "#FF00FF",
										"colorMax" => "#FFFF00"
									)
								)
							)
						)
					))
				)
			),
			array("code" => "progress-colors-gradient-changed-2", "name" => "YRG",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 0,
								"textLabel" => "Жёлтый > красный > зелёный"
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FFFF00",
										"colorAvg" => "#FF0000",
										"colorMax" => "#00FF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 1)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FFFF00",
										"colorAvg" => "#FF0000",
										"colorMax" => "#00FF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 2)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FFFF00",
										"colorAvg" => "#FF0000",
										"colorMax" => "#00FF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 3)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FFFF00",
										"colorAvg" => "#FF0000",
										"colorMax" => "#00FF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 4)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FFFF00",
										"colorAvg" => "#FF0000",
										"colorMax" => "#00FF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 5)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FFFF00",
										"colorAvg" => "#FF0000",
										"colorMax" => "#00FF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 6)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FFFF00",
										"colorAvg" => "#FF0000",
										"colorMax" => "#00FF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 100
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FFFF00",
										"colorAvg" => "#FF0000",
										"colorMax" => "#00FF00"
									)
								)
							)
						)
					))
				)
			),
			array("code" => "progress-colors-gradient-changed-3", "name" => "GYC",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 0,
								"textLabel" => "Зелёный > жёлтый > голубой"
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FF00",
										"colorAvg" => "#FFFF00",
										"colorMax" => "#00FFFF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 1)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FF00",
										"colorAvg" => "#FFFF00",
										"colorMax" => "#00FFFF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 2)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FF00",
										"colorAvg" => "#FFFF00",
										"colorMax" => "#00FFFF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 3)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FF00",
										"colorAvg" => "#FFFF00",
										"colorMax" => "#00FFFF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 4)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FF00",
										"colorAvg" => "#FFFF00",
										"colorMax" => "#00FFFF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 5)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FF00",
										"colorAvg" => "#FFFF00",
										"colorMax" => "#00FFFF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 6)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FF00",
										"colorAvg" => "#FFFF00",
										"colorMax" => "#00FFFF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 100
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FF00",
										"colorAvg" => "#FFFF00",
										"colorMax" => "#00FFFF"
									)
								)
							)
						)
					))
				)
			),
			array("code" => "progress-colors-gradient-changed-4", "name" => "CGB",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 0,
								"textLabel" => "Голубой > зелёный > синий"
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FFFF",
										"colorAvg" => "#00FF00",
										"colorMax" => "#0000FF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 1)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FFFF",
										"colorAvg" => "#00FF00",
										"colorMax" => "#0000FF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 2)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FFFF",
										"colorAvg" => "#00FF00",
										"colorMax" => "#0000FF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 3)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FFFF",
										"colorAvg" => "#00FF00",
										"colorMax" => "#0000FF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 4)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FFFF",
										"colorAvg" => "#00FF00",
										"colorMax" => "#0000FF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 5)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FFFF",
										"colorAvg" => "#00FF00",
										"colorMax" => "#0000FF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 6)
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FFFF",
										"colorAvg" => "#00FF00",
										"colorMax" => "#0000FF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 100
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FFFF",
										"colorAvg" => "#00FF00",
										"colorMax" => "#0000FF"
									)
								)
							)
						)
					))
				)
			),
			array("code" => "progress-colors-gradient-changed-5", "name" => "RMY (полосатый)",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 0,
								"striped" => true,
								"textLabel" => "Красный > пурпурный > жёлтый"
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FF0000",
										"colorAvg" => "#FF00FF",
										"colorMax" => "#FFFF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 1),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FF0000",
										"colorAvg" => "#FF00FF",
										"colorMax" => "#FFFF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 2),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FF0000",
										"colorAvg" => "#FF00FF",
										"colorMax" => "#FFFF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 3),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FF0000",
										"colorAvg" => "#FF00FF",
										"colorMax" => "#FFFF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 4),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FF0000",
										"colorAvg" => "#FF00FF",
										"colorMax" => "#FFFF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 5),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FF0000",
										"colorAvg" => "#FF00FF",
										"colorMax" => "#FFFF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 6),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FF0000",
										"colorAvg" => "#FF00FF",
										"colorMax" => "#FFFF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 100,
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FF0000",
										"colorAvg" => "#FF00FF",
										"colorMax" => "#FFFF00"
									)
								)
							)
						)
					))
				)
			),
			array("code" => "progress-colors-gradient-changed-6", "name" => "YRG (полосатый)",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 0,
								"striped" => true,
								"textLabel" => "Жёлтый > красный > зелёный"
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FFFF00",
										"colorAvg" => "#FF0000",
										"colorMax" => "#00FF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 1),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FFFF00",
										"colorAvg" => "#FF0000",
										"colorMax" => "#00FF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 2),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FFFF00",
										"colorAvg" => "#FF0000",
										"colorMax" => "#00FF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 3),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FFFF00",
										"colorAvg" => "#FF0000",
										"colorMax" => "#00FF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 4),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FFFF00",
										"colorAvg" => "#FF0000",
										"colorMax" => "#00FF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 5),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FFFF00",
										"colorAvg" => "#FF0000",
										"colorMax" => "#00FF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 6),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FFFF00",
										"colorAvg" => "#FF0000",
										"colorMax" => "#00FF00"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 100,
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#FFFF00",
										"colorAvg" => "#FF0000",
										"colorMax" => "#00FF00"
									)
								)
							)
						)
					))
				)
			),
			array("code" => "progress-colors-gradient-changed-7", "name" => "GYC (полосатый)",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 0,
								"striped" => true,
								"textLabel" => "Зелёный > жёлтый > голубой"
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FF00",
										"colorAvg" => "#FFFF00",
										"colorMax" => "#00FFFF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 1),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FF00",
										"colorAvg" => "#FFFF00",
										"colorMax" => "#00FFFF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 2),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FF00",
										"colorAvg" => "#FFFF00",
										"colorMax" => "#00FFFF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 3),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FF00",
										"colorAvg" => "#FFFF00",
										"colorMax" => "#00FFFF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 4),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FF00",
										"colorAvg" => "#FFFF00",
										"colorMax" => "#00FFFF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 5),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FF00",
										"colorAvg" => "#FFFF00",
										"colorMax" => "#00FFFF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 6),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FF00",
										"colorAvg" => "#FFFF00",
										"colorMax" => "#00FFFF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 100,
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FF00",
										"colorAvg" => "#FFFF00",
										"colorMax" => "#00FFFF"
									)
								)
							)
						)
					))
				)
			),
			array("code" => "progress-colors-gradient-changed-8", "name" => "CGB (полосатый)",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 0,
								"striped" => true,
								"textLabel" => "Голубой > зелёный > синий"
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FFFF",
										"colorAvg" => "#00FF00",
										"colorMax" => "#0000FF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 1),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FFFF",
										"colorAvg" => "#00FF00",
										"colorMax" => "#0000FF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 2),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FFFF",
										"colorAvg" => "#00FF00",
										"colorMax" => "#0000FF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 3),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FFFF",
										"colorAvg" => "#00FF00",
										"colorMax" => "#0000FF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 4),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FFFF",
										"colorAvg" => "#00FF00",
										"colorMax" => "#0000FF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 5),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FFFF",
										"colorAvg" => "#00FF00",
										"colorMax" => "#0000FF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => ((100 / 7) * 6),
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FFFF",
										"colorAvg" => "#00FF00",
										"colorMax" => "#0000FF"
									)
								)
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 100,
								"striped" => true
							),
							"colors" => array(
								"progress" => array(
									"type" => "gradient",
									"changed" => true,
									"bg" => array(
										"colorMin" => "#00FFFF",
										"colorAvg" => "#00FF00",
										"colorMax" => "#0000FF"
									)
								)
							)
						)
					))
				)
			)
		)
	),
	"widgets-progress-colors-function" => array(
		"content" => array(
			"text" => "\n
<p>Для использования своей функции определения цвета в прогресс баре в параметрах должна быть определена группа <code>\"colors\"</code> с параметром <code>\"progress\"</code> принимающим в качестве значения написанную функцию.</p>\n
<p>В качестве входных данных функция принимает параметр <code>data</code>, объект с след. ключами:</p>\n
<ul>\n
<li><code>\"value\"</code> - текущее значение прогресс бара;</li>\n
<li><code>\"valueMax\"</code> - максимальное значенее прогресс бара (принимаемое за 100 % прогресса);</li>\n
<li><code>\"progress\"</code> - вычисляемое значение текущего прогресса (значение от 0 до 100).</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => "document.lib.renderProgress({
	general: {
		value: 70
	},
	colors: {
		progress: function(data) {
			let color = '#D06758';

			if (data.progress >= 80) { color = '#619C93'; }
			else if (data.progress >= 60) { color = '#8FBDA2'; }
			else if (data.progress >= 40) { color = '#D88372'; }

			return color;
		}
	}
});"
			)
		),
		"widgets" => array(
			array("code" => "progress-colors-function-base", "name" => "Функция",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 30
							),
							"colors" => array(
								"progress" => "function(data) {\n
		let color = '#D06758';\n
\n
		if (data.progress >= 80) { color = '#619C93'; }\n
		else if (data.progress >= 60) { color = '#8FBDA2'; }\n
		else if (data.progress >= 40) { color = '#D88372'; }\n
\n
		return color;\n
	}"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 50
							),
							"colors" => array(
								"progress" => "function(data) {\n
		let color = '#D06758';\n
\n
		if (data.progress >= 80) { color = '#619C93'; }\n
		else if (data.progress >= 60) { color = '#8FBDA2'; }\n
		else if (data.progress >= 40) { color = '#D88372'; }\n
\n
		return color;\n
	}"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 70
							),
							"colors" => array(
								"progress" => "function(data) {\n
		let color = '#D06758';\n
\n
		if (data.progress >= 80) { color = '#619C93'; }\n
		else if (data.progress >= 60) { color = '#8FBDA2'; }\n
		else if (data.progress >= 40) { color = '#D88372'; }\n
\n
		return color;\n
	}"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 90
							),
							"colors" => array(
								"progress" => "function(data) {\n
		let color = '#D06758';\n
\n
		if (data.progress >= 80) { color = '#619C93'; }\n
		else if (data.progress >= 60) { color = '#8FBDA2'; }\n
		else if (data.progress >= 40) { color = '#D88372'; }\n
\n
		return color;\n
	}"
							)
						)
					))
				)
			),
			array("code" => "progress-colors-function-striped", "name" => "Функция (полосатый)",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 30,
								"striped" => true
							),
							"colors" => array(
								"progress" => "function(data) {\n
		let color = '#D06758';\n
\n
		if (data.progress >= 80) { color = '#619C93'; }\n
		else if (data.progress >= 60) { color = '#8FBDA2'; }\n
		else if (data.progress >= 40) { color = '#D88372'; }\n
\n
		return color;\n
	}"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 50,
								"striped" => true
							),
							"colors" => array(
								"progress" => "function(data) {\n
		let color = '#D06758';\n
\n
		if (data.progress >= 80) { color = '#619C93'; }\n
		else if (data.progress >= 60) { color = '#8FBDA2'; }\n
		else if (data.progress >= 40) { color = '#D88372'; }\n
\n
		return color;\n
	}"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 70,
								"striped" => true
							),
							"colors" => array(
								"progress" => "function(data) {\n
		let color = '#D06758';\n
\n
		if (data.progress >= 80) { color = '#619C93'; }\n
		else if (data.progress >= 60) { color = '#8FBDA2'; }\n
		else if (data.progress >= 40) { color = '#D88372'; }\n
\n
		return color;\n
	}"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 90,
								"striped" => true
							),
							"colors" => array(
								"progress" => "function(data) {\n
		let color = '#D06758';\n
\n
		if (data.progress >= 80) { color = '#619C93'; }\n
		else if (data.progress >= 60) { color = '#8FBDA2'; }\n
		else if (data.progress >= 40) { color = '#D88372'; }\n
\n
		return color;\n
	}"
							)
						)
					))
				)
			)
		)
	),
	"widgets-progress-bar-text-hide" => array(
		"content" => array(
			"text" => "\n
<p>Для скрытия текста в прогресс баре в параметрах должна быть определена группа <code>\"bar\"</code> с подгруппой <code>\"text\"</code> и параметром <code>\"hide\"</code>.</p>\n
<p>Данный параметр принимает след. значения:</p>\n
<ul>\n
<li><code>\"false\"</code> - по умолчанию включен вывод текста в прогресс баре;</li>\n
<li><code>\"true\"</code> - отключен вывод текста в прогресс баре.</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderProgress({
	general: {
		value: 50,
		textLabel: "Подпись прогресс бара"
	},
	bar: {
		text: {
			hide: true
		}
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "progress-bar-text-hide-1", "name" => "Прогресс бар",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-progress-bar-text-hide-1",
							"value" => 50,
							"textLabel" => "С текстом"
						)
					)
				))
			),
			array("code" => "progress-bar-text-hide-2", "name" => "Прогресс бар",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "widget-progress-bar-text-hide-2",
							"value" => 50,
							"textLabel" => "Без текста"
						),
						"bar" => array(
							"text" => array(
								"hide" => true
							)
						)
					)
				))
			)
		)
	),
	"widgets-progress-bar-text-function" => array(
		"content" => array(
			"text" => "\n
<p>Для использования своей функции задания текста в прогресс баре в параметрах должна быть определена группа <code>\"bar\"</code> с параметром <code>\"text\"</code> принимающим в качестве значения написанную функцию.</p>\n
<p>В качестве входных данных функция принимает параметр <code>data</code>, объект с след. ключами:</p>\n
<ul>\n
<li><code>\"value\"</code> - текущее значение прогресс бара;</li>\n
<li><code>\"valueMax\"</code> - максимальное значенее прогресс бара (принимаемое за 100 % прогресса);</li>\n
<li><code>\"progress\"</code> - вычисляемое значение текущего прогресса (значение от 0 до 100).</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => "document.lib.renderProgress({
	general: {
		value: 70
	},
	bar: {
		text: function(data) {
			let text = 'Неэффективные';

			if (data.progress >= 80) { text = 'Высокоэффективные'; }
			else if (data.progress >= 60) { text = 'Эффективные'; }
			else if (data.progress >= 40) { text = 'Низкоэффективые'; }

			return text;
		}
	}
});"
			)
		),
		"widgets" => array(
			array("code" => "progress-bar-text-function-base", "name" => "Функция",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 30
							),
							"colors" => array(
								"progress" => "function(data) {\n
		let color = '#D06758';\n
\n
		if (data.progress >= 80) { color = '#619C93'; }\n
		else if (data.progress >= 60) { color = '#8FBDA2'; }\n
		else if (data.progress >= 40) { color = '#D88372'; }\n
\n
		return color;\n
	}"
							),
							"bar" => array(
								"text" => "function(data) {\n
		let text = 'Неэффективные';\n
\n
		if (data.progress >= 80) { text = 'Высокоэффективные'; }\n
		else if (data.progress >= 60) { text = 'Эффективные'; }\n
		else if (data.progress >= 40) { text = 'Низкоэффективые'; }\n
\n
		return text;\n
	}"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 50
							),
							"colors" => array(
								"progress" => "function(data) {\n
		let color = '#D06758';\n
\n
		if (data.progress >= 80) { color = '#619C93'; }\n
		else if (data.progress >= 60) { color = '#8FBDA2'; }\n
		else if (data.progress >= 40) { color = '#D88372'; }\n
\n
		return color;\n
	}"
							),
							"bar" => array(
								"text" => "function(data) {\n
		let text = 'Неэффективные';\n
\n
		if (data.progress >= 80) { text = 'Высокоэффективные'; }\n
		else if (data.progress >= 60) { text = 'Эффективные'; }\n
		else if (data.progress >= 40) { text = 'Низкоэффективые'; }\n
\n
		return text;\n
	}"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 70
							),
							"colors" => array(
								"progress" => "function(data) {\n
		let color = '#D06758';\n
\n
		if (data.progress >= 80) { color = '#619C93'; }\n
		else if (data.progress >= 60) { color = '#8FBDA2'; }\n
		else if (data.progress >= 40) { color = '#D88372'; }\n
\n
		return color;\n
	}"
							),
							"bar" => array(
								"text" => "function(data) {\n
		let text = 'Неэффективные';\n
\n
		if (data.progress >= 80) { text = 'Высокоэффективные'; }\n
		else if (data.progress >= 60) { text = 'Эффективные'; }\n
		else if (data.progress >= 40) { text = 'Низкоэффективые'; }\n
\n
		return text;\n
	}"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 90
							),
							"colors" => array(
								"progress" => "function(data) {\n
		let color = '#D06758';\n
\n
		if (data.progress >= 80) { color = '#619C93'; }\n
		else if (data.progress >= 60) { color = '#8FBDA2'; }\n
		else if (data.progress >= 40) { color = '#D88372'; }\n
\n
		return color;\n
	}"
							),
							"bar" => array(
								"text" => "function(data) {\n
		let text = 'Неэффективные';\n
\n
		if (data.progress >= 80) { text = 'Высокоэффективные'; }\n
		else if (data.progress >= 60) { text = 'Эффективные'; }\n
		else if (data.progress >= 40) { text = 'Низкоэффективые'; }\n
\n
		return text;\n
	}"
							)
						)
					))
				)
			),
			array("code" => "progress-bar-text-function-striped", "name" => "Функция (полосатый)",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 30,
								"striped" => true
							),
							"colors" => array(
								"progress" => "function(data) {\n
		let color = '#D06758';\n
\n
		if (data.progress >= 80) { color = '#619C93'; }\n
		else if (data.progress >= 60) { color = '#8FBDA2'; }\n
		else if (data.progress >= 40) { color = '#D88372'; }\n
\n
		return color;\n
	}"
							),
							"bar" => array(
								"text" => "function(data) {\n
		let text = 'Неэффективные';\n
\n
		if (data.progress >= 80) { text = 'Высокоэффективные'; }\n
		else if (data.progress >= 60) { text = 'Эффективные'; }\n
		else if (data.progress >= 40) { text = 'Низкоэффективые'; }\n
\n
		return text;\n
	}"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 50,
								"striped" => true
							),
							"colors" => array(
								"progress" => "function(data) {\n
		let color = '#D06758';\n
\n
		if (data.progress >= 80) { color = '#619C93'; }\n
		else if (data.progress >= 60) { color = '#8FBDA2'; }\n
		else if (data.progress >= 40) { color = '#D88372'; }\n
\n
		return color;\n
	}"
							),
							"bar" => array(
								"text" => "function(data) {\n
		let text = 'Неэффективные';\n
\n
		if (data.progress >= 80) { text = 'Высокоэффективные'; }\n
		else if (data.progress >= 60) { text = 'Эффективные'; }\n
		else if (data.progress >= 40) { text = 'Низкоэффективые'; }\n
\n
		return text;\n
	}"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 70,
								"striped" => true
							),
							"colors" => array(
								"progress" => "function(data) {\n
		let color = '#D06758';\n
\n
		if (data.progress >= 80) { color = '#619C93'; }\n
		else if (data.progress >= 60) { color = '#8FBDA2'; }\n
		else if (data.progress >= 40) { color = '#D88372'; }\n
\n
		return color;\n
	}"
							),
							"bar" => array(
								"text" => "function(data) {\n
		let text = 'Неэффективные';\n
\n
		if (data.progress >= 80) { text = 'Высокоэффективные'; }\n
		else if (data.progress >= 60) { text = 'Эффективные'; }\n
		else if (data.progress >= 40) { text = 'Низкоэффективые'; }\n
\n
		return text;\n
	}"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"value" => 90,
								"striped" => true
							),
							"colors" => array(
								"progress" => "function(data) {\n
		let color = '#D06758';\n
\n
		if (data.progress >= 80) { color = '#619C93'; }\n
		else if (data.progress >= 60) { color = '#8FBDA2'; }\n
		else if (data.progress >= 40) { color = '#D88372'; }\n
\n
		return color;\n
	}"
							),
							"bar" => array(
								"text" => "function(data) {\n
		let text = 'Неэффективные';\n
\n
		if (data.progress >= 80) { text = 'Высокоэффективные'; }\n
		else if (data.progress >= 60) { text = 'Эффективные'; }\n
		else if (data.progress >= 40) { text = 'Низкоэффективые'; }\n
\n
		return text;\n
	}"
							)
						)
					))
				)
			)
		)
	)
);

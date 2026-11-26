<?
/*
 * В данный файл пишутся переменные списков данных для созданных в модуле template файлов
 */

if (!isset($widgetsAlertData)) $widgetsAlertData = array(
	array("code" => "widgets-alert-default", "name" => "Общее: Стандартный вид"),
	array("code" => "widgets-alert-general-alert-type", "name" => "Общее: Цветовая палитра уведомления"),
	array("code" => "widgets-alert-general-render", "name" => "Общее: Место вставки уведомления"),
	array("code" => "widgets-alert-icon-show", "name" => "Иконки: Отображение иконки в уведомлении"),
	array("code" => "widgets-alert-icon-class", "name" => "Иконки: Изменение иконки (FontAwesome 4.7)"),
	array("code" => "widgets-alert-close-show", "name" => "Закрыть: Отображение кнопки закрытия уведомления")
);

if (!isset($widgetsAlertSections)) $widgetsAlertSections = array(
	"widgets-alert-default" => array(
		"content" => array(
			"text" => "\n
<p>Для вывода стандартного вида уведомления нужно в js коде использовать функцию <code>document.lib.renderAlert();</code></p>\n
<p>Для вывода уведомления определен минимальный набор обязательных парамертов относящийся к группе параметров <code>\"general\"</code>:</p>\n
<ul>\n
<li><code>\"content\"</code> - Контент уведомления (строка, может вкючать html теги).</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderAlert({
	general: {
		content: "Пример стандартного уведомления с &lt;a href=\"#\"&gt;ссылкой&lt;/a&gt; в тексте уведомления."
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "alert-default-str", "name" => "Виджет (текстовый контент)",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "alert-default-str",
							"content" => "Пример стандартного уведомления."
						)
					)
				))
			),
			array("code" => "alert-default-html", "name" => "Виджет (с html контентом)",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "alert-default-html",
							"content" => "Пример стандартного уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
						)
					)
				))
			)
		)
	),
	"widgets-alert-general-alert-type" => array(
		"content" => array(
			"text" => "\n
<p>Для выбора цвета уведомления в параметрах должна быть определена группа <code>\"general\"</code> с параметром <code>\"alertType\"</code>.</p>\n
<p>Данный параметр принимает след. значения:</p>\n
<ul>\n
<li><code>\"primary\"</code> - уведомление primary цвета (цвет по умолчанию);</li>\n
<li><code>\"secondary\"</code> - уведомление secondary цвета;</li>\n
<li><code>\"success\"</code> - уведомление зелёного цвета;</li>\n
<li><code>\"info\"</code> - уведомление голубого цвета;</li>\n
<li><code>\"warning\"</code> - уведомление жёлтого цвета;</li>\n
<li><code>\"danger\"</code> - уведомление красного цвета;</li>\n
<li><code>\"light\"</code> - светлое уведомление;</li>\n
<li><code>\"dark\"</code> - тёмное уведомление.</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderAlert({
	general: {
		alertType: "info",
		content: "Пример &lt;b&gt;info&lt;/b&gt; уведомления с &lt;a href=\"#\"&gt;ссылкой&lt;/a&gt; в тексте уведомления."
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "alert-general-alert-type-primary", "name" => "alertType = \"primary\"",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "alert-general-alert-type-primary",
							"content" => "Пример <b>primary</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
						)
					)
				))
			),
			array("code" => "alert-general-alert-type-secondary", "name" => "alertType = \"secondary\"",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "alert-general-alert-type-secondary",
							"alertType" => "secondary",
							"content" => "Пример <b>secondary</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
						)
					)
				))
			),
			array("code" => "alert-general-alert-type-success", "name" => "alertType = \"success\"",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "alert-general-alert-type-success",
							"alertType" => "success",
							"content" => "Пример <b>success</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
						)
					)
				))
			),
			array("code" => "alert-general-alert-type-info", "name" => "alertType = \"info\"",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "alert-general-alert-type-info",
							"alertType" => "info",
							"content" => "Пример <b>info</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
						)
					)
				))
			),
			array("code" => "alert-general-alert-type-warning", "name" => "alertType = \"warning\"",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "alert-general-alert-type-warning",
							"alertType" => "warning",
							"content" => "Пример <b>warning</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
						)
					)
				))
			),
			array("code" => "alert-general-alert-type-danger", "name" => "alertType = \"danger\"",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "alert-general-alert-type-danger",
							"alertType" => "danger",
							"content" => "Пример <b>danger</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
						)
					)
				))
			),
			array("code" => "alert-general-alert-type-light", "name" => "alertType = \"light\"",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "alert-general-alert-type-light",
							"alertType" => "light",
							"content" => "Пример <b>light</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
						)
					)
				))
			),
			array("code" => "alert-general-alert-type-dark", "name" => "alertType = \"dark\"",
				"props" => (new ArrayObject(
					array(
						"general" => array(
							"renderTo" => "alert-general-alert-type-dark",
							"alertType" => "dark",
							"content" => "Пример <b>dark</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
						)
					)
				))
			)
		)
	),
	"widgets-alert-general-render" => array(
		"content" => array(
			"text" => "\n
<p>Для вывода уведомления в нужном блоке в параметрах должна быть определена группа <code>\"general\"</code> с параметром <code>\"renderTo\"</code>.</p>\n
<p>Парамерт <code>\"renderTo\"</code> принимает строку в которую передается id элемента в который нужно вывести уведомление.</p>\n
<p>Для настройки типа вставки уведомления в заданный в <code>\"renderTo\"</code> блок нужно задать параметр <code>\"renderType\"</code>, параметр принимает след. значения:</p>\n
<ul>\n
<li><code>\"append\"</code> - по умолчанию вставка уведомления идет в конец контента выбранного блока;</li>\n
<li><code>\"prepend\"</code> - вставка уведомления идет в начало контента выбранного блока;</li>\n
<li><code>\"html\"</code> - вставка уведомления заменяет контент выбранного блока.</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderAlert({
	general: {
		renderTo: "widget-alert-general-render-type-prepend",
		renderType: "prepend",
		content: "Пример &lt;b&gt;primary&lt;/b&gt; уведомления с &lt;a href=\"#\"&gt;ссылкой&lt;/a&gt; в тексте уведомления."
	}
});

document.lib.renderAlert({
	general: {
		renderTo: "widget-alert-general-render-type-prepend",
		renderType: "prepend",
		alertType: "secondary",
		content: "Пример &lt;b&gt;secondary&lt;/b&gt; уведомления с &lt;a href=\"#\"&gt;ссылкой&lt;/a&gt; в тексте уведомления."
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "alert-general-render-type-append", "name" => "renderType = \"append\"",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"content" => "Пример <b>primary</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "secondary",
								"content" => "Пример <b>secondary</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "success",
								"content" => "Пример <b>success</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "warning",
								"content" => "Пример <b>warning</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "danger",
								"content" => "Пример <b>danger</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							)
						)
					))
				)
			),
			array("code" => "alert-general-render-type-prepend", "name" => "renderType = \"prepend\"",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"renderType" => "prepend",
								"content" => "Пример <b>primary</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"renderType" => "prepend",
								"alertType" => "secondary",
								"content" => "Пример <b>secondary</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"renderType" => "prepend",
								"alertType" => "success",
								"content" => "Пример <b>success</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"renderType" => "prepend",
								"alertType" => "warning",
								"content" => "Пример <b>warning</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"renderType" => "prepend",
								"alertType" => "danger",
								"content" => "Пример <b>danger</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							)
						)
					))
				)
			),
			array("code" => "alert-general-render-type-html", "name" => "renderType = \"html\"",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"renderType" => "html",
								"content" => "Пример <b>primary</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"renderType" => "html",
								"alertType" => "secondary",
								"content" => "Пример <b>secondary</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"renderType" => "html",
								"alertType" => "success",
								"content" => "Пример <b>success</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"renderType" => "html",
								"alertType" => "warning",
								"content" => "Пример <b>warning</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"renderType" => "html",
								"alertType" => "danger",
								"content" => "Пример <b>danger</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							)
						)
					))
				)
			)
		)
	),
	"widgets-alert-icon-show" => array(
		"content" => array(
			"text" => "\n
<p>Для вывода иконки в уведомлении в параметрах должна быть определена группа <code>\"icon\"</code> с параметром <code>\"show\"</code>.</p>\n
<p>Данный параметр принимает след. значения:</p>\n
<ul>\n
<li><code>\"false\"</code> - по умолчанию отключен вывод иконки в уведомлении;</li>\n
<li><code>\"true\"</code> - включен вывод иконки в уведомлении.</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderAlert({
	general: {
		alertType: "success",
		content: "Пример &lt;b&gt;success&lt;/b&gt; уведомления с &lt;a href=\"#\"&gt;ссылкой&lt;/a&gt; в тексте уведомления."
	},
	icon: {
		show: true
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "alert-general-icon-show-col-left", "name" => "Иконки по умолчанию",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"content" => "Пример <b>primary</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "success",
								"content" => "Пример <b>success</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "warning",
								"content" => "Пример <b>warning</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "light",
								"content" => "Пример <b>light</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true
							)
						)
					))
				)
			),
			array("code" => "alert-general-icon-show-col-right", "name" => "Иконки по умолчанию",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "secondary",
								"content" => "Пример <b>secondary</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "info",
								"content" => "Пример <b>info</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "danger",
								"content" => "Пример <b>danger</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "dark",
								"content" => "Пример <b>dark</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true
							)
						)
					))
				)
			)
		)
	),
	"widgets-alert-icon-class" => array(
		"content" => array(
			"text" => "\n
<p>Для изменения выводимой иконки в уведомлении в параметрах должна быть определена группа <code>\"icon\"</code> с параметром <code>\"class\"</code>.</p>\n
<p>Данный параметр принимает строковые значения с названиями классов иконок в FontAwesome 4.7 за вычетом префикса <code>\"fa-\"</code> из названия класса.</p>\n
<p>Например, для применения иконки восклицательного знака размещенного в треугольнике (<code>\"fa-exclamation-triangle\"</code>) в параметр <code>\"class\"</code> должно быть передано значение <code>\"exclamation-triangle\"</code>.</p>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderAlert({
	general: {
		alertType: "warning",
		content: "Пример &lt;b&gt;warning&lt;/b&gt; уведомления с &lt;a href=\"#\"&gt;ссылкой&lt;/a&gt; в тексте уведомления."
	},
	icon: {
		show: true,
		class: "exclamation-triangle"
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "alert-general-icon-class-col-left", "name" => "Измененные иконки (FontAwesome 4.7)",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"content" => "Пример <b>primary</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true,
								"class" => "info-circle"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "success",
								"content" => "Пример <b>success</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true,
								"class" => "check-circle"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "warning",
								"content" => "Пример <b>warning</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true,
								"class" => "exclamation-triangle"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "light",
								"content" => "Пример <b>light</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true,
								"class" => "info-circle"
							)
						)
					))
				)
			),
			array("code" => "alert-general-icon-class-col-right", "name" => "Измененные иконки (FontAwesome 4.7)",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "secondary",
								"content" => "Пример <b>secondary</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true,
								"class" => "info-circle"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "info",
								"content" => "Пример <b>info</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true,
								"class" => "info-circle"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "danger",
								"content" => "Пример <b>danger</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true,
								"class" => "exclamation-triangle"
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "dark",
								"content" => "Пример <b>dark</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true,
								"class" => "info-circle"
							)
						)
					))
				)
			)
		)
	),
	"widgets-alert-close-show" => array(
		"content" => array(
			"text" => "\n
<p>Для вывода кнопки закрытия в уведомлении в параметрах должна быть определена группа <code>\"close\"</code> с параметром <code>\"show\"</code>.</p>\n
<p>Данный параметр принимает след. значения:</p>\n
<ul>\n
<li><code>\"false\"</code> - по умолчанию отключен вывод кнопки закрытия в уведомлении;</li>\n
<li><code>\"true\"</code> - включен вывод кнопки закрытия в уведомлении.</li>\n
</ul>",
			"code" => array(
				"type" => "js",
				"hx" => "5",
				"code" => 'document.lib.renderAlert({
	general: {
		alertType: "success",
		content: "Пример &lt;b&gt;success&lt;/b&gt; уведомления с &lt;a href=\"#\"&gt;ссылкой&lt;/a&gt; в тексте уведомления."
	},
	icon: {
		show: true
	},
	close: {
		show: true
	}
});'
			)
		),
		"widgets" => array(
			array("code" => "alert-general-close-show-col-left", "name" => "Без кнопки закрытия",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"content" => "Пример <b>primary</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "secondary",
								"content" => "Пример <b>secondary</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "info",
								"content" => "Пример <b>info</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "success",
								"content" => "Пример <b>success</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "warning",
								"content" => "Пример <b>warning</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "danger",
								"content" => "Пример <b>danger</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "light",
								"content" => "Пример <b>light</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "dark",
								"content" => "Пример <b>dark</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							)
						)
					))
				)
			),
			array("code" => "alert-general-close-show-col-right", "name" => "С кнопкой закрытия",
				"props" => array(
					(new ArrayObject(
						array(
							"general" => array(
								"content" => "Пример <b>primary</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"close" => array(
								"show" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "secondary",
								"content" => "Пример <b>secondary</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"close" => array(
								"show" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "info",
								"content" => "Пример <b>info</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true
							),
							"close" => array(
								"show" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "success",
								"content" => "Пример <b>success</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true
							),
							"close" => array(
								"show" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "warning",
								"content" => "Пример <b>warning</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true
							),
							"close" => array(
								"show" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "danger",
								"content" => "Пример <b>danger</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"icon" => array(
								"show" => true
							),
							"close" => array(
								"show" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "light",
								"content" => "Пример <b>light</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"close" => array(
								"show" => true
							)
						)
					)),
					(new ArrayObject(
						array(
							"general" => array(
								"alertType" => "dark",
								"content" => "Пример <b>dark</b> уведомления с <a href=\"#\">ссылкой</a> в тексте уведомления."
							),
							"close" => array(
								"show" => true
							)
						)
					))
				)
			)
		)
	)
);

<?
/*
 * В данный файл пишутся переменные данных не относящиеся ни к одному из модулей
 * Пример задания массива ести раннее он не был задан:
	if (!isset($exampleArray)) $exampleArray = array(
		array("prop-1" => "val-1", "prop-2" => true),
		array("prop-1" => "val-2", "prop-2" => false),
	);
 */

if (!isset($headerNavData)) $headerNavData = array(
	array("href" => "bootstrap-layout-page.php", "name" => "Макет", "active" => false),
	array("href" => "bootstrap-content-page.php", "name" => "Контент", "active" => false),
	array("href" => "bootstrap-forms-page.php", "name" => "Формы", "active" => false),
	array("href" => "bootstrap-components-page.php", "name" => "Компоненты", "active" => false),
	array("href" => "vendor-calendar-page.php", "name" => "Фильтр по датам", "active" => false),
	array("href" => "vendor-error-page.php", "name" => "Стилизация ошибок", "active" => false),
	array("href" => "widget-cube-map-page.php", "name" => "Кубическая карта", "active" => false),
	array("href" => "widget-datatables-page.php", "name" => "Таблица Datatable", "active" => false),
	array("href" => "widget-leaflet-page.php", "name" => "Карта (leaflet)", "active" => false),
	array("href" => "class-kpi-page.php", "name" => "Карточки KPI", "active" => false),
	array("href" => "class-progress-page.php", "name" => "Прогресс бар", "active" => false),
	array("href" => "class-alert-page.php", "name" => "Уведомления", "active" => false),
	array("href" => "class-tab-page.php", "name" => "Вкладки", "active" => false)
);

$widgetData = array(
	"bodyId" => "",
	"bodyClass" => "",
	"widgetId" => "",
	"widgetClass" => "",
	"headerContainer" => array(
		"title" => "",
		"visible" => false
	),
	"bodyContainer" => array(
		"includePath" => ""
	)
);

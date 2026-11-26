<?
/*
 * В данный файл пишутся переменные списков данных для созданных в модуле template файлов
 */

$dataPath = "modules/widget/widget/cube-map/data/" . LANG . "/";

if (!isset($widgetData_iokk)) {
	$widgetData_iokk = array(
		"w" => json_decode(file_get_contents($dataPath . "iokk-widget.json")),
		"data" => json_decode(file_get_contents($dataPath . "iokk-data.json"))
	);
}

if (!isset($widgetData_omsu)) {
	$widgetData_omsu = array(
		"w" => json_decode(file_get_contents($dataPath . "omsu-widget.json")),
		"data" => json_decode(file_get_contents($dataPath . "omsu-data.json"))
	);
}

if (!isset($widgetData_omsu61)) {
	$widgetData_omsu61 = array(
		"w" => json_decode(file_get_contents($dataPath . "omsu61-widget.json")),
		"data" => json_decode(file_get_contents($dataPath . "omsu61-data.json"))
	);
}


if (!isset($widgetData_custom)) {
	$widgetData_custom = array(
		"w" => json_decode(file_get_contents($dataPath . "custom-widget.json")),
		"data" => json_decode(file_get_contents($dataPath . "custom-data.json"))
	);
}

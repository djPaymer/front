<?
/*
 * В данный файл пишутся переменные списков данных для созданных в модуле template файлов
 */

$dataPath = "modules/widget/widget/leaflet/data/" . LANG . "/";

if (!isset($widgetLeafletData)) {
	$widgetLeafletData = array(
		"w" => json_decode(file_get_contents($dataPath . "leaflet-widget.json")),
		"data" => json_decode(file_get_contents($dataPath . "leaflet-data.json"))
	);
}

<?
/*
 * В данный файл пишутся переменные списков данных для созданных в модуле template файлов
 */

$dataPath = "modules/widget/widget/datatables/data/" . LANG . "/";

if (!isset($widgetData_kaip)) {
	$widgetData_kaip = json_decode(file_get_contents($dataPath . "kaip-widget.json"));
}

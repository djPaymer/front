<?
$data = "modules/". $modulePath ."/data/". LANG ."/data.php";
$js = "modules/". $modulePath ."/js/script.js";

if (is_readable($js) && !in_array($js, $scripts)) $scripts[] = $js;
if (is_readable($data))	include_once $data;

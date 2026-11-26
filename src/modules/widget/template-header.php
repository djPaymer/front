<?
	$widgetData = array(
		"widgetClass" => "sticky-top",
		"bodyId" => md5(bin2hex(random_bytes(16))),
		"headerContainer" => array(
			"title" => "Виджет \"шапка\"",
			"visible" => false
		),
		"bodyContainer" => array(
			"includePath" => "modules/blocks/header/template.php"
		)
	);

	include "modules/widget/template.php";
?>

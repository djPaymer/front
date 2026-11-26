<?
	ini_set("display_errors", "0");
	define ("LANG", "ru");
	define ("IMG_PATH", "lang/". LANG ."/img/");
	define ("JS_PATH", "lang/". LANG ."/js/");

	define ("THEME", array(
		'state' => 'light',
		'dark' => array(
			'icon' => 'fa fa-sun-o',
			'tooltip' => 'Отображение на светлом фоне'
		),
		'light' => array(
			'icon' => 'fa fa-moon-o',
			'tooltip' => 'Отображение на темном фоне'
		)
	));

	if (empty($scripts_head)) $scripts_head = array();
	$scripts = array();
	$styles = array();

	function GetMessage($str) {
		global $MESS;
		return $MESS[$str];
	}

	include_once "modules/blocks/general/data/". LANG ."/data.php";
/*
	Text include example:
	Пример подключения текста:
	<p><?= GetMessage("RMC_SOME_KEY"); ?></p>

	Language dependent content include example:
	Пример подключения языкозависимого изображения:
	<img src="<?= IMG_PATH. "myimg.jpg"; ?>" alt="">
*/
?>

<!DOCTYPE html>
<html lang="<?= LANG; ?>">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=0">
	<!-- The above meta tags *must* come first in the head; any other head content must come *after* these tags -->
	<title>Региональный координационный центр</title>

	<link rel="stylesheet" type="text/css" href="custom/datatables.min.css" />
	<link rel="stylesheet" type="text/css" href="custom/leaflet.css" />
	<link rel="stylesheet" type="text/css" href="css/dashboard-styles.css" />
	<link rel="stylesheet" type="text/css" href="css/frontend-styles.css" />

	<script src="custom/jquery-3.7.1.min.js"></script>
	<script src="custom/highcharts.min.js"></script>

	<!-- Only Fronend -->
	<script src="custom/only-frontend/front-globals.min.js"></script>
	<script src="custom/only-frontend/front-visApi.min.js"></script>
	
	<!-- Dashboard scripts -->
	<script src="custom/bootstrap.bundle.min.js"></script>
	<script src="custom/L1_leaflet.js"></script>
	<script src="custom/L2_leaflet-heat.js"></script>
	<script src="custom/L3_leaflet.markercluster.js"></script>
	<script src="custom/vanilla-calendar-pro-utils.min.js"></script>
	<script src="custom/vanilla-calendar-pro-custom.min.js"></script>
	<script src="custom/moment-with-locales.js"></script>
	<script src="custom/datatables.min.js"></script>
	<script src="custom/dashboard-ready.min.js"></script>

	<? if ( !empty($style_OnlyFrontend) ): ?>
	<style id="only_frontend">
		<?= $style_OnlyFrontend; ?>
	</style>
	<? endif; ?>

	<!-- HTML5 shim and Respond.js for IE8 support of HTML5 elements and media queries -->
	<!-- WARNING: Respond.js doesn't work if you view the page via file:// -->
	<!--[if lt IE 9]>
		<script src="https://oss.maxcdn.com/html5shiv/3.7.2/html5shiv.min.js"></script>
		<script src="https://oss.maxcdn.com/respond/1.4.2/respond.min.js"></script>
	<![endif]-->

	<? $scripts_head = array_unique($scripts_head); // removing duplicates ?>
	<? foreach ($scripts_head as $script): ?>
	<script src="<?= $script; ?>"></script>
	<? endforeach; ?>
</head>
<body>
	<div class="va-content" id="va-content">
		<div id="va-dashboard-container">
			<div class="va-dashboard-container va-dashboard-container--front">
				<div class="va-sheet-container" id="va-sheet-container">
					<div class="va-widgets-container" id="va-widgets-container">
						<!-- ko foreach: widgets -->

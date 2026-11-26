<?
	include "modules/head.php";

	$headerNavData[4]["active"] = true;
	include "modules/widget/template-header.php";
?>
<div class="container">
	<div class="row">
		<div class="col-12 col-lg-4">
			<?
				$year = date("Y");
				$widgetData = array(
					"bodyAttr" => [
						["range", "true"],
						["available-to", $year . "-12-31"],
						["disable-all-dates", "false"],
						["disable-dates", ['2025-12-06:2025-12-07', '2025-12-11:2025-12-12', '2025-12-20:2025-12-21', '2025-12-25:2025-12-26', '2025-12-30']],
						["enable-dates", []]
					],
					"bodyId" => "calendar-vendor-visiology-range-true",
					"widgetClass" => "va-widget--calendar va-widget--calendar-alt",
					"widgetId" => "widget-calendar-vendor-visiology-range-true",
					"headerContainer" => array(
						"title" => "Календарь Visiology (multiple-ranged + disable dates)",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/vendor/calendar/template-calendar-vendor.php",
						"zIndex" => "6"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>

		<div class="col-12 col-lg-4">
			<?
				$year = date("Y");
				$widgetData = array(
					"bodyAttr" => [
						["range", "true"],
						["presets-all", "true"],
						["disable-all-dates", "false"],
						["disable-dates", ['2025-12-06:2025-12-07', '2025-12-11:2025-12-12', '2025-12-20:2025-12-21', '2025-12-25:2025-12-26', '2025-12-30']]
					],
					"bodyId" => "calendar-vendor-visiology-range-true-all-presets",
					"widgetClass" => "va-widget--calendar va-widget--calendar-alt",
					"widgetId" => "widget-calendar-vendor-visiology-range-true-all-presets",
					"calendarValue" => "04.11.2025 - 05.11.2025",
					"headerContainer" => array(
						"title" => "Календарь Visiology (multiple-ranged + all presets)",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/vendor/calendar/template-calendar-vendor.php",
						"zIndex" => "5"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>

		<div class="col-12 col-lg-4">
			<?
				$year = date("Y");
				$widgetData = array(
					"bodyAttr" => [
						["range", "true"],
						["presets", ["week", "month", "year"]],
						["disable-all-dates", "true"],
						["enable-dates", ['2025-12-06:2025-12-07', '2025-12-11:2025-12-12', '2025-12-20:2025-12-21', '2025-12-25:2025-12-26', '2025-12-30']]
					],
					"bodyId" => "calendar-vendor-visiology-range-true-chosen-presets",
					"widgetClass" => "va-widget--calendar va-widget--calendar-alt",
					"widgetId" => "widget-calendar-vendor-visiology-range-true-chosen-presets",
					"headerContainer" => array(
						"title" => "Календарь Visiology (multiple-ranged + chosen presets)",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/vendor/calendar/template-calendar-vendor.php",
						"zIndex" => "4"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>
	</div>

	<div class="row">
		<div class="col-12 col-lg-4">
			<?
				$widgetData = array(
					"bodyAttr" => [
						["disable-all-dates", "false"],
						["disable-dates", ['2025-12-06:2025-12-07', '2025-12-11:2025-12-12', '2025-12-20:2025-12-21', '2025-12-25:2025-12-26', '2025-12-30']]
					],
					"bodyId" => "calendar-vendor-visiology-range-false",
					"widgetClass" => "va-widget--calendar va-widget--calendar-alt",
					"widgetId" => "widget-calendar-vendor-visiology-range-false",
					"calendarValue" => "03.11.2025",
					"headerContainer" => array(
						"title" => "Календарь Visiology (single)",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/vendor/calendar/template-calendar-vendor.php",
						"zIndex" => "3"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>

		<div class="col-12 col-lg-4">
			<?
				$widgetData = array(
					"widgetId" => "widget-calendar-vendor",
					"bodyId" => "calendar-vendor",
					"headerContainer" => array(
						"title" => "Календарь (custom)",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/vendor/calendar/template-calendar.php",
						"zIndex" => "2"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>

		<div class="col-12 col-lg-4">
			<?
				$year = date("Y");
				$widgetData = array(
					"bodyAttr" => [
						["range", "true"],
						["presets-all", "true"],
						["disable-all-dates", "false"],
						["disable-dates", ['2025-12-06:2025-12-07', '2025-12-11:2025-12-12', '2025-12-20:2025-12-21', '2025-12-25:2025-12-26', '2025-12-30']]
					],
					"bodyId" => "calendar-vendor-visiology-range-true-all-presets-inline",
					"widgetClass" => "va-widget--calendar va-widget--calendar-inline",
					"widgetId" => "widget-calendar-vendor-visiology-range-true-all-presets",
					"calendarValue" => "04.11.2025 - 05.11.2025",
					"headerContainer" => array(
						"title" => "Даты",
						"visible" => true
					),
					"bodyContainer" => array(
						"includePath" => "modules/widget/vendor/calendar/template-calendar-vendor.php",
						"zIndex" => "1"
					)
				);

				include "modules/widget/template.php";
			?>
		</div>
	</div>
</div>
<?
	include "modules/foot.php";
?>

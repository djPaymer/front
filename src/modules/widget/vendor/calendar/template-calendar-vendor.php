<?
	$modulePath = "widget/widget/datatables";
	include "modules/includes.php";
?>
<div class="va-date-filter-container">
	<i class="fa fa-calendar" style="font-size: 15px;"></i>
	<input type="text" class="datepicker-here va-date-filter" id="calendar-<?= $widgetData["bodyId"]; ?>" style="
		text-align: left;
		font-size: 15px;
		font-family: Open Sans;
		font-weight: normal;
		font-style: normal;
		color: rgb(73,80,87);
	" readonly<?= ((!empty($widgetData["calendarValue"])) ? " value=\"" . $widgetData["calendarValue"] . "\"" : ""); ?> />
</div>

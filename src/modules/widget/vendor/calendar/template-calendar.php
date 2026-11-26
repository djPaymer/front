<?
	$modulePath = "widget/widget/datatables";
	include "modules/includes.php";
?>
<div id="calendar-<?= $widgetData["bodyId"]; ?>"></div>

<script type="text/javascript">
	document.addEventListener('DOMContentLoaded', () => {
		// Instantiate the calendar and initialize it.
		const calendar = new window.VanillaCalendarPro.Calendar('#calendar-<?= $widgetData["bodyId"]; ?>', {
			themeAttrDetect: '#dashboard-isolation[data-dashboard-theme]',
			type: 'default',
			selectionDatesMode: 'multiple-ranged',

			// Локализация
			locale: 'ru-RU',

			// Отображать номера недель в календаре
			enableWeekNumbers: true,

			// Отключить определенные дни, чтобы они не были доступны для выбора
			disableDates: ['2026-01-01:2026-01-08', '2026-01-23'],

			// Включить выбор времени
			selectionTimeMode: 24,

			onCreateDateRangeTooltip(self) {
				const createRow = (title, value) =>
					`<div style="text-align: left; white-space: nowrap">
						<span>${title}</span>
						` + ((typeof value !== "undefined") ? `<b>${value}</b>` : '') + `
					</div>`;

				return `
					${createRow('Диапазон')}
					${createRow('С:', moment(self.context.selectedDates[0]).format('DD.MM.YYYY'))}
					${self.context.selectedDates[1] ? createRow('По:', moment(self.context.selectedDates[1]).format('DD.MM.YYYY')) : ''}
				`;
			}
		});
		calendar.init();
	});
</script>

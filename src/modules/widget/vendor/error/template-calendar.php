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

<script type="text/javascript">
	document.addEventListener('DOMContentLoaded', () => {
		document.DashboardRenderer.onLoadClass.changeErrors.push({
			widgetGuid: '3fbd78a7dabe4bcc98708908f974319b',
			errorTypes: {
				'emptyData': 'По Вашему запросу нет информации (ред.)',
				'emptySource': 'Необходимо настроить данные (ред.)',
				'codeError': 'Синтаксическая ошибка в редакторе кода (ред.)',
			}
		});

		// Instantiate the calendar and initialize it.
		const calendar = new window.VanillaCalendarPro.Calendar('#calendar-<?= $widgetData["bodyId"]; ?>', {
			themeAttrDetect: '#dashboard-isolation[data-dashboard-theme]',
			type: 'default',
			inputMode: true,
			selectionDatesMode: 'multiple-ranged',

			// Локализация
			locale: 'ru-RU',

			onChangeToInput: function(self) {
				if (!self.context.inputElement) return;

				let setSelectedDates = false;
				let selectRange = {};

				if (self.context.selectedDates[1]) {
					selectRange = self.context.selectedDates.map(date => moment(date).format('DD.MM.YYYY')).join(' - ');
					setSelectedDates = true;
				}

				if (setSelectedDates) {
					self.context.inputElement.value = selectRange;

					let widgetError = [
						{
							'widgetGuid': '3fbd78a7dabe4bcc98708908f974319b',
							'widgetError': 'emptyData'
						},
						{
							'widgetGuid': '9824bebc77b7482e8f5b5a8b530e8e0c',
							'widgetError': 'emptySource'
						},
						{
							'widgetGuid': '2e7583e329b24ee5a74703fb98f6eee4',
							'widgetError': 'codeError'
						}
					];

					widgetError.forEach(obj => {
						let message = {
							text: '',
							details: ''
						};

						switch (obj.widgetError) {
							case 'emptyData':
								message.text = 'У виджета нет данных';
								break;
							case 'emptySource':
								message.text = 'Необходимо настроить данные';
								$(`#widget-${obj.widgetGuid}`).removeClass('va-widget--isolation va-widget--custom');
								break;
							case 'codeError':
								message.text = 'Синтаксическая ошибка в редакторе кода';
								message.details = `<button class="va-widget-error-message-details-button" id="va-details-button__id__${obj.widgetGuid}">Подробнее</button>`
								$(`#widget-${obj.widgetGuid}`).removeClass('va-widget--isolation va-widget--custom');
								break;
						}

						$(`#${obj.widgetGuid}`).html(`
							<div id="va-widget-error-${obj.widgetGuid}" class="va-widget-error">
								<div class="va-widget-error-content" aria-hidden="true">
									<img src="img/exclamation-triangle.svg" alt="Ошибка" width="64" height="56">
									<div class="va-widget-error-message">
										<div class="va-widget-error-message-text">${message.text}</div>
										${message.details}
									</div>
								</div>
							</div>
						`);
					});

					// Hide the calendar after picking a date
					self.hide();
				}
			},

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

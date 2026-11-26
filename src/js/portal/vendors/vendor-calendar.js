class DashboardCalendarRenderer {
	constructor($target) {
		// Destructuring the Calendar constructor.
		const { Calendar } = window.VanillaCalendarPro;

		// Default the locale to Russian
		moment.locale('ru');

		this.$widget = $target;
		this.$container = this.$widget.find('.va-widget-body');
		this.$header = this.$widget.find('.va-widget-header-container');
		this.$datepicker = this.$container.find('.datepicker-here');
		this.widgetId = `${this.$container.attr('id')}`;
		this.presetQuarter = {
			'quarter-1': '1',
			'quarter-2': '2',
			'quarter-3': '3',
			'quarter-4': '4'
		};
		
		this.$datepicker.attr({
			'id': `calendar-${this.widgetId}`
		});

		if (!($.fn.isDashboardCalendarRenderer(this.$widget))) {
			async function initCalendar(that) {
				if (typeof that.$datepicker.data('DashboardCalendarRenderer') === "undefined") {
					that.$datepicker.data('DashboardCalendarRenderer', {});
				}

				let widget = await new Promise(function(resolve, reject) {
					resolve(visApi().getWidgetByGuid(`${that.widgetId}`));
				});

				let calendarSettings = {
					type: 'default',
					inputMode: true,
					locale: 'ru-RU',
					themeAttrDetect: '#dashboard-isolation[data-dashboard-theme]',
					enableWeekNumbers: false,
					selectionDatesMode: (widget.widgetState.range) ? 'multiple-ranged' : 'single',
					disableAllDates: (widget.w.general.disableAllDates ?? false),
					disableDates: (widget.w.general.disableDates ?? []),
					enableDates: (widget.w.general.enableDates ?? [])
				};

				if (typeof widget.w.general.rangeDateStart !== "undefined" && typeof widget.w.general.rangeDateEnd !== "undefined") {
					self.vcSelectRange = {
						'dates': [
							moment(`${widget.w.general.rangeDateStart}`)._d,
							moment(`${widget.w.general.rangeDateEnd}`)._d
						],
						'month': moment(`${widget.w.general.rangeDateStart}`).month(),
						'year': moment(`${widget.w.general.rangeDateStart}`).year()
					};

					// Set dates in filter
					visApi().setDateFilterSelectedValues(`${that.widgetId}`, self.vcSelectRange.dates);
				}

				if ((widget.w.general.enableDatabaseDates ?? false) === true) {
					if (sessionStorage.hasOwnProperty(`oidc.user:${window.origin}/keycloak/realms/Visiology:dashboard_viewer`)) {
						let activeDates = (typeof that.$widget.data('WidgetActiveDates') !== "undefined") 
							? that.$widget.data('WidgetActiveDates') 
							: await new Promise(function(resolve, reject) {
								resolve(that.#getActiveDatesByData(that, widget));
							});

						that.$widget.data('WidgetActiveDates', activeDates);

						calendarSettings.disableAllDates = true;
						calendarSettings.disableDates = [];
						calendarSettings.enableDates = activeDates;
					}
				}

				that.presets = {
					list: {
						'range': 'Диапазон',
						'day': 'День',
						'7d': '7 дней',
						'30d': '30 дней',
						'week': 'Неделя',
						'month': 'Месяц',
						'year': 'Год',
						'quarter': {
							'title': 'Квартал',
							'list': Object.values(that.presetQuarter)
						}
					},
					chosen: (calendarSettings.selectionDatesMode === 'multiple-ranged')
						? (widget.w.general.presetsAll ?? false)
							? ['range', 'day', '7d', '30d', 'week', 'month', 'year', 'quarter']
							: (widget.w.general.presets ?? [])
						: []
				};

				// Sort chosen presets by default sorting
				that.presets.chosen.sort((a, b) => {
					return Object.keys(that.presets.list).findIndex(i => i === a) - Object.keys(that.presets.list).findIndex(i => i === b);
				});

				let calendarButtonClear = ((widget.w.general.disableCalendarDateClear ?? false) !== true) ? `
					<button class="btn btn-icon btn-secondary btn-sm" data-action="calendar-date-clear" id="clear-${that.widgetId}">
						<i class="fa fa-trash"></i>
					</button>` : '';

				let calendarEvents = {
					onChangeToInput: function(self) {
						if (!self.context.inputElement) return;

						if (self.context.selectedDates[0]) {
							let selected = {
								'dates': self.context.selectedDates.map(date => moment(date)._d),
								'month': moment(self.context.selectedDates[0]).month(),
								'year': moment(self.context.selectedDates[0]).year()
							};

							// Set dates in calendar
							that.$datepicker.data('DashboardCalendarSelected', {
								selectedDates: selected.dates.map(date => moment(date).format('YYYY-MM-DD')),
								selectedMonth: selected.month,
								selectedYear: selected.year
							});

							// Set dates in filter
							visApi().setDateFilterSelectedValues(`${that.widgetId}`, selected.dates);

							// Hide the calendar after picking a date
							self.hide();
						}
					},
					onInit: function(self) {
						// Default #onInit()
						that.#onInit(that, self);
					},
					onDestroy: function(self) {
						if (typeof that.$datepicker.data('DashboardCalendarRenderer') !== "undefined") {
							that.$datepicker.removeData(['DashboardCalendarRenderer', 'DashboardCalendarSelected']);
						}

						if (typeof that.$widget.data('WidgetActiveDates') !== "undefined") {
							that.$widget.removeData(['WidgetActiveDates']);
						}
					},
					onShow(self) {
						if (typeof that.$datepicker.data('DashboardCalendarSelected') !== "undefined") {
							// Set dates in calendar
							self.set(that.$datepicker.data('DashboardCalendarSelected'));
						}
					},
					onHide(self) {
						self.vcIsSecondCalendarOpen = false;
					}
				};

				if (widget.w.data.minDate !== null || widget.widgetState.dateAvailableFrom !== null) {
					calendarSettings.displayDateMin = moment(widget.w.data.minDate ?? widget.widgetState.dateAvailableFrom).format('YYYY-MM-DD');
				}

				if (widget.w.data.maxDate !== null || widget.widgetState.dateAvailableTo !== null) {
					calendarSettings.displayDateMax = moment(widget.w.data.maxDate ?? widget.widgetState.dateAvailableTo).format('YYYY-MM-DD');
				}

				if (calendarSettings.selectionDatesMode === 'single') {
					let layoutContent = {
						controls: `
							<div class="icon-group">
								<button class="btn btn-icon btn-secondary btn-sm" data-action="calendar-date-today" id="today-${that.widgetId}">
									<i class="fa fa-home"></i>
								</button>
								${calendarButtonClear}
							</div>`,
						disableDates: (calendarSettings.disableAllDates || calendarSettings.disableDates.length) ? `
							<div class="vc-info">
								<div class="icon-group">
									<i class="fa fa-exclamation-triangle"></i>
									<span class="text">В неактивные даты нет данных</span>
								</div>
							</div>` : ''
					};

					calendarSettings.layouts = {
						default: `
							<div class="vc-wrapper-controls">
								<div class="vc-header--controls">
									${layoutContent.controls}
									<div class="vc-header" data-vc="header" role="toolbar" aria-label="Calendar Navigation">
										<#ArrowPrev />
										<div class="vc-header__content" data-vc-header="content">
											<#Month />
											<#Year />
										</div>
										<#ArrowNext />
									</div>
								</div>
								<div class="vc-wrapper" data-vc="wrapper">
									<#WeekNumbers />
									<div class="vc-content" data-vc="content">
										<#Week />
										<#Dates />
										<#DateRangeTooltip />
									</div>
								</div>
								<#ControlTime />
							</div>
							${layoutContent.disableDates}
						`,
						month: `
							<div class="vc-wrapper-controls">
								<div class="vc-header--controls">
									${layoutContent.controls}
									<div class="vc-header" data-vc="header" role="toolbar" aria-label="Calendar Navigation">
										<div class="vc-header__content" data-vc-header="content">
											<#Month />
											<#Year />
										</div>
									</div>
								</div>
								<div class="vc-wrapper" data-vc="wrapper">
									<div class="vc-content" data-vc="content">
										<#Months />
									</div>
								</div>
							</div>
							${layoutContent.disableDates}
						`,
						year: `
							<div class="vc-wrapper-controls">
								<div class="vc-header--controls">
									${layoutContent.controls}
									<div class="vc-header" data-vc="header" role="toolbar" aria-label="Calendar Navigation">
										<#ArrowPrev [year] />
										<div class="vc-header__content" data-vc-header="content">
											<#Year />
										</div>
										<#ArrowNext [year] />
									</div>
								</div>
								<div class="vc-wrapper" data-vc="wrapper">
									<div class="vc-content" data-vc="content">
										<#Years />
									</div>
								</div>
							</div>
							${layoutContent.disableDates}
						`
					};
				} else if (calendarSettings.selectionDatesMode === 'multiple-ranged') {
					let arPresets = that.presets.chosen.reduce((res, key) => {
						let obPreset = {
							key: `${key}`,
							value: that.presets.list[`${key}`]
						};

						if (typeof obPreset.value === 'object') {
							obPreset.title = `${that.presets.list[`${key}`].title}`;
							obPreset.list = that.presets.list[`${key}`].list;
						} else {
							obPreset.value = `${that.presets.list[`${key}`]}`;
						}

						res.push(obPreset);

						return res;
					}, []);

					let layoutContent = {
						controls: `
							<div class="icon-group">
								<button class="btn btn-icon btn-secondary btn-sm" data-action="calendar-date-today" id="today-${that.widgetId}">
									<i class="fa fa-home"></i>
								</button>
								${calendarButtonClear}
							</div>`,
						disableDates: (calendarSettings.disableAllDates || calendarSettings.disableDates.length) ? `
							<div class="vc-info">
								<div class="icon-group">
									<i class="fa fa-exclamation-triangle"></i>
									<span class="text">В неактивные даты нет данных</span>
								</div>
							</div>` : ''
					};

					if (arPresets.length) {
						layoutContent.wrapperStart = `
							<div class="vc-row-presets">`;
						layoutContent.wrapperEnd = `
							</div>
							${layoutContent.disableDates}`;

						layoutContent.headerStart = `
							<div class="vc-col-presets">
								<div class="icon-group">
									<button class="btn btn-icon btn-secondary btn-sm" data-action="calendar-date-today" id="today-${that.widgetId}">
										<i class="fa fa-home"></i>
									</button>
									${calendarButtonClear}
								</div>
								<ul>
									${arPresets.map(el => {
										let strPreset = ((typeof el.value === 'object') ? `
											<div class="text-center mt-2 mb-2">${el.title}</div>
											<div class="radio-group d-flex">
												${el.value.list.map(elPreset => {
													return `
														<div class="radio">
															<input type="radio" name="preset-${that.widgetId}" id="preset-${that.widgetId}-${el.key}-${elPreset}" value="${el.key}-${elPreset}" />
															<label for="preset-${that.widgetId}-${el.key}-${elPreset}" class="ps-1 pe-1">${elPreset}</label>
														</div>`;
												}).join('')}
											</div>
										` : `
											<div class="radio">
												<input type="radio" name="preset-${that.widgetId}" id="preset-${that.widgetId}-${el.key}" value="${el.key}" />
												<label for="preset-${that.widgetId}-${el.key}">${el.value}</label>
											</div>`);

										return `
											<li>${strPreset}</li>`
									}).join('')}
								</ul>
							</div>
							<div class="vc-col-calendar">`;
						layoutContent.headerEnd = '';

						layoutContent.calendarStart = '';
						layoutContent.calendarEnd = `
							</div>`;
					} else {
						layoutContent.wrapperStart = `
							<div class="vc-wrapper-controls">`;
						layoutContent.wrapperEnd = `
							</div>
							${layoutContent.disableDates}`;

						layoutContent.headerStart = `
							<div class="vc-header--controls">
								${layoutContent.controls}`;
						layoutContent.headerEnd = `
							</div>`;

						layoutContent.calendarStart = '';
						layoutContent.calendarEnd = '';
					}

					calendarSettings.layouts = {
						default: `
							${layoutContent.wrapperStart}
								${layoutContent.headerStart}
									<div class="vc-header" data-vc="header" role="toolbar" aria-label="Calendar Navigation">
										<#ArrowPrev />
										<div class="vc-header__content" data-vc-header="content">
											<#Month />
											<#Year />
										</div>
										<#ArrowNext />
									</div>
								${layoutContent.headerEnd}
								${layoutContent.calendarStart}
									<div class="vc-wrapper" data-vc="wrapper">
										<#WeekNumbers />
										<div class="vc-content" data-vc="content">
											<#Week />
											<#Dates />
											<#DateRangeTooltip />
										</div>
									</div>
									<#ControlTime />
								${layoutContent.calendarEnd}
							${layoutContent.wrapperEnd}
						`,
						month: `
							${layoutContent.wrapperStart}
								${layoutContent.headerStart}
									<div class="vc-header" data-vc="header" role="toolbar" aria-label="Calendar Navigation">
										<div class="vc-header__content" data-vc-header="content">
											<#Month />
											<#Year />
										</div>
									</div>
								${layoutContent.headerEnd}
								${layoutContent.calendarStart}
									<div class="vc-wrapper" data-vc="wrapper">
										<div class="vc-content" data-vc="content">
											<#Months />
										</div>
									</div>
								${layoutContent.calendarEnd}
							${layoutContent.wrapperEnd}
						`,
						year: `
							${layoutContent.wrapperStart}
								${layoutContent.headerStart}
									<div class="vc-header" data-vc="header" role="toolbar" aria-label="Calendar Navigation">
										<#ArrowPrev [year] />
										<div class="vc-header__content" data-vc-header="content">
											<#Year />
										</div>
										<#ArrowNext [year] />
									</div>
								${layoutContent.headerEnd}
								${layoutContent.calendarStart}
									<div class="vc-wrapper" data-vc="wrapper">
										<div class="vc-content" data-vc="content">
											<#Years />
										</div>
									</div>
								${layoutContent.calendarEnd}
							${layoutContent.wrapperEnd}
						`
					};

					calendarEvents.onClickWeekNumber = function(self, number, year) {
						number = number.toString().padStart(2, '0');

						self.vcSelectRange = {
							'dates': [
								moment(`${year}W${number}`)._d,
								moment(`${year}W${number}`).add(6, 'd')._d
							],
							'month': moment(`${year}W${number}`).month(),
							'year': moment(`${year}W${number}`).year()
						};

						if (typeof that.calendar.displayDateMin !== "undefined") {
							let dateMin = moment(that.calendar.displayDateMin)._d;

							if (self.vcSelectRange.dates[0] < dateMin) {
								self.vcSelectRange.dates[0] = dateMin;
								self.vcSelectRange.month = moment(self.vcSelectRange.dates[0]).month();
								self.vcSelectRange.year = moment(self.vcSelectRange.dates[0]).year();
							}
						}

						if (typeof that.calendar.displayDateMax !== "undefined") {
							let dateMax = moment(that.calendar.displayDateMax)._d;

							if (self.vcSelectRange.dates[1] > dateMax) {
								self.vcSelectRange.dates[1] = dateMax;
							}
						}

						// Set dates in calendar
						that.#setRange(that, self);
					};

					calendarEvents.onClickTitle = function(self) {
						if (self.vcRangeCurrentPreset !== '') {
							// Change active preset
							setTimeout(function() {
								$(`input[id="preset-${that.widgetId}-${self.vcRangeCurrentPreset}"]`).prop('checked', true);
							}, 0);
						}
					};

					calendarEvents.onClickMonth = function(self) {
						if (self.vcRangeCurrentPreset === 'month') {
							let selectedMonth = `${self.context.selectedYear}-${(self.context.selectedMonth + 1).toString().padStart(2, '0')}`;
							let selectedDates = [
								moment(`${selectedMonth}`).startOf('month')._d,
								moment(`${selectedMonth}`).endOf('month')._d
							];

							// Set dates in calendar
							that.$datepicker.data('DashboardCalendarSelected', {
								selectedDates: selectedDates.map(date => moment(date).format('YYYY-MM-DD')),
								selectedMonth: self.context.selectedMonth,
								selectedYear: self.context.selectedYear
							});

							// Set dates in filter
							visApi().setDateFilterSelectedValues(`${that.widgetId}`, selectedDates);

							// Hide the calendar after picking a date
							self.hide();
						}

						// Change active preset
						setTimeout(function() {
							$(`input[id="preset-${that.widgetId}-${self.vcRangeCurrentPreset}"]`).prop('checked', true);
						}, 0);
					};

					calendarEvents.onClickYear = function(self) {
						let obSelected = {
							selectedDates: [],
							selectedMonth: null,
							selectedYear: self.context.selectedYear
						};

						if (Object.keys(that.presetQuarter).includes(`${self.vcRangeCurrentPreset}`)) {
							let selectedQuarter = parseInt(that.presetQuarter[`${self.vcRangeCurrentPreset}`]);

							obSelected.selectedDates = that.#getQuarterDates(obSelected.selectedYear, selectedQuarter);
							obSelected.selectedMonth = moment(obSelected.selectedDates[0]).month();
						}

						if (self.vcRangeCurrentPreset === 'year') {
							let selectedYear = `${self.context.selectedYear}-01`;

							obSelected.selectedDates = [
								moment(`${selectedYear}`).startOf('year')._d,
								moment(`${selectedYear}`).endOf('year')._d
							];
							obSelected.selectedMonth = 0;
						}

						if (obSelected.selectedDates.length) {
							// Set dates in calendar
							that.$datepicker.data('DashboardCalendarSelected', {
								...obSelected,
								...{
									selectedDates: obSelected.selectedDates.map(date => moment(date).format('YYYY-MM-DD'))
								}
							});

							// Set dates in filter
							visApi().setDateFilterSelectedValues(`${that.widgetId}`, obSelected.selectedDates);

							// Hide the calendar after picking a date
							self.hide();
						}

						// Change active preset
						setTimeout(function() {
							$(`input[id="preset-${that.widgetId}-${self.vcRangeCurrentPreset}"]`).prop('checked', true);
						}, 0);
					};

					calendarEvents.onClickArrow = function(self) {
						if (self.vcRangeCurrentPreset !== '') {
							// Change active preset
							$(`input[id="preset-${that.widgetId}-${self.vcRangeCurrentPreset}"]`).prop('checked', true);
						}
					};

					calendarEvents.onChangeToInput = function(self) {
						if (!self.context.inputElement) return;

						let setSelectedDates = false;

						self.vcSelectRange = (self.vcSelectRange ?? {
							'dates': [],
							'month': null,
							'year': null,
							'start': null,
							'end': null
						});

						if (self.vcRangeCurrentPreset === 'range') {
							if (self.context.selectedDates[0] && self.context.selectedDates.length == 1) {
								self.vcSelectRange.start = self.context.selectedDates[0];
							}

							if (self.context.selectedDates[1]) {
								self.vcSelectRange.end = (self.context.selectedDates[1] == self.vcSelectRange.start) ? self.context.selectedDates[0] : self.context.selectedDates[1];
								self.vcSelectRange.dates = self.context.selectedDates.map(date => moment(date)._d);
								self.vcSelectRange.month = moment(self.vcSelectRange.end).month();
								self.vcSelectRange.year = moment(self.vcSelectRange.end).year();

								setSelectedDates = true;
							}
						}

						if (['day', '7d', '30d'].includes(`${self.vcRangeCurrentPreset}`) && self.context.selectedDates[0]) {
							let addDay = ((self.vcRangeCurrentPreset !== 'day')
								? (parseInt(self.vcRangeCurrentPreset.split('d')[0]) - 1)
								: 0);

							self.vcSelectRange.dates = [
								moment(self.context.selectedDates[0])._d,
								moment(self.context.selectedDates[0]).add(addDay, 'd')._d
							];
							self.vcSelectRange.month = moment(self.context.selectedDates[0]).month();
							self.vcSelectRange.year = moment(self.context.selectedDates[0]).year();

							setSelectedDates = true;
						}

						if (self.vcRangeCurrentPreset === 'week' && self.context.selectedDates[0]) {
							self.vcSelectRange.month = moment(self.context.selectedDates[0]).month();
							self.vcSelectRange.year = moment(self.context.selectedDates[0]).year();
							self.vcSelectRange.dates = [
								moment(self.context.selectedDates[0]).startOf('isoWeek')._d,
								moment(self.context.selectedDates[0]).startOf('isoWeek').add(6, 'd')._d
							];

							if (typeof self.displayDateMin !== "undefined") {
								let dateMin = moment(self.displayDateMin)._d;

								if (self.vcSelectRange.dates[0] < dateMin) {
									self.vcSelectRange.dates[0] = dateMin;
									self.vcSelectRange.month = moment(self.vcSelectRange.dates[0]).month();
									self.vcSelectRange.year = moment(self.vcSelectRange.dates[0]).year();
								}
							}

							if (typeof self.displayDateMax !== "undefined") {
								let dateMax = moment(self.displayDateMax)._d;

								if (self.vcSelectRange.dates[1] > dateMax) {
									self.vcSelectRange.dates[1] = dateMax;
								}
							}

							setSelectedDates = true;
						}

						if (setSelectedDates) {
							// Set dates in calendar
							that.#setRange(that, self);
						}
					};

					calendarEvents.onCreateDateRangeTooltip = function(self) {
						const createRow = (title, value) =>
							`<div style="text-align: left; white-space: nowrap">
								<span>${title}</span>
								` + ((typeof value !== "undefined") ? `<b>${value}</b>` : '') + `
							</div>`;

						if (self.vcRangeCurrentPreset === 'day' && self.context.selectedDates[0] == self.context.selectedDates[1]) {
							return `
								${moment(self.context.selectedDates[0]).format('DD.MM.YYYY')}
							`;
						} else {
							return `
								${createRow('Диапазон')}
								${createRow('С:', moment(self.context.selectedDates[0]).format('DD.MM.YYYY'))}
								${self.context.selectedDates[1] ? createRow('По:', moment(self.context.selectedDates[1]).format('DD.MM.YYYY')) : ''}
							`;
						}
					};

					calendarEvents.onInit = function(self) {
						// Default #onInit()
						that.#onInit(that, self);

						self.vcRangeCurrentPreset = `${(that.presets.chosen[0] ?? 'range')}`;
						that.#setPreset(that, self.vcRangeCurrentPreset);

						// Change active preset
						$(`input[id="preset-${that.widgetId}-${self.vcRangeCurrentPreset}"]`).prop('checked', true);

						$(document).off('change', `input[name="preset-${that.widgetId}"]`).on('change', `input[name="preset-${that.widgetId}"]`, function() {
							that.#setPreset(that, $(this).val());
						});
					};

					calendarEvents.onUpdate = function(self) {
						if (self.vcRangeCurrentPreset !== '') {
							// Change active preset
							$(`input[id="preset-${that.widgetId}-${self.vcRangeCurrentPreset}"]`).prop('checked', true);
						}
					};
				}

				that.calendar = new Calendar(`#calendar-${that.widgetId}`, {
					...calendarSettings,
					...calendarEvents
				});
				that.calendar.context.mainElement = $('#' + $(that.calendar.context.mainElement).attr('id')).get(0);
				that.calendar.init();
			}

			initCalendar(this);
		}

		return this;
	}

	#onInit(that, self) {
		that.$datepicker.data('DashboardCalendarRenderer', self);

		if (self.context.inputElement.value !== '') {
			let dates = self.context.inputElement.value.replace(/\s+/g, '').split('-').map(date => moment(date, 'DD.MM.YYYY').format('YYYY-MM-DD'));

			self.set({
				selectedDates: dates,
				selectedMonth: moment(dates[0]).month(),
				selectedYear: moment(dates[0]).year()
			});
		}

		$(document).off('click', `#calendar-${that.widgetId}`).on('click', `#calendar-${that.widgetId}`, function() {
			self.vcIsSecondCalendarOpen = (typeof self.vcIsSecondCalendarOpen !== "undefined") ? self.vcIsSecondCalendarOpen : false;

			if (self.vcIsSecondCalendarOpen) {
				setTimeout(function() {
					self.hide();
				}, 0);
			} else {
				self.vcIsSecondCalendarOpen = true;
			}
		}).off('click', `#today-${that.widgetId}[data-action="calendar-date-today"]`).on('click', `#today-${that.widgetId}[data-action="calendar-date-today"]`, function() {
			// Set dates in calendar
			self.set({
				selectedMonth: moment().startOf('day').month(),
				selectedYear: moment().startOf('day').year()
			});
		}).off('click', `#clear-${that.widgetId}[data-action="calendar-date-clear"]`).on('click', `#clear-${that.widgetId}[data-action="calendar-date-clear"]`, function() {
			// Set dates in calendar
			that.$datepicker.data('DashboardCalendarSelected', {
				selectedDates: [],
				selectedMonth: undefined,
				selectedYear: undefined
			});

			// Set dates in filter
			visApi().setDateFilterSelectedValues(`${that.widgetId}`, []);

			// Hide the calendar after picking a date
			self.hide();
		});
	}

	#setPreset(that, key) {
		let keyCalc = ((Object.keys(that.presetQuarter).includes(`${key}`)) ? 'quarter' : key);

		if (that.calendar.selectionDatesMode === 'multiple-ranged' && that.presets.chosen.includes(`${keyCalc}`)) {
			that.calendar.vcRangeCurrentPreset = key;

			if (key && key.indexOf('quarter-') === 0) {
				that.calendar.set({ type: 'year', enableWeekNumbers: false });
			} else {
				switch (key) {
					case 'day':
					case '7d':
					case '30d':
						that.calendar.set({ type: 'default', enableWeekNumbers: false });
						break;
					case 'week':
						that.calendar.set({ type: 'default', enableWeekNumbers: true });
						break;
					case 'month':
						that.calendar.set({ type: 'month', enableWeekNumbers: false });
						break;
					case 'year':
						that.calendar.set({ type: 'year', enableWeekNumbers: false });
						break;
					default:
						that.calendar.set({ type: 'default', enableWeekNumbers: false });
				}
			}
		};
	}

	#setRange(that, calendar) {
		setTimeout(function() {
			// Set dates in calendar
			that.$datepicker.data('DashboardCalendarSelected', {
				selectedDates: calendar.vcSelectRange.dates.map(date => moment(date).format('YYYY-MM-DD')),
				selectedMonth: calendar.vcSelectRange.month,
				selectedYear: calendar.vcSelectRange.year
			});

			// Set dates in filter
			visApi().setDateFilterSelectedValues(`${that.widgetId}`, calendar.vcSelectRange.dates);

			// Hide the calendar after picking a date
			calendar.hide();
		}, 0);
	}

	#getQuarterDates(year, quarter) {
		let startMonth = (quarter - 1) * 3;
		let endMonth = startMonth + 2;
		let startDate = moment([year, startMonth, 1])._d;
		let endDate = moment([year, endMonth]).endOf('month')._d;

		return [startDate, endDate];
	}

	#getActiveDatesByData(that, widget) {
		async function fetchData({ href, workspaceId, dashboardId, widget }) {
			const authToken = `${JSON.parse(sessionStorage[`oidc.user:${href}/keycloak/realms/Visiology:dashboard_viewer`]).token_type} ${JSON.parse(sessionStorage[`oidc.user:${href}/keycloak/realms/Visiology:dashboard_viewer`]).access_token}`;

			const { datasetId, datasetWorkspaceId } = await new Promise(function(resolve, reject) {
				fetch(`${href}/dashboard-service/api/workspaces/${workspaceId}/dashboards/${dashboardId}/dataset-info`, {
					method: 'GET',
					headers: {
						accept: 'application/json, text/plain, */*',
						authorization: authToken,
						'content-type': 'application/json'
					}
				}).then(response => {
					if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
					return response.json();
				}).then(dataset => {
					resolve({
						datasetId: dataset.datasetId,
						datasetWorkspaceId: dataset.datasetWorkspaceId
					});
				});
			});

			let widgetDates = await new Promise(function(resolve, reject) {
				fetch(`${href}/dashboard-service/api/workspaces/${datasetWorkspaceId}/dashboards/${dashboardId}/widgets/${widget.guid}/data`, {
					method: 'POST',
					headers: {
						accept: '*/*',
						authorization: authToken,
						'content-type': 'application/json'
					},
					body: JSON.stringify({
						DataQuery: {
							columns: [{ dataColumn: { type: 0, dataRoleName: '', tableName: `${widget.tableName}`, name: `${widget.columnName}`, summarizeBy: 2 }, sort: { sortIndex: 0, direction: 0 } }],
							filters: [],
							links: [],
							take: widget.limit,
							datasetId: datasetId,
							workspaceId: datasetWorkspaceId
						}
					})
				}).then(response => {
					if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
						return response.json();
				}).then(dates => {
					const data = dates.dataFrame.primaryData.items.reduce((r, d) => {
						if (r.d.length && moment(...d.values).diff(r.p, 'days') == 1) { r.d.splice(-1, 1, `${r.d.at(-1).split(':')[0]}:${moment(...d.values).format('YYYY-MM-DD')}`) }
						else { r.d.push(moment(...d.values).format('YYYY-MM-DD')) }
						r.p = moment(...d.values);
						return r;
					}, { p: null, d: [] }).d;

					resolve(data);
				});
			});

			return widgetDates;
		}

		return fetchData({
			href: window.origin,
			workspaceId: window.location.search.match(/(?<=workspaceId\=)[\w\d\-]+/g)[0],
			dashboardId: window.location.search.match(/(?<=dashboardGuid\=)[\w\d\-]+/g)[0],
			widget: {
				guid: that.widgetId,
				tableName: widget.widgetState.dataSettings.columns[0].tableName,
				columnName: widget.widgetState.dataSettings.columns[0].name,
				limit: parseInt(widget.w.general.limitDatabaseDates ?? 10000)
			}
		});
	}
}

(function($){
	function initCalendarRenderer() {
		$('.va-widget.va-widget--calendar').each(function() {
			new DashboardCalendarRenderer($(this));
		});
	}

	$.fn.isDashboardCalendarRenderer = function($target) {
		let $this = (typeof $target !== "undefined") ? $target : this;
		let $datepicker = $this.find('.datepicker-here');

		return (typeof $datepicker.data('DashboardCalendarRenderer') !== "undefined");
	};

	jQuery(document).ready(function() {
		if (typeof visApi === "function") {
			let hash = document.lib.getRandomHash(16);

			visApi().onAllWidgetsLoadedListener({ guid: 'calendar-' + hash }, function() {
				if ($('.va-widget.va-widget--calendar').length) {
					initCalendarRenderer();
				}
			});
		} else {
			if ($('.va-widget.va-widget--calendar').length) {
				initCalendarRenderer();
			}
		}
	});
}(jQuery));
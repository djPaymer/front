const visApi = function() {
	return {
		/*
		 * Устанавливает выбранные даты в виджете Фильтр по датам.
		 * widgetGuid: string - guid виджета, на котором хотим установить фильтр.
		 * values: Date[][] - массив дат, которые нужно установить в фильтр по датам.
		 */
		setDateFilterSelectedValues: function(widgetGuid, values) {
			let strValues = values.map(date => moment(date).format('DD.MM.YYYY')).join(' - ');
			$(`#${widgetGuid} .va-date-filter`).val(strValues);
		},
		/*
		 * Возвращает объект виджета на выбранном лист.
		 * widgetGuid: string - guid виджета, который нужно получить.
		 */
		getWidgetByGuid: function(widgetGuid) {
			let $result = {};

			const regex = {
				calendar: '^(?=.*calendar-vendor-visiology).*$'
			};

			if (widgetGuid.match(regex.calendar)) {
				$result = {
					widgetState: {
						range: (($(`#${widgetGuid}`).attr('data-range') ?? 'false') === 'true'),
						dateAvailableFrom: ($(`#${widgetGuid}`).attr('data-available-from') ?? null),
						dateAvailableTo: ($(`#${widgetGuid}`).attr('data-available-to') ?? null)
					},
					w: {
						general: {
							disableAllDates: (($(`#${widgetGuid}`).attr('data-disable-all-dates') ?? 'false') === 'true'),
							disableDates: JSON.parse(($(`#${widgetGuid}`).attr('data-disable-dates') ?? '[]')),
							enableDates: JSON.parse(($(`#${widgetGuid}`).attr('data-enable-dates') ?? '[]')),
							presetsAll: (($(`#${widgetGuid}`).attr('data-presets-all') ?? 'false') === 'true'),
							presets: JSON.parse(($(`#${widgetGuid}`).attr('data-presets') ?? '[]'))
						},
						data: {
							minDate: null,
							maxDate: null
						}
					}
				};
			}

			if ($(`#va-widget-error-${widgetGuid}`).length) {
				$result = {
					buildWithoutData: function() {
						return false;
					},
					_canLoadWithCurrentColumns: function() {
						return (widgetGuid === '9824bebc77b7482e8f5b5a8b530e8e0c') ? false : true;
					},
					_hasWidgetDataSettings: function() {
						return true;
					},
					_widgetDataIsEmpty: function() {
						return (widgetGuid === '3fbd78a7dabe4bcc98708908f974319b') ? true : false;
					}
				};
			}

			switch (widgetGuid) {
				case 'tab-pane-43714a41bb614b7495a83d212d0af4fc-widget':
					$result = {
						w: {"general":{"renderTo":"content-tab-pane-43714a41bb614b7495a83d212d0af4fc-widget-tab-pane-43714a41bb614b7495a83d212d0af4fc-widget-0","type":"UserWidget","drillPath":[]},"colors":["rgba(40, 238, 150, 1)","rgba(255, 217, 0, 1)","rgba(255, 70, 69, 1)","rgba(181, 181, 181, 1)","rgba(60, 146, 255, 1)","rgba(100, 229, 114, 1)","rgba(255, 150, 85, 1)","rgba(255, 242, 99, 1)","rgba(106, 249, 196, 1)","rgba(145, 232, 225, 1)"],"data":{"primaryData":{"keys":["root"],"values":[],"items":[],"metadata":[],"cols":[]},"secondaryData":null},"props":{"msDataTemplate":{"МНО ОМСУ процент достижения":null},"msColumns":{"keys":["ОМСУ"],"values":["МНО ОМСУ процент достижения"]},"msTemplatePath":"/admin/portal/assets/config/widget-cube-map/scheme-krsk-omsu.json","msTemplateClass":"omsu","msNamingKey":null,"msLegendItems":{"max":{"title":"более 80%","color":"#14ae5c","col":"МНО ОМСУ процент достижения","operator":">","value":80,"min":null,"max":null},"avg":{"title":"от 51% до 80%","color":"#e59708","col":"МНО ОМСУ процент достижения","operator":"<|<=|==|!=|>=|>","value":null,"min":51,"max":80},"min":{"title":"менее 51%","color":"#ce3434","col":"МНО ОМСУ процент достижения","operator":"<","value":51,"min":null,"max":null}},"msTemplateCustomMap":true,"msTemplateCustomPath":"/admin/portal/assets/config/widget-cube-map","msTemplateIokkMap":false,"msTemplateOmsu61Map":false,"msDisplayColumnName":"МНО ОМСУ процент достижения","msDisplayTooltip":true,"msHeaderTooltipShow":false,"msHeaderTooltipContent":"","msNamingFull":false,"msNamingAdm":false,"msNamingUsePostfix":false,"msNamingPostfix":"","msLegendCaptionShow":true,"msLegendCaptionText":"Обеспеченность","msLegendHiddenTitle":false,"msLegendShowCount":false,"msLegendMinimize":true,"msLegendGradient":false,"msLegendGradientMin":"rgb(20,174,92)","msLegendGradientMax":"rgb(206,52,52)","msLegendGradientUseThirdColor":false,"msLegendGradientCenter":"rgb(229,151,8)","msBaseItemColorUse":false,"msBaseItemColor":"rgb(48,51,61)","msDataMaxValueDisplayColumn":591.4799999999999,"msSelectDataByCubeLegend":true},"maper":{}}
					};

					$result.w.data.primaryData.items = [{"keys":["\u0410\u0431\u0430\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[54.16999999999999],"items":[],"metadata":[{"columnName":"\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f","displayName":"\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f","tableName":"\u0422\u041a\u041e \u041e\u0431\u0449\u0438\u0439","dataType":"Double","columnType":0,"min":null,"max":null}],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0410\u0431\u0430\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["54,16999999999999"]},{"keys":["\u0410\u0447\u0438\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[95.09999999999997],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0410\u0447\u0438\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["95,09999999999997"]},{"keys":["\u0411\u0430\u043b\u0430\u0445\u0442\u0438\u043d\u0441\u043a\u043e-\u041d\u043e\u0432\u043e\u0441\u0435\u043b\u043e\u0432\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[33.649999999999984],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0411\u0430\u043b\u0430\u0445\u0442\u0438\u043d\u0441\u043a\u043e-\u041d\u043e\u0432\u043e\u0441\u0435\u043b\u043e\u0432\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["33,649999999999984"]},{"keys":["\u0411\u0438\u0440\u0438\u043b\u044e\u0441\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[103.28000000000002],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0411\u0438\u0440\u0438\u043b\u044e\u0441\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["103,28000000000002"]},{"keys":["\u0411\u043e\u0433\u043e\u0442\u043e\u043b\u044c\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[19.930000000000003],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0411\u043e\u0433\u043e\u0442\u043e\u043b\u044c\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["19,930000000000003"]},{"keys":["\u0411\u043e\u0433\u0443\u0447\u0430\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[12.090000000000002],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0411\u043e\u0433\u0443\u0447\u0430\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["12,090000000000002"]},{"keys":["\u0411\u043e\u043b\u044c\u0448\u0435\u043c\u0443\u0440\u0442\u0438\u043d\u0441\u043a\u043e-\u0421\u0443\u0445\u043e\u0431\u0443\u0437\u0438\u043c\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[7.079999999999999],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0411\u043e\u043b\u044c\u0448\u0435\u043c\u0443\u0440\u0442\u0438\u043d\u0441\u043a\u043e-\u0421\u0443\u0445\u043e\u0431\u0443\u0437\u0438\u043c\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["7,079999999999999"]},{"keys":["\u0414\u0437\u0435\u0440\u0436\u0438\u043d\u0441\u043a\u043e-\u0422\u0430\u0441\u0435\u0435\u0432\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[94.72000000000001],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0414\u0437\u0435\u0440\u0436\u0438\u043d\u0441\u043a\u043e-\u0422\u0430\u0441\u0435\u0435\u0432\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["94,72000000000001"]},{"keys":["\u0415\u043c\u0435\u043b\u044c\u044f\u043d\u043e\u0432\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[49.45],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0415\u043c\u0435\u043b\u044c\u044f\u043d\u043e\u0432\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["49,45"]},{"keys":["\u0415\u043d\u0438\u0441\u0435\u0439\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[111.65000000000005],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0415\u043d\u0438\u0441\u0435\u0439\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["111,65000000000005"]},{"keys":["\u0415\u0440\u043c\u0430\u043a\u043e\u0432\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[11.360000000000001],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0415\u0440\u043c\u0430\u043a\u043e\u0432\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["11,360000000000001"]},{"keys":["\u0418\u0434\u0440\u0438\u043d\u0441\u043a\u043e-\u041a\u0440\u0430\u0441\u043d\u043e\u0442\u0443\u0440\u0430\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[226.94000000000003],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0418\u0434\u0440\u0438\u043d\u0441\u043a\u043e-\u041a\u0440\u0430\u0441\u043d\u043e\u0442\u0443\u0440\u0430\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["226,94000000000003"]},{"keys":["\u0418\u043b\u0430\u043d\u0441\u043a\u043e-\u041d\u0438\u0436\u043d\u0435\u0438\u043d\u0433\u0430\u0448\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[317.22999999999973],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0418\u043b\u0430\u043d\u0441\u043a\u043e-\u041d\u0438\u0436\u043d\u0435\u0438\u043d\u0433\u0430\u0448\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["317,22999999999973"]},{"keys":["\u0418\u0440\u0431\u0435\u0439\u0441\u043a\u043e-\u0421\u0430\u044f\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[48.44000000000001],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0418\u0440\u0431\u0435\u0439\u0441\u043a\u043e-\u0421\u0430\u044f\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["48,44000000000001"]},{"keys":["\u041a\u0430\u0437\u0430\u0447\u0438\u043d\u0441\u043a\u043e-\u041f\u0438\u0440\u043e\u0432\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[3.3299999999999987],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u041a\u0430\u0437\u0430\u0447\u0438\u043d\u0441\u043a\u043e-\u041f\u0438\u0440\u043e\u0432\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["3,3299999999999987"]},{"keys":["\u041a\u0430\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[131.31999999999996],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u041a\u0430\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["131,31999999999996"]},{"keys":["\u041a\u0430\u0440\u0430\u0442\u0443\u0437\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[49.11000000000001],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u041a\u0430\u0440\u0430\u0442\u0443\u0437\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["49,11000000000001"]},{"keys":["\u041a\u0435\u0436\u0435\u043c\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[41.67],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u041a\u0435\u0436\u0435\u043c\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["41,67"]},{"keys":["\u041a\u043e\u0437\u0443\u043b\u044c\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[79.63],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u041a\u043e\u0437\u0443\u043b\u044c\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["79,63"]},{"keys":["\u041a\u0443\u0440\u0430\u0433\u0438\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[13.960000000000004],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u041a\u0443\u0440\u0430\u0433\u0438\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["13,960000000000004"]},{"keys":["\u041c\u0430\u043d\u0441\u043a\u043e-\u0423\u044f\u0440\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[152.51999999999998],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u041c\u0430\u043d\u0441\u043a\u043e-\u0423\u044f\u0440\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["152,51999999999998"]},{"keys":["\u041c\u0438\u043d\u0443\u0441\u0438\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[7.12],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u041c\u0438\u043d\u0443\u0441\u0438\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["7,12"]},{"keys":["\u041c\u043e\u0442\u044b\u0433\u0438\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[62.11],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u041c\u043e\u0442\u044b\u0433\u0438\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["62,11"]},{"keys":["\u041d\u0430\u0437\u0430\u0440\u043e\u0432\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[22.57],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u041d\u0430\u0437\u0430\u0440\u043e\u0432\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["22,57"]},{"keys":["\u0420\u044b\u0431\u0438\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[134.69000000000003],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0420\u044b\u0431\u0438\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["134,69000000000003"]},{"keys":["\u0421\u0435\u0432\u0435\u0440\u043e-\u0415\u043d\u0438\u0441\u0435\u0439\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[87.04],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0421\u0435\u0432\u0435\u0440\u043e-\u0415\u043d\u0438\u0441\u0435\u0439\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["87,04"]},{"keys":["\u0421\u043e\u0441\u043d\u043e\u0432\u043e\u0431\u043e\u0440\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[2.5800000000000005],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0421\u043e\u0441\u043d\u043e\u0432\u043e\u0431\u043e\u0440\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["2,5800000000000005"]},{"keys":["\u0422\u0430\u0439\u043c\u044b\u0440\u0441\u043a\u0438\u0439 \u0414\u043e\u043b\u0433\u0430\u043d\u043e-\u041d\u0435\u043d\u0435\u0446\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[44.16],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0422\u0430\u0439\u043c\u044b\u0440\u0441\u043a\u0438\u0439 \u0414\u043e\u043b\u0433\u0430\u043d\u043e-\u041d\u0435\u043d\u0435\u0446\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["44,16"]},{"keys":["\u0422\u0443\u0440\u0443\u0445\u0430\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[0],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0422\u0443\u0440\u0443\u0445\u0430\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["0"]},{"keys":["\u0423\u0436\u0443\u0440\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[591.4799999999999],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0423\u0436\u0443\u0440\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["591,4799999999999"]},{"keys":["\u0428\u0430\u0440\u044b\u043f\u043e\u0432\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[13.400000000000004],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0428\u0430\u0440\u044b\u043f\u043e\u0432\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["13,400000000000004"]},{"keys":["\u0428\u0443\u0448\u0435\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[56.31000000000001],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0428\u0443\u0448\u0435\u043d\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["56,31000000000001"]},{"keys":["\u042d\u0432\u0435\u043d\u043a\u0438\u0439\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"values":[83.44],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u042d\u0432\u0435\u043d\u043a\u0438\u0439\u0441\u043a\u0438\u0439 \u043c\u0443\u043d\u0438\u0446\u0438\u043f\u0430\u043b\u044c\u043d\u044b\u0439 \u043e\u043a\u0440\u0443\u0433"],"formattedValues":["83,44"]},{"keys":["\u0433\u043e\u0440\u043e\u0434\u0441\u043a\u043e\u0439 \u043e\u043a\u0440\u0443\u0433 \u0417\u0410\u0422\u041e \u0433\u043e\u0440\u043e\u0434 \u0416\u0435\u043b\u0435\u0437\u043d\u043e\u0433\u043e\u0440\u0441\u043a"],"values":[44.29999999999999],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0433\u043e\u0440\u043e\u0434\u0441\u043a\u043e\u0439 \u043e\u043a\u0440\u0443\u0433 \u0417\u0410\u0422\u041e \u0433\u043e\u0440\u043e\u0434 \u0416\u0435\u043b\u0435\u0437\u043d\u043e\u0433\u043e\u0440\u0441\u043a"],"formattedValues":["44,29999999999999"]},{"keys":["\u0433\u043e\u0440\u043e\u0434\u0441\u043a\u043e\u0439 \u043e\u043a\u0440\u0443\u0433 \u0417\u0410\u0422\u041e \u0433\u043e\u0440\u043e\u0434 \u0417\u0435\u043b\u0435\u043d\u043e\u0433\u043e\u0440\u0441\u043a"],"values":[430.43],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0433\u043e\u0440\u043e\u0434\u0441\u043a\u043e\u0439 \u043e\u043a\u0440\u0443\u0433 \u0417\u0410\u0422\u041e \u0433\u043e\u0440\u043e\u0434 \u0417\u0435\u043b\u0435\u043d\u043e\u0433\u043e\u0440\u0441\u043a"],"formattedValues":["430,43"]},{"keys":["\u0433\u043e\u0440\u043e\u0434\u0441\u043a\u043e\u0439 \u043e\u043a\u0440\u0443\u0433 \u0417\u0410\u0422\u041e \u043f\u043e\u0441\u0435\u043b\u043e\u043a \u0421\u043e\u043b\u043d\u0435\u0447\u043d\u044b\u0439"],"values":[107.14],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0433\u043e\u0440\u043e\u0434\u0441\u043a\u043e\u0439 \u043e\u043a\u0440\u0443\u0433 \u0417\u0410\u0422\u041e \u043f\u043e\u0441\u0435\u043b\u043e\u043a \u0421\u043e\u043b\u043d\u0435\u0447\u043d\u044b\u0439"],"formattedValues":["107,14"]},{"keys":["\u0433\u043e\u0440\u043e\u0434\u0441\u043a\u043e\u0439 \u043e\u043a\u0440\u0443\u0433 \u0433\u043e\u0440\u043e\u0434 \u0414\u0438\u0432\u043d\u043e\u0433\u043e\u0440\u0441\u043a"],"values":[75.83],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0433\u043e\u0440\u043e\u0434\u0441\u043a\u043e\u0439 \u043e\u043a\u0440\u0443\u0433 \u0433\u043e\u0440\u043e\u0434 \u0414\u0438\u0432\u043d\u043e\u0433\u043e\u0440\u0441\u043a"],"formattedValues":["75,83"]},{"keys":["\u0433\u043e\u0440\u043e\u0434\u0441\u043a\u043e\u0439 \u043e\u043a\u0440\u0443\u0433 \u0433\u043e\u0440\u043e\u0434 \u041a\u0440\u0430\u0441\u043d\u043e\u044f\u0440\u0441\u043a"],"values":[51.59],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0433\u043e\u0440\u043e\u0434\u0441\u043a\u043e\u0439 \u043e\u043a\u0440\u0443\u0433 \u0433\u043e\u0440\u043e\u0434 \u041a\u0440\u0430\u0441\u043d\u043e\u044f\u0440\u0441\u043a"],"formattedValues":["51,59"]},{"keys":["\u0433\u043e\u0440\u043e\u0434\u0441\u043a\u043e\u0439 \u043e\u043a\u0440\u0443\u0433 \u0433\u043e\u0440\u043e\u0434 \u041d\u043e\u0440\u0438\u043b\u044c\u0441\u043a"],"values":[181.32],"items":[],"metadata":[],"cols":["\u041e\u041c\u0421\u0423","\u041c\u041d\u041e \u041e\u041c\u0421\u0423 \u043f\u0440\u043e\u0446\u0435\u043d\u0442 \u0434\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f"],"formattedKeys":["\u0433\u043e\u0440\u043e\u0434\u0441\u043a\u043e\u0439 \u043e\u043a\u0440\u0443\u0433 \u0433\u043e\u0440\u043e\u0434 \u041d\u043e\u0440\u0438\u043b\u044c\u0441\u043a"],"formattedValues":["181,32"]}];
					$result.w.data.primaryData.items.lastItem = $result.w.data.primaryData.items[$result.w.data.primaryData.items.length - 1];

					$result.widgetCode = `
						w.props.msCellItemData = function({ value = null, data = null }) {
							return value.toFixed(0) + '%';
						};

						w.props.msGetBodyItemTooltip = function({ map = null, data = null, column = null }) {
							return ($('<div/>', {
								html: [
									$('<div/>', {
										class: 'map__tooltip__header',
										html: data.templates['name']
									}),
									$('<div/>', {
										class: 'map__tooltip__body',
										html: [
											$('<span/>', {
												class: 'map__tooltip--series-name',
												text: 'Процент достижения:'
											}),
											$('<span/>', {
												text: data[column].toFixed(0) + '%'
											})
										]
									})
								]
							}).get(0).outerHTML);
						};

						w.props.msClick = function($target) {
							if ($target.data('templates').name === 'г. Красноярск') {
								// document.lib.showTab(e);
								$('#tab-source-f2d3a9a5450e4f2fbfd6ca611c05526a').trigger('click');
							}
						};

						w.props.msClickLegend = function($target) {
							console.log('- w.props.msClickLegend =', $target.data());
						};

						/* Задается в "Пользовательские свойства > Расширенные свойства JSON", ключ "updateScheme" */
						w.props.updateScheme = [
							{
								"area": "1 / 4",
								"update": {
									"templates": {
										"otherNames": [
											"городской округ город Норильск"
										]
									}
								}
							},
							{
								"area": "6 / 3",
								"update": {
									"templates": {
										"otherNames": [
											"городской округ город Дивногорск"
										]
									}
								}
							},
							{
								"area": "6 / 4",
								"update": {
									"templates": {
										"otherNames": [
											"городской округ город Красноярск"
										]
									}
								}
							},
							{
								"area": "6 / 5",
								"update": {
									"templates": {
										"otherNames": [
											"городской округ ЗАТО город Железногорск"
										]
									}
								}
							},
							{
								"area": "6 / 6",
								"update": {
									"templates": {
										"otherNames": [
											"городской округ ЗАТО город Зеленогорск"
										]
									}
								}
							},
							{
								"area": "7 / 3",
								"update": {
									"templates": {
										"otherNames": [
											"городской округ ЗАТО поселок Солнечный"
										]
									}
								}
							}
						];

						$('#' + w.general.renderTo).dashboardCubeMapRender(
							'create', {
								dataSource: (w.dataSource ?? w.data.primaryData.items),
								general: w.general,
								options: w.props
							}
						);
					`;
				break;
				case 'tab-pane-f2d3a9a5450e4f2fbfd6ca611c05526a-widget':
					$result = {
						w: {"general":{"renderTo":"content-tab-pane-f2d3a9a5450e4f2fbfd6ca611c05526a-widget-tab-pane-f2d3a9a5450e4f2fbfd6ca611c05526a-widget-1","type":"UserWidget","drillPath":[],"animation":true},"colors":["rgba(40, 238, 150, 1)","rgba(255, 217, 0, 1)","rgba(255, 70, 69, 1)","rgba(181, 181, 181, 1)","rgba(60, 146, 255, 1)","rgba(100, 229, 114, 1)","rgba(255, 150, 85, 1)","rgba(255, 242, 99, 1)","rgba(106, 249, 196, 1)","rgba(145, 232, 225, 1)"],"data":{"primaryData":{"keys":["root"],"values":[],"items":[],"metadata":[],"cols":[]},"secondaryData":null},"props":{"msTemplateCustomMap":true,"msTemplateCustomPath":"/admin/portal/resolution-779/scheme-krsk-779.json","msTemplateIokkMap":false,"msTemplateOmsu61Map":false,"msDisplayColumnName":"","msDisplayTooltip":true,"msHeaderTooltipShow":false,"msHeaderTooltipContent":"","msNamingFull":false,"msNamingAdm":false,"msNamingUsePostfix":false,"msNamingPostfix":"Красноярского края","msLegendHiddenTitle":false,"msLegendShowCount":false,"msLegendMinimize":true,"msLegendGradient":false,"msLegendGradientMin":"rgb(20,174,92)","msLegendGradientMax":"rgb(206,52,52)","msLegendTextMin":"MIN","msLegendTextMax":"MAX","msLegendGradientUseThirdColor":false,"msLegendGradientCenter":"rgb(229,151,8)","msBaseItemColorUse":false,"msBaseItemColor":"rgb(48,51,61)","msSelectDataByCubeLegend":true,"msSelectDataByMapCell":true,"msSelectDataByMapCellWithActiveCell":true,"msLegendItems":{"max":{"title":"Произведена замена менее 50% котлов","color":"#ce3434","col":"Процент замены","operator":"<","value":0.5,"min":null,"max":null,"id":0},"avg":{"title":"Произведена замена менее от 50% до 80% котлов","color":"#e59708","col":"Процент замены","operator":"<|<=|==|!=|>=|>","value":null,"min":0.5,"max":0.8,"id":0},"min":{"title":"Произведена замена более 80% котлов","color":"#14ae5c","col":"Процент замены","operator":">","value":0.8,"min":null,"max":null,"id":0},"null":{"title":"Данные остутствуют","color":"var(--dashboard-theme-widget-second)","col":"Процент замены","operator":"=","value":0,"min":null,"max":null,"id":0}}}}
					};

					$result.w.data.primaryData.items = [{"keys":["Емельяновский"],"values":[0.5],"items":[],"metadata":[{"columnName":"Процент замены","displayName":"Процент замены","tableName":"Постановление 779п","dataType":"Double","columnType":1,"min":null,"max":null}],"cols":["Район НП","Процент замены"],"formattedKeys":["Емельяновский"],"formattedValues":["50,0 %"]},{"keys":["Железнодорожный"],"values":[1],"items":[],"metadata":[],"cols":["Район НП","Процент замены"],"formattedKeys":["Железнодорожный"],"formattedValues":["100,0 %"]},{"keys":["Кировский"],"values":[0.6666666666666666],"items":[],"metadata":[],"cols":["Район НП","Процент замены"],"formattedKeys":["Кировский"],"formattedValues":["66,7 %"]},{"keys":["Ленинский"],"values":[0.75],"items":[],"metadata":[],"cols":["Район НП","Процент замены"],"formattedKeys":["Ленинский"],"formattedValues":["75,0 %"]},{"keys":["Октябрьский"],"values":[0.7083333333333334],"items":[],"metadata":[],"cols":["Район НП","Процент замены"],"formattedKeys":["Октябрьский"],"formattedValues":["70,8 %"]},{"keys":["Свердловский"],"values":[0.375],"items":[],"metadata":[],"cols":["Район НП","Процент замены"],"formattedKeys":["Свердловский"],"formattedValues":["37,5 %"]},{"keys":["Советский"],"values":[0.631578947368421],"items":[],"metadata":[],"cols":["Район НП","Процент замены"],"formattedKeys":["Советский"],"formattedValues":["63,2 %"]},{"keys":["Солонцы"],"values":[1],"items":[],"metadata":[],"cols":["Район НП","Процент замены"],"formattedKeys":["Солонцы"],"formattedValues":["100,0 %"]},{"keys":["Центральный"],"values":[0.9090909090909091],"items":[],"metadata":[],"cols":["Район НП","Процент замены"],"formattedKeys":["Центральный"],"formattedValues":["90,9 %"]}];
					$result.w.data.primaryData.items.lastItem = $result.w.data.primaryData.items[$result.w.data.primaryData.items.length - 1];

					$result.widgetCode = `
						w.props.msGetBodyItemTooltip = function({ map = null, data = null, column = null }) {
							console.log(data)
							let r = data['Процент замены'].values !== null ? data['Процент замены'].values : '-';
							return ($('<div/>', {
								html: [
									$('<div/>', {
										class: 'map__tooltip__header',
										html: data['Район НП']
									}),
									$('<div/>', {
										class: 'map__tooltip__body tooltip-inner--expanded',
										html: [
											$('<table/>', {
												css: { width: '100%' },
												class: 'text-sm-start',
												html: [
													$('<tr/>', { html: [
														$('<td/>', { html: [
															$('<b/>', { text: 'Процент замененных: ' })
														] }),
														$('<td/>', { html: [
															$('<b/>', { text: (Math.round(r*10)/10) + '%' })
														] })
													] })
												]
											})
										]
									})
								]
							}).get(0).outerHTML);
						};

						$('#' + w.general.renderTo).dashboardCubeMapRender(
							'create', {
								dataSource: (w.dataSource ?? w.data.primaryData.items),
								general: w.general,
								options: w.props
							}
						);
					`;
				break;
				case '3a17eb519938452bb7526c8b2f90345c':
					// Filter in KNP map (leaflet)
					$result = {
						w: {
							"data": {
								"data": [
									{"id": "АЗС","text": "АЗС","lazyLoading": false},
									{"id": "Нефтебаза","text": "Нефтебаза","lazyLoading": false}
								],
								"selected": [
									{"text": "АЗС","id": "АЗС","selected": true,"semiSelected": false}
								]
							}
						}
					};
				break;
			}

			return $result;
		},
		/*
		 * Подписка на загрузку виджета.
		 * guid: string - произвольный guid подписываемого события.
		 * handler: Function() => void - функция обратной связи, которая вызывается после загрузки всех виджетов.
		 */
		onAllWidgetsLoadedListener: function({ guid }, handler) {
			if (handler !== null && typeof handler === "function") {
				handler();
			}

			return true;
		},
		/*
		 * Возвращает полную информацию о дашборде, включая его структуру и настройки отображения.
		 */
		getDashboard: function() {
			return {
				guid: 'feb4703ab51a404d990f22a7cdc32fac',
				sheets: [
					{ guid: '15f714d5fed44567a20aaa2261c17fde', name: 'АЗС' },
					{ guid: '8ef46a4312964d7ebc4cb9802a054129', name: 'Топливо' },
					{ guid: 'a95c62919f034f12ac549c35ce6dad79', name: 'Перечень АЗС' }
				]
			};
		},
		/*
		 * Подписка на изменение выбранных фильтров у виджета.
		 * guid: string - произвольный guid подписываемого события. Используется, чтобы в памяти не накапливались подписки.
		 * widgetGuid: string - guid виджета, на изменение выбранных значений (фильтров) которого нужно подписаться.
		 * handler: Function() => void - функция обратной связи, которая вызывается при изменении выбранных значений (фильтров) на виджете.
		 */
		onSelectedValuesChangedListener: function({ guid, widgetGuid }, handler) {
			if (handler !== null && typeof handler === "function") {
				handler();
			}

			return true;
		},
		/*
		 * Возвращает выбранные значения (фильтры) на виджете.
		 */
		getSelectedValues: function(widgetGuid) {
			let $result = [];

			switch (widgetGuid) {
				case '3a17eb519938452bb7526c8b2f90345c':
					// Filter in KNP map (leaflet)
					$result = [["АЗС"]];
				break;
			}

			return $result;
		}
	}
}
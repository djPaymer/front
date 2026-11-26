class DashboardCubeMapBase {
	fnSelectLegend({ map = null, legendKey = '' }) {
		if (map !== null && legendKey !== '' && (map.options.msSelectDataByCubeLegend ?? true)) {
			map.$mapBody.find('.map__body__item--active').removeClass('map__body__item--active');
			map.$mapLegend.find('.map__legend__item--active').removeClass('map__legend__item--active');

			if (Object.keys(map.options.msLegendItems).includes(`${legendKey}`)) {
				if (map.$mapContainer.has('[data-active]')) {
					if (map.$mapContainer.attr('data-active') !== `legend-${legendKey}`) {
						// Изменение выбранного элемента легенды
						map.$mapContainer.attr('data-active', `legend-${legendKey}`);
						map.$mapBody.find(`[data-legend-key="${legendKey}"]`).addClass('map__body__item--active');
						map.$mapLegend.find(`[data-legend-key="${legendKey}"]`).addClass('map__legend__item--active');
					} else {
						// Снятие выбора легенды
						map.$mapContainer.attr('data-active', null);
					}
				} else {
					// Первая установка выбора легенды
					map.$mapContainer.attr('data-active', `legend-${legendKey}`);
					map.$mapBody.find(`[data-legend-key="${legendKey}"]`).addClass('map__body__item--active');
					map.$mapLegend.find(`[data-legend-key="${legendKey}"]`).addClass('map__legend__item--active');
				}
			} else {
				// Снятие выбора легенды
				map.$mapContainer.attr('data-active', null);
			}
		}
	}

	fnSelectCell({ map = null, cellName = '' }) {
		if (map !== null && cellName !== '' && (map.options.msSelectDataByMapCell ?? false)) {
			map.$mapBody.find('.map__body__item--active').removeClass('map__body__item--active');
			map.$mapLegend.find('.map__legend__item--active').removeClass('map__legend__item--active');

			let cellData = map.scheme.find(item => Object.values(item.templates).includes(cellName) || Object.values(item.templates.otherNames).includes(cellName));

			if (typeof cellData !== "undefined" && cellData.hasOwnProperty('area')) {
				if (map.$mapContainer.has('[data-active]')) {
					if (map.$mapContainer.attr('data-active') !== `cell[${cellData.area}]`) {
						// Изменение выбранного объекта карты
						map.$mapContainer.attr('data-active', `cell[${cellData.area}]`);
						map.$mapBody.find(`[data-area="${cellData.area}"]`).addClass('map__body__item--active');

						if (map.options.msSelectDataByMapCellWithActiveCell ?? false) {
							map.$mapContainer.attr('data-active-cell', 'true');
						}
					} else {
						// Снятие выбора объекта карты
						map.$mapContainer.attr('data-active', null);

						if (map.options.msSelectDataByMapCellWithActiveCell ?? false) {
							map.$mapContainer.attr('data-active-cell', null);
						}
					}
				} else {
					// Первая установка выбора объекта карты
					map.$mapContainer.attr('data-active', `cell[${cellData.area}]`);
					map.$mapBody.find(`[data-area="${cellData.area}"]`).addClass('map__body__item--active');

					if (map.options.msSelectDataByMapCellWithActiveCell ?? false) {
						map.$mapContainer.attr('data-active-cell', 'true');
					}
				}
			} else {
				// Снятие выбора объекта карты
				map.$mapContainer.attr('data-active', null);

				if (map.options.msSelectDataByMapCellWithActiveCell ?? false) {
					map.$mapContainer.attr('data-active-cell', null);
				}
			}
		}
	}
}

class DashboardCubeMapCreator extends DashboardCubeMapBase {
	constructor(map, scheme) {
		super();

		this.containerHash = document.lib.getRandomHash(32);
		this.$container = map.$container;
		this.$widget = map.$widget;
		this.callbacks = map.callbacks;
		this.updateScheme = map.updateScheme;
		this.dataSource = map.dataSource;
		this.fn = map.fn;
		this.options = map.options;
		this.scheme = scheme;
		this.widgetGuid = map.$container.attr('id');
		this.style = `
			/* Стили для виджета "Кубическая карта" */`;

		if (Array.isArray(this.updateScheme) && this.updateScheme.length) {
			this.scheme = this.#updateScheme({
				'scheme': this.scheme,
				'update': this.updateScheme
			});
		}

		this.#render();

		return this;
	}

	#addStyles() {
		let head = document.head || document.getElementsByTagName('head')[0],
			style = document.createElement('style');

		style.id = `styleId-${this.widgetGuid}`;
		head.appendChild(style);

		style.type = 'text/css';
		if (style.styleSheet) {
			style.styleSheet.cssText = this.style;
		} else {
			style.appendChild(document.createTextNode(this.style));
		}
	}

	#initTooltips() {
		let $isolationParent = (this.$widget.closest('#dashboard-isolation').length) ? $('#dashboard-isolation') : this.$widget;

		if ($.fn.isDashboardRenderer($isolationParent)) {
			$isolationParent.DashboardRenderer().initTooltips();
		}
	}

	#getGridSize() {
		return this.scheme.reduce(function(area, item) {
			return item.area.replace(/\s+/g, '').split('/').map((a, i) => Math.max(a * 1, area[i]));
		}, [0, 0]);
	}

	#getCellSize(sizeGrid) {
		let gap = parseInt(this.$mapBody.attr('data-gap'));
		let cell = {
			width: parseInt((this.$mapBody.get(0).offsetWidth + gap) / sizeGrid[1]),
			height: parseInt((this.$mapBody.get(0).offsetHeight + gap) / sizeGrid[0])
		};

		return ((cell.width < cell.height) ? (cell.width - gap) : (cell.height - gap));
	}

	#updateScheme({ scheme = [], update = [] }) {
		update.forEach(function(itemUpdate) {
			if (itemUpdate.hasOwnProperty('area') && itemUpdate.hasOwnProperty('update')) {
				let updateIndex = scheme.findIndex(item => item.area.replace(/\s+/g, '') === itemUpdate.area.replace(/\s+/g, ''));

				if (updateIndex !== -1) {
					let newItem = scheme[updateIndex];

					Object.keys(itemUpdate.update).forEach(function(key) {
						let data = itemUpdate.update[`${key}`];

						if (typeof data === "object") {
							Object.keys(data).forEach(function(keySub) {
								let dataSub = data[`${keySub}`];

								if (typeof dataSub === "object") {
									newItem[`${key}`][`${keySub}`] = [...newItem[`${key}`][`${keySub}`], ...dataSub];
								} else if (typeof dataSub === "string") {
									newItem[`${key}`][`${keySub}`] = dataSub;
								}
							});
						} else if (typeof data === "string") {
							newItem[`${key}`] = data;
						}
					});

					scheme[updateIndex] = newItem;
				}
			}
		});

		return scheme;
	}

	#renderWidgetHeader() {
		let map = this;

		if ((map.options.msHeaderTooltipShow ?? false) === true) {
			let $widgetHeader = (map.$widget.find('.va-widget-header').length) ? map.$widget.find('.va-widget-header') : undefined;

			if (typeof $widgetHeader !== "undefined" && map.options.msHeaderTooltipContent !== '') {
				let $btnTooltip = $('<button/>', {
					class: 'btn btn-icon btn-sm btn-secondary',
					attr: {
						'data-bs-toggle': 'tooltip',
						'data-bs-placement': 'bottom',
						'data-bs-html': true,
						'data-bs-sanitize': false,
						'data-bs-title': `${map.options.msHeaderTooltipContent}`
					},
					html: $('<i/>', { 'class': 'fa fa-info' })
				});

				if ($widgetHeader.siblings('.icon-group').length) {
					if (!($widgetHeader.siblings('.icon-group').find('.fa-info').length)) {
						$widgetHeader.siblings('.icon-group').append(
							$btnTooltip
						);
					}
				} else {
					$widgetHeader.after(
						$('<div/>', {
							class: 'icon-group',
							html: $btnTooltip
						})
					);
				}
			}
		}
	}

	#renderGridArea(sizeGrid) {
		let map = this;
		let gridItem = [];
		let gridItems = [];

		for (let c = 1; c <= sizeGrid[1]; c++) {
			gridItem.push(`r / ${c}`);
		}

		gridItem = gridItem.join(';');
		for (let r = 1; r <= sizeGrid[0]; r++) {
			gridItems.push(...gridItem.replace(/r/g, r).split(';'));
		}

		gridItems.forEach(item => {
			map.$mapBody.append($('<div/>', {
				class: "map__body__item map__body__item--empty",
				attr: {
					'data-area': item
				}
			}))
		});
	}

	/* Функция генерации элементов карты-схемы по шаблону */
	#renderGridDataCell($target, data) {
		let map = this;

		/* Задание цвета фона ячейки без данных (по настройке виджета) */
		let cellBackground = ((map.options.msBaseItemColorUse ?? false) === true) ? map.fn.convertColorToHex(map.options.msBaseItemColor) : '';

		$target
			.removeClass('map__body__item--empty')
			.append(`<div>${$target.data().title}</div>`);

		if (data) {
			let itemData = [];
			let cellItemData = '';

			if (map.callbacks.msItemData !== null && typeof map.callbacks.msItemData === "function") {
				/*
				 * Функция определения значения данных в ячейке карты.
				 * МОЖНО ЗАМЕНИТЬ НА w.props.msItemData({...})
				 * ключи объекта передаваемого в функцию: "map", "data"
				 */
				itemData = map.callbacks.msItemData({
					'map': map,
					'data': data
				});
			} else {
				itemData = map.options.msColumns.values.reduce((dict, key) => {
					let strValues = data.values.map(el => ((typeof el === "number") ? el.toString().replace(".", ",") : el)).join('|');

					if (data.formattedValues.join('|') === strValues) {
						dict[key] ??= data.values[map.options.msColumns.values.indexOf(key)];
					} else {
						dict[key] ??= {
							'values': data.values[map.options.msColumns.values.indexOf(key)],
							'formattedValues': data.formattedValues[map.options.msColumns.values.indexOf(key)]
						};
					}

					return dict;
				}, map.options.msColumns.keys.reduce((dict, key) => {
					dict[key] ??= data.keys[map.options.msColumns.keys.indexOf(key)];
					return dict;
				}, Object.assign({}, map.options.msDataTemplate)));
			}

			if (map.callbacks.msCellItemData !== null && typeof map.callbacks.msCellItemData === "function") {
				/*
				 * Функция переопределения выводимого значения данных в ячейке карты.
				 * МОЖНО ЗАМЕНИТЬ НА w.props.msCellItemData({...})
				 * ключи объекта передаваемого в функцию: "value", "data"
				 */
				cellItemData = map.callbacks.msCellItemData({
					'value': itemData[map.options.msDisplayColumnName],
					'data': itemData
				});
			} else {
				if (typeof itemData[map.options.msDisplayColumnName] !== "undefined") {
					if (typeof itemData[map.options.msDisplayColumnName] !== "object") {
						cellItemData = `${itemData[map.options.msDisplayColumnName].toLocaleString("ru-RU")}`;
					} else {
						cellItemData = `${itemData[map.options.msDisplayColumnName].formattedValues.toLocaleString("ru-RU")}`;
					}
				}
			}

			/* Добавить значение элемента. МОЖНО ДОБАВИТЬ ЕД.ИЗМ. ПЕРЕД </div> */
			$target.data(itemData);

			if (cellItemData.replace(/\s+/g, '') !== '') {
				$target.prepend(`<div>${cellItemData}</div>`);
			}

			if (map.options.msLegendGradient) {
				let dataValue = null;

				if (typeof itemData[map.options.msDisplayColumnName] !== "object") {
					dataValue = itemData[map.options.msDisplayColumnName];
				} else {
					dataValue = itemData[map.options.msDisplayColumnName].values;
				}

				if (dataValue !== null && map.options.msDataMaxValueDisplayColumn > 0) {
					let percentage = dataValue / map.options.msDataMaxValueDisplayColumn;
					let stoplights = ((map.options.msLegendGradientUseThirdColor ?? false) === true) ? [
						map.fn.convertColorToHex(map.options.msLegendGradientMin),
						map.fn.convertColorToHex(map.options.msLegendGradientCenter),
						map.fn.convertColorToHex(map.options.msLegendGradientMax)
					] : [
						map.fn.convertColorToHex(map.options.msLegendGradientMin),
						map.fn.convertColorToHex(map.options.msLegendGradientMax)
					];

					/* Определение цвета фона ячейки по градиенту */
					cellBackground = document.lib.colorMix(percentage, ...stoplights);
				}
			} else {
				let cellLegend = map.fn.findSeries(map, itemData);

				if (cellLegend !== null) {
					/* Задание цвета фона ячейки по легенде */
					cellBackground = map.fn.convertColorToHex(cellLegend.legendData.color);

					if (map.options.msSelectDataByCubeLegend ?? true) {
						$target.attr({
							'data-legend-key': `${cellLegend.legendKey}`
						});
					}
				}
			}

			$target.on('click', function() {
				map.fnSelectCell({
					'map': map,
					'cellName': $(this).data('templates').name
				});

				/*
				 * Добавляем обработчик КЛИКа по элементу карты.
				 * МОЖНО ЗАМЕНИТЬ НА w.props.msClick(...)
				 */
				if (map.callbacks.msClick !== null && typeof map.callbacks.msClick === "function") {
					map.callbacks.msClick($(this));
				}
			});

			if (map.options.msDisplayTooltip) {
				$target.attr({
					'data-bs-container': `#${map.$container.attr('id')}`,
					'data-bs-toggle': 'tooltip',
					'data-bs-placement': $target.data().bsPlacement,
					'data-bs-html': true,
					'data-bs-sanitize': false,
					'data-bs-title': map.fn.getBodyItemTooltip(map, $target.data(), map.options.msDisplayColumnName)
				});
			}

			if (cellBackground !== '') {
				/* CSS: Устанавливаем стили для покраски объектов карты */
				map.style += `
					.cube-map-container[id="${map.containerHash}"] .${$target.attr('class')}[data-area="${$target.attr('data-area')}"] {
						--cell-color-text: ${document.lib.getTextColor(cellBackground)};
						--cell-color-bg: ${cellBackground};
					}`;

				$target.attr({
					'data-cell': 'true'
				});
			}
		} else if ((map.options.msBaseItemColorUse ?? false) === true) {
			/* Задание цвета фона ячейки из настройки виджета */
			cellBackground = map.fn.convertColorToHex(map.options.msBaseItemColor);

			/* CSS: Устанавливаем стили для покраски объектов карты */
			map.style += `
				.cube-map-container[id="${map.containerHash}"] .${$target.attr('class')}[data-area="${$target.attr('data-area')}"] {
					--cell-color-text: ${document.lib.getTextColor(cellBackground)};
					--cell-color-bg: ${cellBackground};
				}`;
		}
	}

	/* Функция генерации легенды кубической карты */
	#renderLegend(dataLegend) {
		let map = this;

		if (map.options.msLegendMinimize) {
			map.$mapLegend.addClass('map__legend--sm');
		}

		if (map.options.msLegendGradient) {
			let gradientParams = {
				'from-text': (map.options.msLegendTextMin ?? 'MIN'),
				'to-text': (map.options.msLegendTextMax ?? 'MAX')
			};

			/* CSS: Устанавливаем стили для градиентной легенды карты */
			map.style += `
				.cube-map-container[id="${map.containerHash}"] .map__legend.map__legend--gradient .map__legend__gradient {
					--color-gradient-from: ${map.options.msLegendGradientMin};
					--color-gradient-to: ${map.options.msLegendGradientMax};
				}`;

			if ((map.options.msLegendGradientUseThirdColor ?? false) === true) {
				/* CSS: Устанавливаем стили для градиентной легенды карты */
				map.style += `
					.cube-map-container[id="${map.containerHash}"] .map__legend.map__legend--gradient .map__legend__gradient[center-color] {
						--color-gradient-center: ${map.options.msLegendGradientCenter};
					}`;
				gradientParams['center-color'] = map.options.msLegendGradientCenter;
			}

			map.$mapLegend.addClass('map__legend--gradient').append(
				$('<div/>', {
					class: 'map__legend__gradient',
					attr: gradientParams
				})
			);
		} else {
			Object.keys(dataLegend).forEach(function(key) {
				let series = dataLegend[`${key}`];

				let $itemGroup = $('<div/>', { class: `map__legend__item${((map.options.msSelectDataByCubeLegend ?? true) ? ' map__legend__item--click' : '')}` });
				let $item = $('<div/>', { class: 'map__legend__item--point', attr: { 'data-color': series.color } });
				let itemCount = map.fn.findSeriesData(map, series).length;
				let itemHtmlPostfix = ((map.options.msLegendShowCount ?? false) === true) ? ` <span>(${itemCount})</span>` : '';

				/* CSS: Устанавливаем стили для точки легенды карты */
				map.style += `
					.cube-map-container[id="${map.containerHash}"] .map__legend:not(.map__legend--gradient) .map__legend__item .map__legend__item--point[data-color="${series.color}"] {
						--color-legend-point: ${series.color};
					}`;

				if (map.options.msLegendHiddenTitle) {
					map.$mapLegend.append(
						$itemGroup.append(
							$item.attr({
								'data-bs-container': `#${map.$container.attr('id')}`,
								'data-bs-toggle': 'tooltip',
								'data-bs-placement': 'top',
								'data-bs-html': true,
								'data-bs-sanitize': false,
								'data-bs-title': `${series.title}${itemHtmlPostfix}`
							})
						)
					);
				} else {
					map.$mapLegend.append(
						$itemGroup
							.append(
								$item.data('length', itemCount)
							)
							.append(
								$('<div/>', {
									class: 'map__legend__item--title',
									html: `${series.title}${itemHtmlPostfix}`
								})
							)
					);
				}

				if (map.options.msSelectDataByCubeLegend ?? true) {
					$itemGroup.data({
						'legendKey': `${key}`,
						'legendData': series
					}).attr({ 'data-legend-key': `${key}` });

					$itemGroup.on('click', function() {
						map.fnSelectLegend({
							'map': map,
							'legendKey': $(this).data('legendKey')
						});

						/*
						* Добавляем обработчик КЛИКа по легенде карты.
						* МОЖНО ЗАМЕНИТЬ НА w.props.msClickLegend(...)
						*/
						if (map.callbacks.msClickLegend !== null && typeof map.callbacks.msClickLegend === "function") {
							map.callbacks.msClickLegend($(this));
						}
					});
				}
			});
		}

		if (map.options.msLegendCaptionShow && map.options.msLegendCaptionText !== '') {
			map.$mapLegend.prepend(
				$('<div/>', {
					class: 'map__legend__caption',
					html: `${map.options.msLegendCaptionText}`
				})
			);
		}
	}

	#render() {
		async function renderMapHtml(map, sizeGrid) {
			/* Добавляем элементы кубической карты-схемы: тело, легенда, подсказка */
			await new Promise(function(resolve, reject) {
				/* Изменяем заголовок виджета */
				map.#renderWidgetHeader();

				/* CSS: Устанавливаем стили для размера сетки карты */
				map.style += `
					.cube-map-container[id="${map.containerHash}"] .grid-template.grid-responsive {
						--map-grid-rows: ${sizeGrid[0]};
						--map-grid-cols: ${sizeGrid[1]};
					}`;

				map.$mapBody = $('<div/>', {
					class: 'map__body grid-template grid-responsive',
					attr: {
						'data-gap': '4'
					}
				});
				map.$mapLegend = $('<div/>', {
					class: 'map__legend'
				});
				map.$mapContainer = $('<div/>', {
					class: 'cube-map-container',
					id: `${map.containerHash}`,
					html: $('<div/>', {
						class: 'map',
						html: [
							map.$mapBody,
							map.$mapLegend
						]
					})
				});

				map.$container.html(map.$mapContainer);

				/* Строим легенду карты */
				map.#renderLegend(map.options.msLegendItems || []);

				resolve(200);
			});

			/* CSS: Вычисляем и устанавливаем стили для размера кубиков карты (ВАЖНО: Только после построения легенды) */
			map.style += `
				.cube-map-container[id="${map.containerHash}"] .grid-template.grid-responsive {
					--map-block-size: ${map.#getCellSize(sizeGrid)}px;
				}`;

			map.$mapBody.addClass('ready');

			/* Строим сетку карты */
			map.#renderGridArea(sizeGrid);

			/* Выводим данные на карту */
			map.scheme.forEach(item => {
				map.#renderGridDataCell(
					map.$mapBody.find(`.map__body__item[data-area="${item.area}"]`).data(item),
					map.dataSource.find(itemData => map.fn.findData(item.templates, itemData.keys[0]))
				);
			});

			/* Добавляем стили для карты */
			map.#addStyles();

			/* Инициализируем тултипы на карте */
			map.#initTooltips();
		}

		renderMapHtml(this, this.#getGridSize());
	}
}
		
class DashboardCubeMapRenderer extends DashboardCubeMapBase {
	constructor($target, props) {
		super();

		this.$container = $target;
		this.$widget = this.$container.closest('.va-widget');
		this.callbacks = {
			msItemData: (props.options.msItemData ?? null),
			msCellItemData: (props.options.msCellItemData ?? null),
			msMatchSeries: (props.options.msMatchSeries ?? null),
			msGetBodyItemTooltip: (props.options.msGetBodyItemTooltip ?? null),
			msClick: (props.options.msClick ?? null),
			msClickLegend: (props.options.msClickLegend ?? null)
		};
		this.updateScheme = (props.options.updateScheme ?? []);
		this.dataSource = (props.dataSource ?? []);
		this.fn = {
			convertColorToHex: function(color) {
				const regex = /^#(?:[0-9a-f]{3}){1,2}$/i;

				if (color.match(regex)) {
					/* "color" is hex */
					return color;
				} else if (color.match(/rgb?\S+/g)) {
					return document.lib.colorRgbToHex(
						document.lib.colorRgbStringToArray(color)
					);
				}

				return '#ffffff';
			},
			matchSeries: function(map, series, values) {
				/*
				 * Вспомогательная функция соотнесения входных данных с серией легенды.
				 * МОЖНО ЗАМЕНИТЬ НА w.props.msMatchSeries({...})
				 * ключи объекта передаваемого в функцию: "map", "series", "values"
				 */
				if (map.callbacks.msMatchSeries !== null && typeof map.callbacks.msMatchSeries === "function") {
					return map.callbacks.msMatchSeries({
						'map': map,
						'series': series,
						'values': values
					});
				} else {
					series.col ??= map.options.msDisplayColumnName;
					series.id = map.options.msColumns.values.indexOf(series.col);

					let itemData = (values[series.col] ?? values[series.id]);

					if (itemData !== null) {
						let resItemData = (typeof itemData !== "object") ? itemData : itemData.values;

						switch (series.operator) {
							case '<': return (resItemData < series.value);
							case '<=': return (resItemData <= series.value);
							case '==': return (resItemData === series.value);
							case '!=': return (resItemData != series.value);
							case '>=': return (resItemData >= series.value);
							case '>': return (resItemData > series.value);
							default: if (series.min !== null && series.max !== null) {
								let rangeOperators = series.operator.replace(/\s+/g, '').match(/\[([^)]+)\]/)?.[1] || null;

								rangeOperators = (rangeOperators !== null) ? rangeOperators.split(',') : ['>=', '<='];

								switch (rangeOperators[0]) {
									case '>': switch (rangeOperators[1]) {
										case '<': return (resItemData > series.min && resItemData < series.max);
										case '<=': return (resItemData > series.min && resItemData <= series.max);
										default: return (resItemData > series.min && resItemData <= series.max);
									}
									case '>=': switch (rangeOperators[1]) {
										case '<': return (resItemData >= series.min && resItemData < series.max);
										case '<=': return (resItemData >= series.min && resItemData <= series.max);
										default: return (resItemData >= series.min && resItemData <= series.max);
									}
								}
							} else return false;
						}
					} else return false;
				}
			},
			findData: function(templates, key) {
				/* Вспомогательная функция поиска соответсвия входных данных со справочником */
				if (key !== null) {
					return (
						Object.keys(templates).reduce((arr, key) => {
							if (!['otherNames'].includes(key)) {
								arr.push(templates[key].trim());
							}
							return arr;
						}, []).includes(key.trim()) || Object.values(templates.otherNames).map(el => el.trim()).includes(key.trim())
					);
				} else {
					return false;
				}
			},
			findSeries: function(map, values) {
				/* Функция поиска серии из заданной легенды */
				let legendIndex = Object.values(map.options.msLegendItems).findIndex(series => map.fn.matchSeries(map, series, values));

				if (legendIndex >= 0) {
					return {
						'legendKey': Object.keys(map.options.msLegendItems)[legendIndex],
						'legendData': Object.values(map.options.msLegendItems)[legendIndex]
					};
				} else {
					return null;
				}
			},
			findSeriesData: function(map, series) {
				/* Функция поиска входных данных для серии из заданной легенды */
				return map.dataSource.filter(values => map.fn.matchSeries(map, series, values.values));
			},
			getBodyItemTooltip: function(map, data, column) {
				/*
				 * Функция генерации содержимого всплывающей подсказки.
				 * МОЖНО ЗАМЕНИТЬ НА w.props.msGetBodyItemTooltip({...})
				 * ключи объекта передаваемого в функцию: "map", "data", "column"
				 */
				if (map.callbacks.msGetBodyItemTooltip !== null && typeof map.callbacks.msGetBodyItemTooltip === "function") {
					return map.callbacks.msGetBodyItemTooltip({
						'map': map,
						'data': data,
						'column': column
					});
				} else {
					let tooltipData = (typeof data[column] !== "object") ? data[column] : data[column].formattedValues;

					return `
						<div class="map__tooltip__header">
							${data.templates[map.options.msNamingKey] + map.options.msNamingPostfix}
						</div>
						<div class="map__tooltip__body">
							<span class="map__tooltip--series-name">${column}:</span>
							<span>${tooltipData.toLocaleString("ru-RU")}</span>
						</div>`;
				}
			}
		};
		this.options = {
			...{
				msDataTemplate: this.dataSource[0].metadata.map(col => col.displayName).reduce((dict, col) => {
					dict[col] ??= null;
					return dict;
				}, {}),
				msColumns: {
					keys: this.dataSource[0].cols.slice(0, this.dataSource.toReversed()[0].keys.length),
					values: this.dataSource[0].metadata.map(col => col.displayName)
				},
				msTemplatePath: (props.options.msTemplateCustomMap ? props.options.msTemplateCustomPath :
					`/admin/portal/assets/config/widget-cube-map/scheme-krsk-${props.options.msTemplateIokkMap ? 'iokk' : props.options.msTemplateOmsu61Map ? 'omsu61' : 'omsu'}.json`),
				msTemplateClass: props.options.msTemplateIokkMap ? 'iokk' : props.options.msTemplateOmsu61Map ? 'omsu omsu--61' : 'omsu',
				msNamingKey: (!props.options.msTemplateCustomMap ? (props.options.msNamingAdm ? 'adm' : 'name') + (props.options.msNamingFull ? 'Full' : '') : null),
				msLegendItems: (props.options.msLegendItems ?? null)
			}, ...props.options
		};

		this.options.msNamingPostfix = this.options.msNamingUsePostfix ? ' ' + this.options.msNamingPostfix : '';
		this.options.msDisplayColumnName = this.options.msDisplayColumnName === '' ? this.dataSource.toReversed()[0].cols[this.dataSource.toReversed()[0].keys.length] : this.options.msDisplayColumnName;

		if (props.options.msDataMaxValueDisplayColumn !== null && typeof props.options.msDataMaxValueDisplayColumn !== "undefined") {
			if (typeof props.options.msDataMaxValueDisplayColumn === "function") {
				this.options.msDataMaxValueDisplayColumn = props.options.msDataMaxValueDisplayColumn({ 'map': this });
			} else {
				this.options.msDataMaxValueDisplayColumn = props.options.msDataMaxValueDisplayColumn;
			}
		} else {
			this.options.msDataMaxValueDisplayColumn = Math.max(...this.dataSource.map(item => item.values[this.options.msColumns.values.indexOf(this.options.msDisplayColumnName)]));
		}

		let optionsForDelete = [
			"updateScheme",
			"msItemData",
			"msCellItemData",
			"msMatchSeries",
			"msGetBodyItemTooltip",
			"msClick",
			"msClickLegend"
		];

		/* Удаляем ключи переопределяемых функций из опций класса */
		optionsForDelete.forEach(itemDel => {
			delete this.options[`${itemDel}`];
		});

		this.render();

		return this;
	}

	render() {
		if (this.options.msTemplatePath !== "") {
			let map = this;

			map.$widget.attr({
				'data-dashboard-theme': 'dark'
			}).addClass('va-widget--isolation va-widget--cube-map');

			fetch(map.options.msTemplatePath)
				.then(response => {
					if (!response.ok) throw new Error('Ошибка чтения файла!');
					return response.json();
				})
				.then(scheme => {
					let creator = new DashboardCubeMapCreator(map, scheme);

					map.$mapContainer = creator.$mapContainer;
					map.$mapBody = creator.$mapBody;
					map.$mapLegend = creator.$mapLegend;
					map.scheme = creator.scheme;

					creator = null;
				});

			// jQuery access
			$.fn.DashboardCubeMapRenderer = function($target) {
				let $this = (typeof $target !== "undefined") ? $target : this;
				return $this.data('DashboardCubeMapRenderer');
			};

			map.$container.data('DashboardCubeMapRenderer', map);
		}
	}

	selectLegend(key = '') {
		this.fnSelectLegend({
			'map': this,
			'legendKey': key
		});
	}

	selectCell(name = '') {
		this.fnSelectCell({
			'map': this,
			'cellName': name
		});
	}

	destroy() {
		this.$widget.removeClass('va-widget--cube-map');
		this.$widget = null;
		this.$container.removeData(['DashboardCubeMapRenderer']);
		this.$container.html('');
		this.$container = null;
		this.$mapContainer = null;
		this.$mapBody = null;
		this.$mapLegend = null;
		this.callbacks = null;
		this.updateScheme = null;
		this.dataSource = null;
		this.fn = null;
		this.options = null;
		this.scheme = null;

		return true;
	}
}

(function($){
	$.fn.isDashboardCubeMapRenderer = function($target) {
		let $this = (typeof $target !== "undefined") ? $target : this;
		return (typeof $this.data('DashboardCubeMapRenderer') !== "undefined");
	};

	$.fn.dashboardCubeMapSelectLegend = function(param1, param2) {
		let $target = null;
		let key = '';

		if (typeof param1 == "object" && typeof param2 == "string" && param1.length) {
			$target = param1;
			key = param2;
		} else if (typeof $(this) == "object" && typeof param1 == "string" && $(this).length) {
			$target = $(this);
			key = param1;
		}

		if ($target !== null && key !== '') {
			if ($.fn.isDashboardCubeMapRenderer($target)) {
				$target.dashboardCubeMapRender('selectLegend', key);
			}
		} else {
			return;
		}
	};

	$.fn.dashboardCubeMapSelectCell = function(param1, param2) {
		let $target = null;
		let name = '';

		if (typeof param1 == "object" && typeof param2 == "string" && param1.length) {
			$target = param1;
			name = param2;
		} else if (typeof $(this) == "object" && typeof param1 == "string" && $(this).length) {
			$target = $(this);
			name = param1;
		}

		if ($target !== null && name !== '') {
			if ($.fn.isDashboardCubeMapRenderer($target)) {
				$target.dashboardCubeMapRender('selectCell', name);
			}
		} else {
			return;
		}
	};

	$.fn.dashboardCubeMapRender = function(action, props) {
		let cubeMapId = "";
		let selector = (typeof this.selector !== "undefined") ? this.selector : this;

		if (typeof props !== "undefined" && props.hasOwnProperty('general') && props.general.hasOwnProperty('renderTo')) {
			cubeMapId += props.general.renderTo;
		} else {
			cubeMapId += this.attr('id');
		}

		if ($.fn.isDashboardCubeMapRenderer($(`#${cubeMapId}`))) {
			let el = $(selector).DashboardCubeMapRenderer();

			if (action === "selectLegend") el.selectLegend(props);
			if (action === "selectCell") el.selectCell(props);
			if (action === "destroy") el.destroy();
			if (action === "create") {
				el.destroy();
				new DashboardCubeMapRenderer($(selector), props);
			}
		} else if (!action || action === "create") {
			new DashboardCubeMapRenderer($(selector), props);
		}

		return;
	}
}(jQuery));
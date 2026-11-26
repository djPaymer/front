class DashboardGridBase {
	createMatrix(rows, cols, callback) {
		return Array.from({ length: rows }, (_, y) =>
			Array.from({ length: cols }, (_, x) => callback(y, x))
		);
	}

	checkPosition(self) {
		return (!self.options.document.querySelector('visiology-designer-dashboard-viewer'));
	}

	checkStateTools(type) {
		let $state = {
			active: [''],
			disabled: ['']
		};

		switch (type) {
			case 'column':
				$state.active = ['addGroup', 'addWidget', 'removeEl', 'moveStart', 'moveEnd'];
				$state.disabled = ['addColumn', 'addRow'];
			break;
			case 'group':
				$state.active = ['addWidget', 'removeEl', 'moveStart', 'moveEnd'];
				$state.disabled = ['addColumn', 'addGroup', 'addRow'];
			break;
			case 'row':
				$state.active = ['addColumn', 'removeEl', 'moveStart', 'moveEnd'];
				$state.disabled = ['addGroup', 'addRow', 'addWidget'];
			break;
			case 'widget':
				$state.active = ['removeEl', 'moveStart', 'moveEnd'];
				$state.disabled = ['addColumn', 'addGroup', 'addRow', 'addWidget'];
			break;
			default:
				$state.active = ['addRow'];
				$state.disabled = ['addColumn', 'addGroup', 'addWidget', 'removeEl', 'moveStart', 'moveEnd'];
		}

		return $state;
	}

	checkString(str, startConst, endConst, options) {
		options = options || {};
		let mustStart = options.start !== false;
		let mustEnd = options.end !== false;
		let allowBetween = options.allowBetween !== false;

		let pattern = '';
		if (mustStart) pattern += '^' + startConst;
		if (allowBetween) pattern += '.*';
		if (mustEnd) pattern += endConst + '$';

		return new RegExp(pattern).test(str);
	}

	getTabDefaultSettings(self, type) {
		let $fields = {
			column: [
				{
					type: 'switch',
					title: 'Использовать горизонтальное расположение элементов внутри столбца (виджетов / групп)',
					code: 'dbgFormCol_fieldDirectionRow',
					checked: false
				},
				{
					type: 'group',
					title: 'Кастомная ширина столбца',
					code: 'dbgFormCol_groupWidth',
					switch: { checked: false },
					fields: [
						{
							type: 'input',
							title: 'Ширина столбца (Px, %)',
							code: 'dbgFormCol_groupWidth_fieldValue'
						},
						{
							type: 'select',
							title: `Ширина столбца по ${self.options.widget.gpGrid.columns} колоночной сетке`,
							code: 'dbgFormCol_groupWidth_fieldCol',
							list: self.$el.arGridColumns.reverse().map(col => {
								return {
									...{
										title: `Колонок: ${col} (ширина от строки: ${document.lib.useFormat((col / self.options.widget.gpGrid.columns), { style: 'percent', maximumFractionDigits: 2 })})`,
										value: `${col}`
									},
									...((col == self.options.widget.gpGrid.columns) ? { selected: true } : {})
								};
							})
						},
						{
							type: 'toggle',
							code: 'dbgFormCol_groupWidth_fieldUnit',
							list: [
								{
									title: 'Px',
									value: 'pixels',
									checked: true
								},
								{
									title: '%',
									value: 'percent'
								},
								{
									title: 'По колоночной сетке',
									value: 'grid'
								}
							]
						}
					]
				}
			],
			group: [
				{
					type: 'switch',
					title: 'Использовать горизонтальное расположение виджетов внутри группы',
					code: 'dbgFormGroup_fieldDirectionRow',
					checked: false
				},
				{
					type: 'group',
					title: 'Абсолютное позиционирование группы',
					code: 'dbgFormGroup_groupPosAbsolute',
					switch: { checked: false },
					fields: [
						{
							type: 'position',
							title: 'Положение группы относительно родительского элемента',
							code: 'dbgFormGroup_groupPosAbsolute_fieldPos',
							matrix: self.createMatrix(3, 3, (y, x) => (y === 0 && x === 0) ? 1 : 0)
						},
						{
							type: 'margin',
							title: 'Отступ группы относительно края родительского элемента',
							code: 'dbgFormGroup_groupPosAbsolute_fieldMargin',
							checked: false,
							margin: { top: 12, left: 12, right: 12, bottom: 12 }
						}
					]
				},
				{
					type: 'group',
					title: 'Кастомная высота группы',
					code: 'dbgFormGroup_groupHeight',
					switch: { checked: false },
					fields: [
						{
							type: 'input',
							title: 'Высота группы (Px, %)',
							code: 'dbgFormGroup_groupHeight_fieldValue'
						},
						{
							type: 'toggle',
							code: 'dbgFormGroup_groupHeight_fieldUnit',
							list: [
								{
									title: 'Px',
									value: 'pixels',
									checked: true
								},
								{
									title: '%',
									value: 'percent'
								}
							]
						}
					]
				},
				{
					type: 'group',
					title: 'Кастомная ширина группы',
					code: 'dbgFormGroup_groupWidth',
					switch: { checked: false },
					fields: [
						{
							type: 'input',
							title: 'Ширина группы (Px, %)',
							code: 'dbgFormGroup_groupWidth_fieldValue'
						},
						{
							type: 'toggle',
							code: 'dbgFormGroup_groupWidth_fieldUnit',
							list: [
								{
									title: 'Px',
									value: 'pixels',
									checked: true
								},
								{
									title: '%',
									value: 'percent'
								}
							]
						}
					]
				},
				{
					type: 'widgets',
					title: 'Список виджетов',
					code: 'dbgFormGroup_fieldWidgetList',
					widgets: []
				}
			],
			row: [
				{
					type: 'switch',
					title: 'Использовать расширенные границы строки (строка шапки дашборда)',
					code: 'dbgFormRow_fieldExpandedRow',
					checked: false
				},
				{
					type: 'group',
					title: 'Кастомная высота строки',
					code: 'dbgFormRow_groupHeight',
					switch: { checked: false },
					fields: [
						{
							type: 'input',
							title: 'Высота строки (Px, %)',
							code: 'dbgFormRow_groupHeight_fieldValue'
						},
						{
							type: 'toggle',
							code: 'dbgFormRow_groupHeight_fieldUnit',
							list: [
								{
									title: 'Px',
									value: 'pixels',
									checked: true
								},
								{
									title: '%',
									value: 'percent'
								}
							]
						}
					]
				}
			],
			widget: [
				{
					type: 'select',
					title: 'Виджет листа',
					code: 'dbgFormWidget_fieldWidgetGuid',
					list: [
						...[{
							title: 'Виджет не выбран',
							value: '',
							selected: true
						}],
						...self.widget.sheet.map(item => {
							return {
								title: `${item.widgetState.title.text} [тип: ${item.widgetState.typeText}]`,
								value: `${item.widgetState.guid}`
							};
						})
					]
				},
				{
					type: 'group',
					title: 'Абсолютное позиционирование виджета',
					code: 'dbgFormWidget_groupPosAbsolute',
					switch: { checked: false },
					fields: [
						{
							type: 'position',
							title: 'Положение виджета относительно родительского элемента (столбца / группы)',
							code: 'dbgFormWidget_groupPosAbsolute_fieldPos',
							matrix: self.createMatrix(3, 3, (y, x) => (y === 0 && x === 0) ? 1 : 0)
						},
						{
							type: 'margin',
							title: 'Отступ виджета относительно края родительского элемента (столбца / группы)',
							code: 'dbgFormWidget_groupPosAbsolute_fieldMargin',
							checked: false,
							margin: { top: 12, left: 12, right: 12, bottom: 12 }
						}
					]
				},
				{
					type: 'group',
					title: 'Кастомная высота виджета',
					code: 'dbgFormWidget_groupHeight',
					switch: { checked: false },
					fields: [
						{
							type: 'input',
							title: 'Высота виджета (Px, %)',
							code: 'dbgFormWidget_groupHeight_fieldValue'
						},
						{
							type: 'toggle',
							code: 'dbgFormWidget_groupHeight_fieldUnit',
							list: [
								{
									title: 'Px',
									value: 'pixels',
									checked: true
								},
								{
									title: '%',
									value: 'percent'
								}
							]
						}
					]
				},
				{
					type: 'group',
					title: 'Кастомная ширина виджета',
					code: 'dbgFormWidget_groupWidth',
					switch: { checked: false },
					fields: [
						{
							type: 'input',
							title: 'Ширина виджета (Px, %)',
							code: 'dbgFormWidget_groupWidth_fieldValue'
						},
						{
							type: 'toggle',
							code: 'dbgFormWidget_groupWidth_fieldUnit',
							list: [
								{
									title: 'Px',
									value: 'pixels',
									checked: true
								},
								{
									title: '%',
									value: 'percent'
								}
							]
						}
					]
				}
			]
		};

		return $fields[`${type}`];
	}

	localStorageSet(self, arStorage) {
		localStorage.setItem(`${self.options.storageKey}`, JSON.stringify(arStorage));
	}

	localStorageGet(self) {
		const arStorage = localStorage.getItem(`${self.options.storageKey}`);
		return arStorage ? JSON.parse(arStorage) : [];
	}

	localStorageRemove(self) {
		localStorage.removeItem(`${self.options.storageKey}`);
	}

	updateStateTools(self, type) {
		let $stateTools = self.checkStateTools(type);

		// Change active state on tools
		$stateTools.disabled.forEach(tool => {
			self.$el.tools[`${tool}`].addClass('disabled');
		});

		$stateTools.active.forEach(tool => {
			self.$el.tools[`${tool}`].removeClass('disabled');
		});
	}

	renderField(self, props = {}) {
		let $result = '';

		if (props.hasOwnProperty('type')) {
			switch (props.type) {
				case 'group':
					let $header = {
						class: ['group-element-header'],
						content: [
							$('<span/>', { class: 'text', title: `${props.title}`, html: `${props.title}` })
						]
					};

					if (props.hasOwnProperty('switch')) {
						$header.class.push('group-element-header--switch');
						$header.content.push(
							$('<div/>', {
								class: 'switch-container',
								html: [
									$('<label/>', {
										class: 'switch',
										html: [
											$('<input/>', {
												type: 'checkbox',
												name: `${props.code}`,
												checked: props.switch.checked
											}),
											$('<span/>', { class: 'slider' })
										]
									})
								]
							})
						);
					}

					$result = $('<div/>', {
						class: 'group-element',
						html: [
							$('<div/>', {
								class: $header.class.join(' '),
								html: $header.content
							}),
							$('<div/>', {
								class: 'group-element-content',
								html: props.fields.map(field => {
									return ($('<div/>', {
										attr: { 'data-field-role': `${field.type}` },
										class: 'field-container',
										html: self.renderField(self, field)
									}))
								})
							})
						]
					});
				break;
				case 'input':
					$result = $('<div/>', {
						class: 'input-container',
						html: [
							$('<label/>', {
								class: 'description-element',
								html: `${props.title}`
							}),
							$('<input/>', {
								type: 'text',
								class: 'p-inputtext p-component input-element ng-untouched ng-pristine ng-valid p-filled',
								name: `${props.code}`,
								value: `${(props.value ?? '')}`
							})
						]
					});
				break;
				case 'margin':
					$result = $('<div/>', {
						class: 'margin-container',
						html: [
							$('<label/>', {
								class: 'description-element',
								html: `${props.title}`
							}),
							$('<div/>', {
								class: 'switch-container',
								html: [
									$('<label/>', {
										class: 'switch',
										html: [
											$('<input/>', {
												type: 'checkbox',
												class: 'ng-untouched ng-pristine ng-valid',
												name: `${props.code}`,
												checked: props.checked
											}),
											$('<span/>', { class: 'slider' })
										]
									}),
									$('<div/>', {
										class: 'description-element',
										html: 'Использовать отступ внутри родительского элемента'
									})
								]
							}),
							$('<div/>', {
								class: 'margin-wrap',
								html: [
									$('<div/>', {
										class: 'margin-element',
										html: [
											...Object.keys(props.margin).map(key => {
												return (
													$('<input/>', {
														type: 'text',
														class: `margin-input margin-input--${key}`,
														name: `${props.code}_${key}`,
														value: `${props.margin[key]}`
													})
												);
											}),
											...[$('<img/>', {
												width: 28,
												height: 28,
												src: 'assets/widget-icons/user-widget.svg'
											})]
										]
									})
								]
							})
						]
					});
				break;
				case 'position':
					$result = $('<div/>', {
						class: 'position-container',
						html: [
							$('<label/>', {
								class: 'description-element',
								html: `${props.title}`
							}),
							$('<div/>', {
								class: 'position-wrap',
								html: $('<div/>', {
									class: 'position-element',
									html: $('<div/>', {
										class: 'position-grid',
										html: props.matrix.map((row, j) => {
											return $('<div/>', {
												class: 'position-row',
												html: row.map((pos, i) => {
													return $('<label/>', {
														class: 'position-cell',
														html: [
															$('<input/>', {
																type: 'radio',
																name: props.code,
																value: `${JSON.stringify(self.createMatrix(3, 3, (y, x) => (y === j && x === i) ? 1 : 0))}`,
																checked: ((pos === 1) ? true : false)
															}),
															$('<span/>', { class: 'position-element', html: '&nbsp;' })
														]
													});
												})
											});
										})
									})
								})
							})
						]
					});
				break;
				case 'select':
					$result = $('<div/>', {
						class: 'select-container',
						html: [
							$('<label/>', {
								class: 'description-element',
								html: `${props.title}`
							}),
							$('<div/>', {
								class: 'select2-wrapper',
								html: [
									$('<select/>', {
										class: 'select-element select2-control',
										name: `${props.code}`,
										html: props.list.map(el => {
											return $('<option/>', {
												...{
													value: `${el.value}`,
													text: `${el.title}`
												},
												...((el.hasOwnProperty('selected') && el.selected) ? { selected: true } : {})
											})
										})
									})
								]
							})
						]
					});
				break;
				case 'switch':
					$result = $('<div/>', {
						class: 'switch-container',
						html: [
							$('<label/>', {
								class: 'switch',
								html: [
									$('<input/>', {
										type: 'checkbox',
										class: 'ng-untouched ng-pristine ng-valid',
										name: `${props.code}`,
										checked: props.checked
									}),
									$('<span/>', { class: 'slider' })
								]
							}),
							$('<label/>', {
								class: 'description-element',
								html: `${props.title}`
							})
						]
					});
				break;
				case 'toggle':
					$result = $('<div/>', {
						class: 'toggle-container',
						html: props.list.map(item => $('<label/>', {
							class: 'toggle',
							html: [
								$('<input/>', {
									type: 'radio',
									name: props.code,
									value: item.value,
									checked: (item.checked ?? false)
								}),
								$('<span/>', { class: 'toggle-element', html: `${item.title}` })
							]
						}))
					});
				break;
				case 'widgets':
					$result = $('<div/>', {
						class: 'group-element',
						html: [
							$('<div/>', {
								class: 'group-element-header',
								html: [
									$('<span/>', { class: 'text', title: `${props.title}`, html: `${props.title}` })
								]
							}),
							$('<div/>', {
								class: 'group-element-content'
							})
						]
					});
				break;
				case 'widget':
					if (self.$el.preview.find('[class^="dGrid__"].active').attr('data-el-type') == 'group') {
						let $groupPanel = {
							container: self.$el.tabs.group
						};

						if (!($groupPanel.container.hasClass('hidden'))) {
							let hash = document.lib.getRandomHash(32);

							$groupPanel.widgets = $groupPanel.container.find('[data-field-role="widgets"] > .group-element > .group-element-content');

							$groupPanel.widgets.append([
								$('<div/>', {
									class: 'panelGrid__element panelGrid__element--widget',
									attr: { 'data-el-role': 'widget-in-group' },
									html: [
										self.renderField(self, {
											type: 'select',
											title: [
												'Виджет листа',
												$('<a/>', { href: '#', class: 'btn-remove', text: 'удалить' }).get(0).outerHTML
											].join(' '),
											code: `dbgFormGroup_fieldWidgetGuid[${hash}]`,
											list: [
												...[{
													title: 'Виджет не выбран',
													value: '',
													selected: ((props.storage.hasOwnProperty('guid')) ? false : true)
												}],
												...self.widget.sheet.map(item => {
													return {
														title: `${item.widgetState.title.text} [тип: ${item.widgetState.typeText}]`,
														value: `${item.widgetState.guid}`,
														selected: ((props.storage.hasOwnProperty('guid') && item.widgetState.guid === props.storage.guid) ? true : false)
													};	
												})
											]
										}),
										self.renderField(self, {
											type: 'group',
											title: 'Кастомные размеры виджета',
											code: `dbgFormGroup_groupSize[${hash}]`,
											switch: {
												checked: ((props.storage.hasOwnProperty('size')) ? props.storage.size : false)
											},
											fields: [
												{
													type: 'input',
													title: 'Ширина (Px, %)',
													code: `dbgFormGroup_groupSize_fieldWidthValue[${hash}]`,
													value: `${((props.storage.hasOwnProperty('width')) ? props.storage.width : '')}`
												},
												{
													type: 'toggle',
													code: `dbgFormGroup_groupSize_fieldWidthUnit[${hash}]`,
													list: [
														{
															title: 'Px',
															value: 'pixels',
															checked: ((props.storage.hasOwnProperty('widthUnit'))
																? (props.storage.widthUnit.list[0].value === 'pixels') ? true : false
																: true
															)
														},
														{
															title: '%',
															value: 'percent',
															checked: ((props.storage.hasOwnProperty('widthUnit'))
																? (props.storage.widthUnit.list[0].value === 'percent') ? true : false
																: false
															)
														}
													]
												},
												{
													type: 'input',
													title: 'Высота (Px, %)',
													code: `dbgFormGroup_groupSize_fieldHeightValue[${hash}]`,
													value: `${((props.storage.hasOwnProperty('height')) ? props.storage.height : '')}`
												},
												{
													type: 'toggle',
													code: `dbgFormGroup_groupSize_fieldHeightUnit[${hash}]`,
													list: [
														{
															title: 'Px',
															value: 'pixels',
															checked: ((props.storage.hasOwnProperty('heightUnit'))
																? (props.storage.heightUnit.list[0].value === 'pixels') ? true : false
																: true
															)
														},
														{
															title: '%',
															value: 'percent',
															checked: ((props.storage.hasOwnProperty('heightUnit'))
																? (props.storage.heightUnit.list[0].value === 'percent') ? true : false
																: false
															)
														}
													]
												}
											]
										})
									]
								})
							]);

							self.changeWidgetSizeDisable(self, 'group');

							$groupPanel.widgets
								.off('click', '.btn-remove').on('click', '.btn-remove', function(e) {
									e.stopPropagation();
									e.preventDefault();

									self.removeWidgetInGroup(e);
								})
								.find('select.select2-control').each((idx, el) => {
									$(el).select2({
										allowClear: true,
										dropdownParent: $(el).parent(),
										language: 'ru',
										placeholder: 'Виджет не выбран'
									});
								});
						}
					} else {
						let $obWidget = $('<div/>', { class: 'dGrid__element__container dGrid__element__container--widget', html: [
							$('<div/>', {
								class: 'dGrid__widget',
								attr: {
									'data-el-type': 'widget',
									'data-remove-parent': 'true'
								}
							})
						] });

						if (props.hasOwnProperty('result') && props.result === 'html') {
							$result = $obWidget;
						} else {
							self.$el.preview.find('[class^="dGrid__"].active').append($obWidget);
						}
					}
				break;
			}
		}

		return $result;
	}

	renderTabContentForm(self, form = {}) {
		let $result = '';

		if (form.hasOwnProperty('fields') && Array.isArray(form.fields) && form.fields.length) {
			let $fields = [];

			form.fields.forEach(props => {
				$fields.push(
					$('<div/>', {
						attr: { 'data-field-role': `${props.type}` },
						class: `${((props.type == 'group') ? 'group' : 'field')}-container`,
						html: self.renderField(self, props)
					})
				);
			});

			$result = $('<div/>', {
				class: 'form-container',
				attr: { 'data-role': `${(form.formType ?? '')}` },
				html: $fields
			});
		}

		return $result;
	}

	renderWidgetPreview(type, content) {
		let $content = [
			$('<div/>', {
				class: 'panelGrid__element__header',
				html: [
					$('<img/>', {
						width: 28,
						height: 28,
						src: `${content.src}`,
						alt: `${content.alt}`
					}),
					$('<span/>', {
						html: `${content.text}`
					})
				]
			})
		];

		if (content.hasOwnProperty('guid') && content.guid !== '') {
			$content.push(
				$('<div/>', {
					class: 'panelGrid__element__tags',
					html: [
						$('<div/>', { class: 'panelGrid__element__tags__item', html: `${content.guid}` })
					]
				})
			);
		}

		return ($('<div/>', {
			class: `panelGrid__element panelGrid__element--${type}`,
			html: $content
		}));
	}

	transformCamelCase(str) {
		return str
			.replace(/([A-Z])/g, '-$1')
			.toLowerCase()
			.replace(/^-/, '');
	}

	isActive(self) {
		let isActive = (
			(self.checkPosition(self))
				? false
				: self.options.widget.enabled
		);

		return isActive;
	}

	waitForElementAdvanced(selectorOrElement, options) {
		const defaults = {
			callback: function() {},
			timeout: 10000,
			interval: 100,
			checkVisibility: false,
			checkPresence: true,
			onTimeout: function() {},
			context: document // контекст для поиска (по умолчанию весь документ)
		};

		const config = $.extend({}, defaults, options);
		let elapsed = 0;
		let elementReference = selectorOrElement;
		let contextElement = config.context;

		// Определяем тип переданного значения
		const isJQuery = selectorOrElement instanceof jQuery;
		const isDOM = selectorOrElement instanceof Element;
		const isSelector = typeof selectorOrElement === 'string';

		// Определяем тип контекста
		const isContextJQuery = contextElement instanceof jQuery;
		const isContextDOM = contextElement instanceof Element;

		function getContextElement() {
			if (isContextJQuery) return contextElement;
			if (isContextDOM) return $(contextElement);
			if (typeof contextElement === 'string') return $(contextElement);
			return $(document);
		}

		function getCurrentElement() {
			const $context = getContextElement();

			if (isJQuery) {
				// Если передан jQuery объект, ищем его в контексте
				// Проверяем, является ли элемент потомком контекста
				if ($context.find(selectorOrElement).length || $context.is(selectorOrElement)) {
					return selectorOrElement;
				}
				return $();
			}

			if (isDOM) {
				// Если передан DOM элемент
				const $element = $(selectorOrElement);
				if ($context.find(selectorOrElement).length || $context.is(selectorOrElement)) {
					return $element;
				}
				return $();
			}

			if (isSelector) {
				// Если передан селектор, ищем внутри контекста
				const $found = $context.find(selectorOrElement);
				if ($found.length) {
					return $found;
				}

				// Проверяем сам контекст
				if ($context.is(selectorOrElement)) {
					return $context;
				}

				return $();
			}

			return $();
		}

		function isElementReady() {
			const $element = getCurrentElement();
			if (!$element || !$element.length) return false;

			if (config.checkVisibility && !$element.is(':visible')) return false;

			return true;
		}

		function checkElement() {
			const $element = getCurrentElement();

			if (isElementReady()) {
				config.callback($element);
				return true;
			}

			elapsed += config.interval;
			if (elapsed >= config.timeout) {
				const contextInfo = getContextElement();
				config.onTimeout(selectorOrElement, contextInfo);
				console.warn(`Timeout: элемент не найден внутри контекста за ${config.timeout}мс`);
				return false;
			}

			setTimeout(checkElement, config.interval);
			return false;
		}

		// Первоначальная проверка
		setTimeout(checkElement, 250);
	}

	waitForIframeLoad(iframe, callback, timeout = 10000) {
		// Если передан селектор - преобразуем в jQuery объект
		const $iframe = iframe instanceof jQuery ? iframe : $(iframe);

		// Если iframe не найден
		if (!$iframe.length) {
			console.error('Iframe не найден');
			return false;
		}

		let isLoaded = false;
		let timer = null;

		// Функция, которая вызывается при загрузке
		function handleLoad() {
			if (isLoaded) return;
			isLoaded = true;

			clearTimeout(timer);
			$iframe.off('load.loadWatcher');

			callback.call($iframe[0], $iframe);
		}

		// 1. Проверяем прямо сейчас (если iframe уже загружен)
		try {
			const iframeEl = $iframe[0];
			const doc = iframeEl.contentDocument || iframeEl.contentWindow?.document;

			if (doc && doc.readyState === 'complete') {
				callback.call(iframeEl, $iframe);
				return true;
			}
		} catch (e) {
			// Если нет доступа (cross-origin) - просто игнорируем
		}

		// 2. Вешаем обработчик на load
		$iframe.on('load.loadWatcher', handleLoad);

		// 3. Таймаут на случай, если load не сработал
		timer = setTimeout(function() {
			if (!isLoaded) {
				$iframe.off('load.loadWatcher');

				// Последняя попытка проверить через readyState
				try {
					const iframeEl = $iframe[0];
					const doc = iframeEl.contentDocument || iframeEl.contentWindow?.document;

					if (doc && doc.readyState === 'complete') {
						callback.call(iframeEl, $iframe);
						return;
					}
				} catch (e) {}

				console.warn('Таймаут загрузки iframe');
				callback.call($iframe[0], $iframe, 'timeout');
			}
		}, timeout);

		return true;
	}
}

class DashboardGridRenderer extends DashboardGridBase {
	constructor(props = {}) {
		super();

		let self = this;

		self.options = props;

		if (self.isActive(self)) {
			self.options.storageKey = `dbgStorage_${self.options.dashboardId}`;
			self.options.sheet = {
				list: visApi().getDashboard().sheets,
				active: undefined
			};

			self.options.widgetTabParent = self.options.sheet.list.reduce((res, sheet, idx) => {
				if (sheet.hasOwnProperty('widgets') && sheet.widgets.length && sheet.widgets.findIndex(el => el.guid === self.options.renderTo) !== -1) {
					res = {
						name: sheet.name,
						guid: sheet.guid
					};
				}

				return res;
			}, {});
			
			if (self.options.widgetTabParent.hasOwnProperty('name') && self.options.widgetTabParent.hasOwnProperty('guid')) {
				self.options.vendors = {
					select2: {
						styles: [
							'/admin/portal/assets/designer/select2-4.1.0/select2.min.css'
						]
					}
				};

				self.widget = {
					header: 'Сетка виджетов',
					icons: {
						saveGrid: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzI0XzU5KSI+CjxtYXNrIGlkPSJtYXNrMF8yNF81OSIgc3R5bGU9Im1hc2stdHlwZTpsdW1pbmFuY2UiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjAiIHk9IjAiIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCI+CjxwYXRoIGQ9Ik0yNCAwSDBWMjRIMjRWMFoiIGZpbGw9IndoaXRlIi8+CjwvbWFzaz4KPGcgbWFzaz0idXJsKCNtYXNrMF8yNF81OSkiPgo8bWFzayBpZD0ibWFzazFfMjRfNTkiIHN0eWxlPSJtYXNrLXR5cGU6bHVtaW5hbmNlIiBtYXNrVW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4PSIwIiB5PSIwIiB3aWR0aD0iMjQiIGhlaWdodD0iMjQiPgo8cGF0aCBkPSJNMjQgMEgwVjI0SDI0VjBaIiBmaWxsPSJ3aGl0ZSIvPgo8L21hc2s+CjxnIG1hc2s9InVybCgjbWFzazFfMjRfNTkpIj4KPHBhdGggZD0iTTEyLjAwMDQgMi43NUMxNC41ODkgMi44MzUyNyAxNy4xMzMzIDMuNDQ0MjcgMTkuNDc5OSA0LjU0MDA0QzE5Ljc4MTMgNC42ODE2MiAyMC4wMzYgNC45MDY2NSAyMC4yMTMzIDUuMTg4NDhDMjAuMzkwNiA1LjQ3MDI2IDIwLjQ4MjggNS43OTcwNSAyMC40Nzk5IDYuMTI5ODhWOS45NzE2OEMyMC4wMTkyIDkuNjg2ODEgMTkuNTIzNCA5LjQ1NjUxIDE5LjAwMDQgOS4yOTAwNFY4LjY3OTY5QzE4LjY4ODMgOC44MTY5NiAxOC4zNzE3IDguOTQzNzkgMTguMDUzMiA5LjA2MzQ4QzE3LjcxMDEgOS4wMDgyNSAxNy4zNTg1IDguOTgwNDkgMTcuMDAwNCA4Ljk4MDQ3QzE1LjU5NTEgOC45ODA0NyAxNC4yODg4IDkuNDIwNzggMTMuMjA1NSAxMC4xNzY4QzEyLjgwNTIgMTAuMjEzNiAxMi40MDM0IDEwLjIzOTEgMTIuMDAwNCAxMC4yNUM5LjU4NzU0IDEwLjE4NDggNy4yMTAwNSA5LjY1MTI4IDUuMDAwNDMgOC42Nzk2OVYxMi41NEM2LjcyMzczIDEzLjM2MjUgOC41NjU0MSAxMy44OTg1IDEwLjQ1MzYgMTQuMTMzOEMxMC4zMjY5IDE0LjYwOTcgMTAuMjQ2OCAxNS4xMDU2IDEwLjIyMDIgMTUuNjE2MkM4LjQyMjczIDE1LjM5NDQgNi42NjQxMiAxNC45MTEyIDUuMDAwNDMgMTQuMTc5N1YxNy44NzAxQzUuMDAwNTcgMTcuOTE3NiA1LjAxMjg4IDE3Ljk2NDQgNS4wMzc1NCAxOC4wMDQ5QzUuMDYyMTkgMTguMDQ1NCA1LjA5ODA4IDE4LjA3NzcgNS4xNDAwOCAxOC4wOTk2QzcuMDYwMiAxOC45OTY3IDkuMTI0MjMgMTkuNTM5MSAxMS4yMzI5IDE5LjcwNTFDMTEuNTc0MiAyMC4yNzE4IDExLjk5MTYgMjAuNzg0IDEyLjQ3MDIgMjEuMjI3NUMxMi4zMTM3IDIxLjIzNjUgMTIuMTU3MiAyMS4yNDQ4IDEyLjAwMDQgMjEuMjVDOS40MTE4IDIxLjE2NDggNi44NjY3NyAyMC41NTU5IDQuNTE5OTYgMTkuNDZDNC4yMTg3NiAxOS4zMTg0IDMuOTY0NzYgMTkuMDkzMyAzLjc4NzU0IDE4LjgxMTVDMy42MTAzMSAxOC41Mjk4IDMuNTE3MDggMTguMjAzIDMuNTE5OTYgMTcuODcwMVY2LjEyOTg4QzMuNTE3MDkgNS43OTcgMy42MTAzMSA1LjQ3MDI4IDMuNzg3NTQgNS4xODg0OEMzLjk2NDc2IDQuOTA2NzcgNC4yMTg3NSA0LjY4MTU5IDQuNTE5OTYgNC41NDAwNEM2Ljg2Njc3IDMuNDQ0MTkgOS40MTE4IDIuODM1MjMgMTIuMDAwNCAyLjc1Wk0xMi4wMDA0IDQuMjVDOS42MjkxIDQuMzMxNTUgNy4yOTgyNSA0Ljg5MzI0IDUuMTQ5ODQgNS45MDAzOUM1LjEwOTc0IDUuOTE3NiA1LjA3NDUyIDUuOTQ0NjEgNS4wNDgyOCA1Ljk3OTQ5QzUuMDIyMDQgNi4wMTQ0OSA1LjAwNTc0IDYuMDU2MiA1LjAwMDQzIDYuMDk5NjFWN0M3LjE5MTU5IDguMDQ1NzIgOS41NzQxOCA4LjYzMDkyIDEyLjAwMDQgOC43MTk3M0MxNC40MjY3IDguNjMwODcgMTYuODA5MyA4LjA0NTc1IDE5LjAwMDQgN1Y2LjEyOTg4QzE5LjAwMDMgNi4wODI0NiAxOC45ODcgNi4wMzU2MiAxOC45NjIzIDUuOTk1MTJDMTguOTM3NyA1Ljk1NDY1IDE4LjkwMTggNS45MjIyNyAxOC44NTk4IDUuOTAwMzlDMTYuNzA3NCA0Ljg5NDg4IDE0LjM3NDcgNC4zMzMyNyAxMi4wMDA0IDQuMjVaIiBmaWxsPSIjNTQ1N0NEIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMjEuNzg1MiAxNS45OTkxQzIxLjc4NTIgMTguNzcxIDE5LjY0MTggMjEuMDE4MSAxNi45OTc2IDIxLjAxODFDMTQuMzUzNSAyMS4wMTgxIDEyLjIxIDE4Ljc3MSAxMi4yMSAxNS45OTkxQzEyLjIxIDEzLjIyNzEgMTQuMzUzNSAxMC45OCAxNi45OTc2IDEwLjk4QzE5LjY0MTggMTAuOTggMjEuNzg1MiAxMy4yMjcxIDIxLjc4NTIgMTUuOTk5MVpNMTkuMDg4NSAxMy45NTQ1TDE5Ljc5OSAxNC42OTk0QzIwLjAzNTcgMTQuOTM3NyAyMC4wMzU3IDE1LjM0NDggMTkuNzk5IDE1LjU4MzJMMTcuNzYyNCAxNy43MTgzTDE3LjA1MTkgMTguNDYzMUMxNi45MzgyIDE4LjU5MjEgMTYuNzc3MiAxOC42NTE3IDE2LjYyNTcgMTguNjUxN0MxNi40NzQxIDE4LjY1MTcgMTYuMzEzMSAxOC41ODIyIDE2LjE5OTQgMTguNDYzMUwxNS40ODg5IDE3LjcxODNMMTQuNDA5IDE2LjU4NjJDMTQuMTcyMyAxNi4zMzc5IDE0LjE3MjMgMTUuOTQwNyAxNC40MDkgMTUuNjkyNUwxNS4xMTk1IDE0Ljk1NzZDMTUuMzU2MyAxNC43MDkzIDE1LjczNTIgMTQuNzA5MyAxNS45NzIgMTQuOTU3NkwxNi42MjU3IDE1LjY0MjdMMTguMjM2IDEzLjk1NDVDMTguNDcyOCAxMy43MDY0IDE4Ljg1MTcgMTMuNzA2NCAxOS4wODg1IDEzLjk1NDVaIiBmaWxsPSIjMjJDNTVFIi8+CjwvZz4KPC9nPgo8L2c+CjxkZWZzPgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzI0XzU5Ij4KPHJlY3Qgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo=',
						applyGrid: 'assets/workspace-icons/database-preview.svg',
						addColumn: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzFfMTQzKSI+CjxtYXNrIGlkPSJtYXNrMF8xXzE0MyIgc3R5bGU9Im1hc2stdHlwZTpsdW1pbmFuY2UiIG1hc2tVbml0cz0idXNlclNwYWNlT25Vc2UiIHg9IjAiIHk9IjAiIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCI+CjxwYXRoIGQ9Ik0wIDBMMCAyNEgyNFYwSDBaIiBmaWxsPSJ3aGl0ZSIvPgo8L21hc2s+CjxnIG1hc2s9InVybCgjbWFzazBfMV8xNDMpIj4KPHBhdGggZD0iTTMgNC4yOTk4QzMuMDAwMTEgMy41ODIgMy41ODE5OSAzLjAwMDEgNC4yOTk4IDNIOC40MDAzOUM5LjExODEyIDMuMDAwMiA5LjcwMDA5IDMuNTgyMSA5LjcwMDIgNC4yOTk4VjkuNzVINC4yOTk4TDQuMjk5OCAxNC4yNUg5LjcwMDJWMTkuNzAwMkM5LjcwMDA5IDIwLjQxNzkgOS4xMTgxMiAyMC45OTk4IDguNDAwMzkgMjFINC4yOTk4QzMuNTgxOTkgMjAuOTk5OSAzLjAwMDExIDIwLjQxOCAzIDE5LjcwMDJMMyA0LjI5OThaTTQuMjk5OCAxOS4yMDAyQzQuMjk5OTEgMTkuNDc2MiA0LjUyMzgyIDE5LjcwMDEgNC43OTk4IDE5LjcwMDJINy45MDAzOUM4LjE3NjI5IDE5LjcgOC40MDAyOSAxOS40NzYxIDguNDAwMzkgMTkuMjAwMlYxNS41NDk4SDQuMjk5OFYxOS4yMDAyWk04LjQwMDM5IDguNDUwMlY0Ljc5OThDOC40MDAyOSA0LjUyMzkgOC4xNzYyOSA0LjMgNy45MDAzOSA0LjI5OThINC43OTk4QzQuNTIzODIgNC4yOTk5IDQuMjk5OTEgNC41MjM4IDQuMjk5OCA0Ljc5OThWOC40NTAySDguNDAwMzlaIiBmaWxsPSIjODA4MDgwIi8+CjxnIGNsaXAtcGF0aD0idXJsKCNjbGlwMV8xXzE0MykiPgo8cGF0aCBkPSJNMTQuMyA0LjI5OThDMTQuMzAwMSAzLjU4MjEgMTQuODgyMSAzLjAwMDIgMTUuNTk5OCAzSDE5LjcwMDRDMjAuNDE4MiAzLjAwMDEgMjEuMDAwMSAzLjU4MiAyMS4wMDAyIDQuMjk5OFYxOS43MDAyQzIxLjAwMDEgMjAuNDE4IDIwLjQxODIgMjAuOTk5OSAxOS43MDA0IDIxSDE1LjU5OThDMTQuODgyMSAyMC45OTk4IDE0LjMwMDEgMjAuNDE3OSAxNC4zIDE5LjcwMDJMMTQuMyA0LjI5OThaTTE1LjU5OTggMTkuMjAwMkMxNS41OTk5IDE5LjQ3NjEgMTUuODIzOSAxOS43IDE2LjA5OTggMTkuNzAwMkgxOS4yMDA0QzE5LjQ3NjQgMTkuNzAwMSAxOS43MDAzIDE5LjQ3NjIgMTkuNzAwNCAxOS4yMDAyVjQuNzk5OEMxOS43MDAzIDQuNTIzOCAxOS40NzY0IDQuMjk5OSAxOS4yMDA0IDQuMjk5OEgxNi4wOTk4QzE1LjgyMzkgNC4zIDE1LjU5OTkgNC41MjM5IDE1LjU5OTggNC43OTk4VjE5LjIwMDJaIiBmaWxsPSIjNTU4M0JBIi8+CjxwYXRoIGQ9Ik0xNS42MDAyIDQuODAwMDFMMTUuNjAwMiAxOS4yQzE1LjYwMDIgMTkuNDc2MiAxNS44MjQgMTkuNyAxNi4xMDAyIDE5LjdIMTkuMjAwMkMxOS40NzYzIDE5LjcgMTkuNzAwMiAxOS40NzYyIDE5LjcwMDIgMTkuMlY0LjgwMDAxQzE5LjcwMDIgNC41MjM4NyAxOS40NzYzIDQuMzAwMDEgMTkuMjAwMiA0LjMwMDAxSDE2LjEwMDJDMTUuODI0IDQuMzAwMDEgMTUuNjAwMiA0LjUyMzg3IDE1LjYwMDIgNC44MDAwMVoiIGZpbGw9IiNEMEUxRkQiLz4KPC9nPgo8cGF0aCBkPSJNNi4yNSAxMkM2LjI1IDExLjE3MTYgNi45MjE1NyAxMC41IDcuNzUgMTAuNUgxMC41VjcuNzVDMTAuNSA2LjkyMTU3IDExLjE3MTYgNi4yNSAxMiA2LjI1QzEyLjgyODQgNi4yNSAxMy41IDYuOTIxNTcgMTMuNSA3Ljc1VjEwLjVIMTYuMjVDMTcuMDc4NCAxMC41IDE3Ljc1IDExLjE3MTYgMTcuNzUgMTJDMTcuNzUgMTIuODI4NCAxNy4wNzg0IDEzLjUgMTYuMjUgMTMuNUgxMy41VjE2LjI1QzEzLjUgMTcuMDc4NCAxMi44Mjg0IDE3Ljc1IDEyIDE3Ljc1QzExLjE3MTYgMTcuNzUgMTAuNSAxNy4wNzg0IDEwLjUgMTYuMjVWMTMuNUg3Ljc1QzYuOTIxNTcgMTMuNSA2LjI1IDEyLjgyODQgNi4yNSAxMloiIGZpbGw9IiM1NTgzQkEiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMS41Ii8+CjwvZz4KPC9nPgo8ZGVmcz4KPGNsaXBQYXRoIGlkPSJjbGlwMF8xXzE0MyI+CjxyZWN0IHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgZmlsbD0id2hpdGUiLz4KPC9jbGlwUGF0aD4KPGNsaXBQYXRoIGlkPSJjbGlwMV8xXzE0MyI+CjxyZWN0IHdpZHRoPSIxOCIgaGVpZ2h0PSI3IiBmaWxsPSJ3aGl0ZSIgdHJhbnNmb3JtPSJtYXRyaXgoMCAtMSAxIDAgMTQuMyAyMSkiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4K',
						addGroup: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTcuMzAwMDIgM0gxNi43VjQuM0g3LjMwMDAyVjNaIiBmaWxsPSIjNTU4M0JBIi8+CjxwYXRoIGQ9Ik0yMSA3LjMwMDA3SDE5LjdWMTYuNzAwMUgyMVY3LjMwMDA3WiIgZmlsbD0iIzU1ODNCQSIvPgo8cGF0aCBkPSJNMTYuNyAyMVYxOS43SDcuMzAwMDJWMjFIMTYuN1oiIGZpbGw9IiM1NTgzQkEiLz4KPHBhdGggZD0iTTMgMTYuNzAwMVY3LjMwMDA3SDQuM1YxNi43MDAxSDNaIiBmaWxsPSIjNTU4M0JBIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMi4zIDIuM1Y0LjdINC43VjIuM0gyLjNaTTIgMUMxLjQ0NzcyIDEgMSAxLjQ0NzcyIDEgMlY1QzEgNS41NTIyOCAxLjQ0NzcyIDYgMiA2SDVDNS41NTIyOCA2IDYgNS41NTIyOCA2IDVWMkM2IDEuNDQ3NzIgNS41NTIyOCAxIDUgMUgyWiIgZmlsbD0iIzU1ODNCQSIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTIuMyAxOS4zVjIxLjdINC43VjE5LjNIMi4zWk0yIDE4QzEuNDQ3NzIgMTggMSAxOC40NDc3IDEgMTlWMjJDMSAyMi41NTIzIDEuNDQ3NzIgMjMgMiAyM0g1QzUuNTUyMjggMjMgNiAyMi41NTIzIDYgMjJWMTlDNiAxOC40NDc3IDUuNTUyMjggMTggNSAxOEgyWiIgZmlsbD0iIzU1ODNCQSIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTE5LjMgMi4zVjQuN0gyMS43VjIuM0gxOS4zWk0xOSAxQzE4LjQ0NzcgMSAxOCAxLjQ0NzcyIDE4IDJWNUMxOCA1LjU1MjI4IDE4LjQ0NzcgNiAxOSA2SDIyQzIyLjU1MjMgNiAyMyA1LjU1MjI4IDIzIDVWMkMyMyAxLjQ0NzcyIDIyLjU1MjMgMSAyMiAxSDE5WiIgZmlsbD0iIzU1ODNCQSIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTE5LjMgMTkuM1YyMS43SDIxLjdWMTkuM0gxOS4zWk0xOSAxOEMxOC40NDc3IDE4IDE4IDE4LjQ0NzcgMTggMTlWMjJDMTggMjIuNTUyMyAxOC40NDc3IDIzIDE5IDIzSDIyQzIyLjU1MjMgMjMgMjMgMjIuNTUyMyAyMyAyMlYxOUMyMyAxOC40NDc3IDIyLjU1MjMgMTggMjIgMThIMTlaIiBmaWxsPSIjNTU4M0JBIi8+CjxwYXRoIGQ9Ik03LjQyODU3IDZDNi42NDQ1NCA2IDYgNi42NDQ1NCA2IDcuNDI4NTdWMTMuNDI4NkM2IDE0LjIxMjYgNi42NDQ1NCAxNC44NTcxIDcuNDI4NTcgMTQuODU3MUg5LjE0Mjg0VjE2LjU3MTRDOS4xNDI4NCAxNy4zNTU1IDkuNzg3MzggMTggMTAuNTcxNCAxOEgxNi41NzE0QzE3LjM1NTUgMTggMTggMTcuMzU1NSAxOCAxNi41NzE0VjEwLjU3MTRDMTggOS43ODczOCAxNy4zNTU1IDkuMTQyODQgMTYuNTcxNCA5LjE0Mjg0SDE0Ljg1NzFWNy40Mjg1N0MxNC44NTcxIDYuNjQ0NTQgMTQuMjEyNiA2IDEzLjQyODYgNkg3LjQyODU3Wk03LjQyODU3IDYuODU3MUgxMy40Mjg2QzEzLjc1MjYgNi44NTcxIDE0IDcuMTA0NjIgMTQgNy40Mjg1N1YxMy40Mjg2QzE0IDEzLjc1MjYgMTMuNzUyNiAxNCAxMy40Mjg2IDE0SDcuNDI4NTdDNy4xMDQ2MiAxNCA2Ljg1NzEgMTMuNzUyNiA2Ljg1NzEgMTMuNDI4NlY3LjQyODU3QzYuODU3MSA3LjEwNDYyIDcuMTA0NjIgNi44NTcxIDcuNDI4NTcgNi44NTcxWk0xNS40NTU0IDkuOTk5OTZIMTYuNTM1OEwxNC44NTcyIDExLjY3ODVWMTAuNTk4MUwxNS40NTU0IDkuOTk5OTZaTTE3LjE0MjkgMTAuNjA3VjExLjY4NzRMMTQuNjI1IDE0LjIwNTJDMTQuNzcxIDEzLjk4MTUgMTQuODU3MiAxMy43MTM0IDE0Ljg1NzIgMTMuNDI4NVYxMi44ODgzTDE3LjE0MjkgMTAuNjA3Wk0xNy4xNDI5IDEyLjg5NzJWMTMuOTgyTDEzLjk3NzYgMTcuMTQyOEgxMi44OTczTDE3LjE0MjkgMTIuODk3MlpNMTQuMjA5OCAxNC42MjA1TDExLjY4NzQgMTcuMTQyOEgxMC42MDI2TDEyLjg5MjggMTQuODU3MUgxMy40Mjg1QzEzLjcxNjggMTQuODU3MSAxMy45ODQyIDE0Ljc2OTcgMTQuMjA5OCAxNC42MjA1Wk0xMC41OTgzIDE0Ljg1NzFIMTEuNjc4NkwxMC4wMDAxIDE2LjUzMTJWMTUuNDU1M0wxMC41OTgzIDE0Ljg1NzFaTTE3LjE0MjkgMTUuMTg3NFYxNi41NzE0QzE3LjE0MjkgMTYuODk1MyAxNi44OTU0IDE3LjE0MjggMTYuNTcxNCAxNy4xNDI4SDE1LjE5MkwxNy4xNDI5IDE1LjE4NzRaIiBmaWxsPSIjODA4MDgwIi8+Cjwvc3ZnPgo=',
						addRow: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzFfNykiPgo8bWFzayBpZD0ibWFzazBfMV83IiBzdHlsZT0ibWFzay10eXBlOmx1bWluYW5jZSIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iMCIgeT0iMCIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0Ij4KPHBhdGggZD0iTTI0IDBIMFYyNEgyNFYwWiIgZmlsbD0id2hpdGUiLz4KPC9tYXNrPgo8ZyBtYXNrPSJ1cmwoI21hc2swXzFfNykiPgo8cGF0aCBkPSJNMTkuNzAwMiAzQzIwLjQxOCAzLjAwMDExIDIwLjk5OTkgMy41ODE5OSAyMSA0LjI5OThWOC40MDAzOUMyMC45OTk4IDkuMTE4MTIgMjAuNDE3OSA5LjcwMDA5IDE5LjcwMDIgOS43MDAySDE0LjI1VjQuMjk5OEg5Ljc1VjkuNzAwMkg0LjI5OThDMy41ODIwNSA5LjcwMDA5IDMuMDAwMjEgOS4xMTgxMiAzIDguNDAwMzlWNC4yOTk4QzMuMDAwMTEgMy41ODE5OSAzLjU4MTk5IDMuMDAwMTEgNC4yOTk4IDNIMTkuNzAwMlpNNC43OTk4IDQuMjk5OEM0LjUyMzgyIDQuMjk5OTEgNC4yOTk5MSA0LjUyMzgyIDQuMjk5OCA0Ljc5OThWNy45MDAzOUM0LjMwMDAxIDguMTc2MjkgNC41MjM4OCA4LjQwMDI5IDQuNzk5OCA4LjQwMDM5SDguNDUwMlY0LjI5OThINC43OTk4Wk0xNS41NDk4IDguNDAwMzlIMTkuMjAwMkMxOS40NzYxIDguNDAwMjkgMTkuNyA4LjE3NjI5IDE5LjcwMDIgNy45MDAzOVY0Ljc5OThDMTkuNzAwMSA0LjUyMzgyIDE5LjQ3NjIgNC4yOTk5MSAxOS4yMDAyIDQuMjk5OEgxNS41NDk4VjguNDAwMzlaIiBmaWxsPSIjODA4MDgwIi8+CjxnIGNsaXAtcGF0aD0idXJsKCNjbGlwMV8xXzcpIj4KPHBhdGggZD0iTTE5LjcwMDIgMTQuM0MyMC40MTc5IDE0LjMwMDEgMjAuOTk5OCAxNC44ODIxIDIxIDE1LjU5OThWMTkuNzAwNEMyMC45OTk5IDIwLjQxODIgMjAuNDE4IDIxLjAwMDEgMTkuNzAwMiAyMS4wMDAySDQuMjk5OEMzLjU4MTk5IDIxLjAwMDEgMy4wMDAxIDIwLjQxODIgMyAxOS43MDA0VjE1LjU5OThDMy4wMDAyMSAxNC44ODIxIDMuNTgyMDYgMTQuMzAwMSA0LjI5OTggMTQuM0gxOS43MDAyWk00Ljc5OTggMTUuNTk5OEM0LjUyMzg4IDE1LjU5OTkgNC4zMDAwMSAxNS44MjM5IDQuMjk5OCAxNi4wOTk4VjE5LjIwMDRDNC4yOTk5MSAxOS40NzY0IDQuNTIzODEgMTkuNzAwMyA0Ljc5OTggMTkuNzAwNEgxOS4yMDAyQzE5LjQ3NjIgMTkuNzAwMyAxOS43MDAxIDE5LjQ3NjQgMTkuNzAwMiAxOS4yMDA0VjE2LjA5OThDMTkuNyAxNS44MjM5IDE5LjQ3NjEgMTUuNTk5OSAxOS4yMDAyIDE1LjU5OThINC43OTk4WiIgZmlsbD0iIzU1ODNCQSIvPgo8cGF0aCBkPSJNMTkuMiAxNS42MDAySDQuNzk5OTlDNC41MjM4NSAxNS42MDAyIDQuMjk5OTkgMTUuODI0IDQuMjk5OTkgMTYuMTAwMlYxOS4yMDAyQzQuMjk5OTkgMTkuNDc2MyA0LjUyMzg1IDE5LjcwMDIgNC43OTk5OSAxOS43MDAySDE5LjJDMTkuNDc2MSAxOS43MDAyIDE5LjcgMTkuNDc2MyAxOS43IDE5LjIwMDJWMTYuMTAwMkMxOS43IDE1LjgyNCAxOS40NzYxIDE1LjYwMDIgMTkuMiAxNS42MDAyWiIgZmlsbD0iI0QwRTFGRCIvPgo8L2c+CjxwYXRoIGQ9Ik0xMiA2LjI0OTk5QzEyLjgyODQgNi4yNDk5OSAxMy41IDYuOTIxNTcgMTMuNSA3Ljc0OTk5VjEwLjVIMTYuMjVDMTcuMDc4NCAxMC41IDE3Ljc1IDExLjE3MTYgMTcuNzUgMTJDMTcuNzUgMTIuODI4NCAxNy4wNzg0IDEzLjUgMTYuMjUgMTMuNUgxMy41VjE2LjI1QzEzLjUgMTcuMDc4NCAxMi44Mjg0IDE3Ljc1IDEyIDE3Ljc1QzExLjE3MTYgMTcuNzUgMTAuNSAxNy4wNzg0IDEwLjUgMTYuMjVWMTMuNUg3Ljc1QzYuOTIxNTcgMTMuNSA2LjI1IDEyLjgyODQgNi4yNSAxMkM2LjI1IDExLjE3MTYgNi45MjE1NyAxMC41IDcuNzUgMTAuNUgxMC41VjcuNzQ5OTlDMTAuNSA2LjkyMTU3IDExLjE3MTYgNi4yNDk5OSAxMiA2LjI0OTk5WiIgZmlsbD0iIzU1ODNCQSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIxLjUiLz4KPC9nPgo8L2c+CjxkZWZzPgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzFfNyI+CjxyZWN0IHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgZmlsbD0id2hpdGUiLz4KPC9jbGlwUGF0aD4KPGNsaXBQYXRoIGlkPSJjbGlwMV8xXzciPgo8cmVjdCB3aWR0aD0iMTgiIGhlaWdodD0iNyIgZmlsbD0id2hpdGUiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMgMTQuMykiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4K',
						addWidget: 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDI3LjEuMSwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHZlcnNpb249IjEuMSIgaWQ9ItCh0LvQvtC5XzEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHg9IjBweCIgeT0iMHB4IgoJIHZpZXdCb3g9IjAgMCAxMjAgMTIwIiBzdHlsZT0iZW5hYmxlLWJhY2tncm91bmQ6bmV3IDAgMCAxMjAgMTIwOyIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+CjxzdHlsZSB0eXBlPSJ0ZXh0L2NzcyI+Cgkuc3Qwe2ZpbGw6bm9uZTt9Cgkuc3Qxe2NsaXAtcGF0aDp1cmwoI1NWR0lEXzAwMDAwMDg3Mzc4MzczMzQ1OTA5NTYyNjIwMDAwMDAzNTQ2OTQ2MTM2NzQ5MzE1MjMxXyk7ZmlsbDojNTU4M0JBO30KCS5zdDJ7ZmlsbDpub25lO3N0cm9rZTojQjNCM0IzO3N0cm9rZS13aWR0aDo3O3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDt9Cgkuc3Qze2ZpbGw6I0QzREZFRDt9Cgkuc3Q0e2ZpbGw6bm9uZTtzdHJva2U6IzU1ODNCQTtzdHJva2Utd2lkdGg6NztzdHJva2UtbGluZWNhcDpyb3VuZDtzdHJva2UtbGluZWpvaW46cm91bmQ7fQo8L3N0eWxlPgo8Zz4KCTxyZWN0IHg9IjAuMSIgY2xhc3M9InN0MCIgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiLz4KCTxnPgoJCTxkZWZzPgoJCQk8cmVjdCBpZD0iU1ZHSURfMV8iIHg9IjE0IiB5PSIxMy41IiB3aWR0aD0iOTMiIGhlaWdodD0iOTMiLz4KCQk8L2RlZnM+CgkJPGNsaXBQYXRoIGlkPSJTVkdJRF8wMDAwMDA3NDM5OTkzNjk5OTg5MDQxNTA4MDAwMDAwNjc2Mzg4NzM1MzgwMzU1NDIyOV8iPgoJCQk8dXNlIHhsaW5rOmhyZWY9IiNTVkdJRF8xXyIgIHN0eWxlPSJvdmVyZmxvdzp2aXNpYmxlOyIvPgoJCTwvY2xpcFBhdGg+CgkJPHBhdGggc3R5bGU9ImNsaXAtcGF0aDp1cmwoI1NWR0lEXzAwMDAwMDc0Mzk5OTM2OTk5ODkwNDE1MDgwMDAwMDA2NzYzODg3MzUzODAzNTU0MjI5Xyk7ZmlsbDojNTU4M0JBOyIgZD0iTTQzLjUsNTQuNwoJCQljLTAuMy0wLjItMC43LTAuMi0xLDBsLTE4LjYsOS44Yy0wLjMsMC4yLTAuNSwwLjUtMC41LDAuOXY1LjVjMCwwLjQsMC4yLDAuNywwLjUsMC45bDE4LjYsOS45YzAuMSwwLjEsMC4zLDAuMSwwLjUsMC4xCgkJCWMwLjIsMCwwLjQsMCwwLjUtMC4xYzAuMy0wLjIsMC41LTAuNSwwLjUtMC45di02LjRjMC0wLjQtMC4yLTAuNy0wLjYtMC45TDMyLjQsNjhsMTEtNS4yYzAuNC0wLjIsMC42LTAuNSwwLjYtMC45di02LjQKCQkJQzQ0LDU1LjIsNDMuOCw1NC45LDQzLjUsNTQuNyIvPgoJCTxwYXRoIHN0eWxlPSJjbGlwLXBhdGg6dXJsKCNTVkdJRF8wMDAwMDA3NDM5OTkzNjk5OTg5MDQxNTA4MDAwMDAwNjc2Mzg4NzM1MzgwMzU1NDIyOV8pO2ZpbGw6IzU1ODNCQTsiIGQ9Ik05Ny4xLDY0LjVsLTE4LjYtOS44CgkJCWMtMC4zLTAuMi0wLjctMC4yLTEsMGMtMC4zLDAuMi0wLjUsMC41LTAuNSwwLjl2Ni4zYzAsMC40LDAuMiwwLjcsMC42LDAuOWwxMS4xLDUuM2wtMTEuMSw1LjNjLTAuMywwLjItMC42LDAuNS0wLjYsMC45djYuNAoJCQljMCwwLjQsMC4yLDAuNywwLjUsMC45YzAuMiwwLjEsMC4zLDAuMSwwLjUsMC4xYzAuMiwwLDAuMywwLDAuNS0wLjFsMTguNi05LjljMC4zLTAuMiwwLjUtMC41LDAuNS0wLjl2LTUuNAoJCQlDOTcuNiw2NSw5Ny40LDY0LjcsOTcuMSw2NC41Ii8+CgkJPHBhdGggc3R5bGU9ImNsaXAtcGF0aDp1cmwoI1NWR0lEXzAwMDAwMDc0Mzk5OTM2OTk5ODkwNDE1MDgwMDAwMDA2NzYzODg3MzUzODAzNTU0MjI5Xyk7ZmlsbDojNTU4M0JBOyIgZD0iTTY1LjgsNDkuOGgtMy45CgkJCWMtMC41LDAtMC45LDAuMy0xLDAuOGwtNi43LDM0LjFjLTAuMSwwLjMsMCwwLjYsMC4yLDAuOGMwLjIsMC4yLDAuNSwwLjQsMC44LDAuNEg1OWMwLjUsMCwwLjktMC4zLDEtMC44TDY2LjgsNTEKCQkJYzAuMS0wLjMsMC0wLjYtMC4yLTAuOEM2Ni40LDUwLDY2LjEsNDkuOCw2NS44LDQ5LjgiLz4KCTwvZz4KCTxnPgoJCTxyZWN0IHg9IjE0IiB5PSIxMy41IiBjbGFzcz0ic3QyIiB3aWR0aD0iOTMiIGhlaWdodD0iOTMiLz4KCTwvZz4KCTxyZWN0IHg9IjE1LjUiIHk9IjEzLjUiIGNsYXNzPSJzdDMiIHdpZHRoPSI5MCIgaGVpZ2h0PSIxMyIvPgoJPGc+CgkJPHJlY3QgeD0iMTQiIHk9IjEzLjUiIGNsYXNzPSJzdDQiIHdpZHRoPSI5MyIgaGVpZ2h0PSIxMyIvPgoJPC9nPgo8L2c+Cjwvc3ZnPgo=',
						removeEl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgb3BhY2l0eT0iMC42Ij4KPHBhdGggZD0iTTUuMDAwMDUgNC4zMDAwNUM0LjYxMzQ1IDQuMzAwMDUgNC4zMDAwNSA0LjYxMzQ1IDQuMzAwMDUgNS4wMDAwNVY5LjAwMDA1QzQuMzAwMDUgOS4zODY2NSA0LjYxMzQ1IDkuNzAwMDUgNS4wMDAwNSA5LjcwMDA1SDguODI1NjZDOC42NTQxMiA5LjMyMjM5IDguNTc5NDUgOC45MTU2NyA4LjYwNDggOC41MDU5QzguNjQ3MDggNy44MjI2OSA4Ljk1OTc5IDcuMjI2MDUgOS4zODA5MSA2Ljc5OTI2QzkuNDc4MjYgNi43MDA2MSA5LjU4NDk3IDYuNjA3NDQgOS43MDAwNSA2LjUyMTk1VjUuMDAwMDVDOS43MDAwNSA0LjYxMzQ1IDkuMzg2NjUgNC4zMDAwNSA5LjAwMDA1IDQuMzAwMDVINS4wMDAwNVoiIGZpbGw9IiNEMEUxRkQiLz4KPHBhdGggZD0iTTkuNzAwMDUgMTUuMTE4M0w5LjY1ODU2IDE1LjE0MTNMOS40ODc0IDE1LjM1MjFDOS4yMTkwMiAxNS42ODI1IDguOTc5MjkgMTYuMDE3NSA4LjgyMTk0IDE2LjM0MDRDOC43NDQxOCAxNi41IDguNjUxNTggMTYuNzI2NCA4LjYxNTUzIDE2Ljk5MzVDOC41NzkwMSAxNy4yNjQxIDguNTg2NTEgMTcuNzA2MiA4Ljg3OTQyIDE4LjEyNjRDOS4xMTc2MyAxOC40NjgxIDkuNDM1MzIgMTguNjM5NSA5LjcwMDA1IDE4LjcyMjNWMTlDOS43MDAwNSAxOS4zODY2IDkuMzg2NjUgMTkuNyA5LjAwMDA1IDE5LjdINS4wMDAwNUM0LjYxMzQ1IDE5LjcgNC4zMDAwNSAxOS4zODY2IDQuMzAwMDUgMTlWMTVDNC4zMDAwNSAxNC42MTM1IDQuNjEzNDUgMTQuMyA1LjAwMDA1IDE0LjNIOS4wMDAwNUM5LjM4NjY1IDE0LjMgOS43MDAwNSAxNC42MTM0IDkuNzAwMDUgMTVWMTUuMTE4M1oiIGZpbGw9IiNEMEUxRkQiLz4KPC9nPgo8cGF0aCBkPSJNNSA0LjNIOUM5LjM4NjYgNC4zIDkuNyA0LjYxMzQgOS43IDVWNi41MjE5OUMxMC4wNjEyIDYuMjUzNyAxMC41MDQ4IDYuMDYxMDggMTEgNi4wMTIxM1Y1QzExIDMuODk1NDMgMTAuMTA0NiAzIDkgM0g1QzMuODk1NDMgMyAzIDMuODk1NDMgMyA1VjlDMyAxMC4xMDQ2IDMuODk1NDMgMTEgNSAxMUg5QzkuMjI4NTMgMTEgOS40NDgxIDEwLjk2MTcgOS42NTI2NSAxMC44OTExQzkuNTE4MzUgMTAuNzIxMyA5LjM5MjU0IDEwLjU1MjcgOS4yNzYzNyAxMC4zODYyQzkuMDg2NTcgMTAuMTc0MSA4LjkzNjA0IDkuOTQzMDYgOC44MjU2NCA5LjdINUM0LjYxMzQgOS43IDQuMyA5LjM4NjYgNC4zIDlWNUM0LjMgNC42MTM0IDQuNjEzNCA0LjMgNSA0LjNaIiBmaWxsPSIjODA4MDgwIi8+CjxwYXRoIGQ9Ik0xMC44OTgzIDE0LjM2ODhDMTAuNjM0IDEzLjU3MzUgOS44ODQgMTMgOSAxM0g1QzMuODk1NDMgMTMgMyAxMy44OTU0IDMgMTVWMTlDMyAyMC4xMDQ2IDMuODk1NDMgMjEgNSAyMUg5QzEwLjEwNDYgMjEgMTEgMjAuMTA0NiAxMSAxOVYxOC42NzAxQzEwLjg1OTkgMTguNzEyOSAxMC43MTczIDE4Ljc0ODIgMTAuNTc2MyAxOC43NzA5QzEwLjQxMjUgMTguNzk3MSAxMC4xNjYyIDE4LjgyMSA5Ljg5MTYzIDE4Ljc2OTlDOS44MzI3NyAxOC43NTkgOS43NjgxNCAxOC43NDM2IDkuNyAxOC43MjIzVjE5QzkuNyAxOS4zODY2IDkuMzg2NiAxOS43IDkgMTkuN0g1QzQuNjEzNCAxOS43IDQuMyAxOS4zODY2IDQuMyAxOVYxNUM0LjMgMTQuNjEzNCA0LjYxMzQgMTQuMyA1IDE0LjNIOUM5LjM4NjYgMTQuMyA5LjcgMTQuNjEzNCA5LjcgMTVWMTUuMTE4NEw5Ljg5NjEgMTUuMDA5OEMxMC4xOTUzIDE0Ljg0NDIgMTAuNTMzMyAxNC42Mjc1IDEwLjg5ODMgMTQuMzY4OFoiIGZpbGw9IiM4MDgwODAiLz4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMi4wNzkxIDcuNzc1ODJDMTIuNjE1IDguOTkyNyAxMy45NTc0IDEwLjY1OTQgMTUuNSAxMi4yMjM4QzE3LjA0MjUgMTAuNjU5NCAxOC4zODQ5IDguOTkyNjkgMTguOTIwOSA3Ljc3NTgyQzIwLjA1MDggNi42MzA3MSAyMS43NTkgOC4zNjE4OCAyMC42MjkxIDkuNTA2OThDMTkuODE1IDEwLjcwNjkgMTguMzM0NiAxMi4xMTggMTYuNzMyMiAxMy40MTI4QzE4LjA0NTMgMTQuNjE4MyAxOS4zODcyIDE1LjY1OTYgMjAuNDI1NyAxNi4yMzQ2QzIyLjM4NTMgMTguNjQ3NiAxOC45Nzg2IDE2Ljk2MjYgMTUuNSAxNC4zNjg5QzEyLjAyMTQgMTYuOTYyNiA4LjYxNDY1IDE4LjY0NzYgMTAuNTc0MyAxNi4yMzQ2QzExLjYxMyAxNS42NTk2IDEyLjk1NDcgMTQuNjE4MyAxNC4yNjc4IDEzLjQxMjhDMTIuNjY1NSAxMi4xMTggMTEuMTg1IDEwLjcwNjkgMTAuMzcwOSA5LjUwNjk4QzkuMjQwOTkgOC4zNjE4OCAxMC45NDkyIDYuNjMwNzEgMTIuMDc5MSA3Ljc3NTgyWiIgZmlsbD0iI0Q4N0I0RSIvPgo8L3N2Zz4K',
						moveStart: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEzLjcwODggMjAuMDI4OUMxMy40ODA2IDIwLjI1NyAxMy4xMTEgMjAuMjU3IDEyLjg4MjggMjAuMDI4OUwxMC40NjQ5IDE3LjYxMDlDMTAuMTY2NCAxNy4zMTI5IDEwLjE2NjQgMTYuODI5MyAxMC40NjQ0IDE2LjUzMDlMMTIuODgyOCAxNC4xMTI5QzEzLjExMSAxMy44ODQ4IDEzLjQ4MDYgMTMuODg0OCAxMy43MDg4IDE0LjExMjlMMTMuOTYzMyAxNC4zNjc0QzE0LjE5MTQgMTQuNTk1NSAxNC4xOTE0IDE0Ljk2NTIgMTMuOTYzMyAxNS4xOTMzTDEyLjg0OSAxNi4zMDc2SDE3LjA1ODZDMTguMzAwOCAxNi4zMDc2IDE5LjM1ODQgMTUuMzQxOSAxOS40MDI4IDE0LjEwMDZDMTkuNDQ4OSAxMi43OTczIDE4LjQwNjMgMTEuNzI2NSAxNy4xMTM1IDExLjcyNjVIMTYuOTMzOEMxNi42MTExIDExLjcyNjUgMTYuMzUgMTEuNDY1IDE2LjM1IDExLjE0MjhWMTAuNzgzN0MxNi4zNSAxMC40NjEgMTYuNjExNiAxMC4yIDE2LjkzMzggMTAuMkgxNy4wMzc5QzE5LjE3ODUgMTAuMTk5MSAyMC45NzE1IDExLjk1MDggMjAuOTMwMiAxNC4wOTA5QzIwLjg5MDcgMTYuMTY1MiAxOS4xOTcxIDE3LjgzNDIgMTcuMTEzMSAxNy44MzQySDEyLjg0ODlMMTMuOTYzMiAxOC45NDg1QzE0LjE5MTMgMTkuMTc2NiAxNC4xOTEzIDE5LjU0NjMgMTMuOTYzMiAxOS43NzQ0TDEzLjcwODggMjAuMDI4OVoiIGZpbGw9IiM1NTgzQkEiLz4KPHBhdGggZD0iTTcuNjg0NTIgMTNDNy42NTIzMiAxMy40OTc3IDcuNjI3MzIgMTQuMDcwNiA3LjYwOTQyIDE0LjcxODdDNy41OTUwMiAxNS4zNjY5IDcuNTg3OTIgMTYuMDU2MSA3LjU4NzkyIDE2Ljc4NjZWMTcuNjg5QzcuNTg3OTIgMTguNTA1NCA3LjYwMDQyIDE5LjA1MzIgNy42MjU1MiAxOS4zMzI1QzcuNjUwNTIgMTkuNjExOCA3LjY5NzEyIDE5LjgwMTYgNy43NjUxMiAxOS45MDE4QzcuODQ3NTIgMjAuMDI3MiA3Ljk1ODUyIDIwLjExNDkgOC4wOTgxMiAyMC4xNjVDOC4yNDEzMiAyMC4yMTUxIDguNDkyMDIgMjAuMjQwMiA4Ljg1MDEyIDIwLjI0MDJWMjAuOTExNkM4LjI5MTUyIDIwLjg3OTQgNy44MTUyMiAyMC44NTc5IDcuNDIxNDIgMjAuODQ3MUM3LjAyNzUyIDIwLjgzMjggNi42ODczMiAyMC44MjU3IDYuNDAwOTIgMjAuODI1N0M2LjE5MzIyIDIwLjgyNTcgNS45MTM5MiAyMC44MzI4IDUuNTYzMDIgMjAuODQ3MUM1LjIxNTY1IDIwLjg1NzkgNC43NDY1OCAyMC44Nzk0IDQuMTU1NzYgMjAuOTExNlYyMC4yNDAyQzQuNjMxOTkgMjAuMjQwMiA0Ljk0MTczIDIwLjIxNTEgNS4wODQ5NiAyMC4xNjVDNS4yMzE3NyAyMC4xMTQ5IDUuMzQ2MzUgMjAuMDI3MiA1LjQyODcyIDE5LjkwMThDNS41MDAzMiAxOS43ODczIDUuNTQ4NjIgMTkuNTUwOSA1LjU3MzcyIDE5LjE5MjlDNS42MDI0MiAxOC44MzQ4IDUuNjE2NzIgMTguMDA3NiA1LjYxNjcyIDE2LjcxMTRDNS42MTY3MiAxNi4zMTA0IDUuNjEzMTIgMTUuOTA1OCA1LjYwNTkyIDE1LjQ5NzZDNS42MDI0MiAxNS4wODU4IDUuNTk1MjIgMTQuNjY4NiA1LjU4NDQyIDE0LjI0NjFDNS4zMzM4MiAxNC4yNDYxIDUuMDgzMTcgMTQuMjUxNSA0LjgzMjUyIDE0LjI2MjJDNC41ODU0NCAxNC4yNzMgNC4zMzMgMTQuMjg5MSA0LjA3NTE5IDE0LjMxMDVMNCAxMy41NTMyQzQuNjQ0NTMgMTMuNDg4OCA1LjI3Mjk0IDEzLjQxMTggNS44ODUyMiAxMy4zMjIzQzYuNTAxMTIgMTMuMjI5MiA3LjEwMDkyIDEzLjEyMTcgNy42ODQ1MiAxM1oiIGZpbGw9IiM1NTgzQkEiLz4KPHBhdGggZD0iTTExLjU1MTMgOS4xNzE0QzExLjg1OTIgOS4xNzUgMTIuMTQ5MiA5LjE3ODUgMTIuNDIxNCA5LjE4MjFDMTIuNjk3MSA5LjE4MjEgMTIuOTU2NyA5LjE4MjEgMTMuMjAwMiA5LjE4MjFDMTMuOTEyNyA5LjE4MjEgMTQuMzU4NSA5LjEyMyAxNC41Mzc2IDkuMDA0OUMxNC43MjAyIDguODgzMSAxNC44NTQ1IDguNjUwNCAxNC45NDA0IDguMzA2NkwxNS42MjI1IDguNDc4NUMxNS40OTM2IDguODQ3MyAxNS4zNzkxIDkuMjM0IDE1LjI3ODggOS42Mzg3QzE1LjE4MjEgMTAuMDM5NyAxNS4wOTggMTAuNDY0IDE1LjAyNjQgMTAuOTExNkMxNC40MjEyIDEwLjg3NTggMTMuODk0OCAxMC44NTA3IDEzLjQ0NzIgMTAuODM2NEMxMi45OTk3IDEwLjgyMjEgMTIuNTgwNyAxMC44MTQ5IDEyLjE5MDQgMTAuODE0OUMxMS44MDM3IDEwLjgxNDkgMTEuMzgzIDEwLjgyMjEgMTAuOTI4MiAxMC44MzY0QzEwLjQ3NyAxMC44NTA3IDkuOTI5MiAxMC44NzU4IDkuMjg0NyAxMC45MTE2TDkgMTAuMjQwMkMxMC4xMjQzIDkuMzg0NCAxMC45OTggOC41NTkxIDExLjYyMTEgNy43NjQyQzEyLjI0NDEgNi45NjU3IDEyLjU1NTYgNi4yNzk5IDEyLjU1NTYgNS43MDdDMTIuNTU1NiA1LjM1OTcgMTIuNDQyOSA1LjA3NSAxMi4yMTczIDQuODUzQzExLjk5MTcgNC42MzEgMTEuNzAzNCA0LjUyIDExLjM1MjUgNC41MkMxMS4wNjI1IDQuNTIgMTAuNzg4NiA0LjYwOTUgMTAuNTMwNyA0Ljc4ODZDMTAuMjc2NSA0Ljk2NCAxMC4wMzg0IDUuMjMwOCA5LjgxNjQgNS41ODg5TDkuMDMyMiA1LjA5NDdDOS40NzI2IDQuMzU3MSA5LjkyNTYgMy44MjM2IDEwLjM5MTEgMy40OTQxQzEwLjg2MDIgMy4xNjQ3IDExLjM5NzMgMyAxMi4wMDI0IDNDMTIuODAwOSAzIDEzLjQ1NjIgMy4yMjU2IDEzLjk2ODIgMy42NzY4QzE0LjQ4MzkgNC4xMjc5IDE0Ljc0MTcgNC42OTkxIDE0Ljc0MTcgNS4zOTAxQzE0Ljc0MTcgNS45NTk1IDE0LjUyNSA2LjUxMjcgMTQuMDkxOCA3LjA0OThDMTMuNjU4NSA3LjU4MzMgMTIuODExNyA4LjI5MDUgMTEuNTUxMyA5LjE3MTRaIiBmaWxsPSIjODA4MDgwIi8+Cjwvc3ZnPgo=',
						moveEnd: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyLjI4NDUgMy4wODgzOEMxMi4yNTIzIDMuNTg2MSAxMi4yMjczIDQuMTU5MDIgMTIuMjA5NCA0LjgwNzEzQzEyLjE5NSA1LjQ1NTI0IDEyLjE4NzkgNi4xNDQ1MyAxMi4xODc5IDYuODc1VjcuNzc3MzRDMTIuMTg3OSA4LjU5Mzc1IDEyLjIwMDQgOS4xNDE2IDEyLjIyNTUgOS40MjA5QzEyLjI1MDUgOS43MDAyIDEyLjI5NzEgOS44ODk5NyAxMi4zNjUxIDkuOTkwMjNDMTIuNDQ3NSAxMC4xMTU2IDEyLjU1ODUgMTAuMjAzMyAxMi42OTgxIDEwLjI1MzRDMTIuODQxMyAxMC4zMDM1IDEzLjA5MiAxMC4zMjg2IDEzLjQ1MDEgMTAuMzI4NlYxMUMxMi44OTE1IDEwLjk2NzggMTIuNDE1MiAxMC45NDYzIDEyLjAyMTQgMTAuOTM1NUMxMS42Mjc1IDEwLjkyMTIgMTEuMjg3MyAxMC45MTQxIDExLjAwMDkgMTAuOTE0MUMxMC43OTMyIDEwLjkxNDEgMTAuNTEzOSAxMC45MjEyIDEwLjE2MyAxMC45MzU1QzkuODE1NjMgMTAuOTQ2MyA5LjM0NjU2IDEwLjk2NzggOC43NTU3NCAxMVYxMC4zMjg2QzkuMjMxOTcgMTAuMzI4NiA5LjU0MTcxIDEwLjMwMzUgOS42ODQ5NCAxMC4yNTM0QzkuODMxNzUgMTAuMjAzMyA5Ljk0NjMzIDEwLjExNTYgMTAuMDI4NyA5Ljk5MDIzQzEwLjEwMDMgOS44NzU2NSAxMC4xNDg2IDkuNjM5MzIgMTAuMTczNyA5LjI4MTI1QzEwLjIwMjQgOC45MjMxOCAxMC4yMTY3IDguMDk2MDMgMTAuMjE2NyA2Ljc5OThDMTAuMjE2NyA2LjM5ODc2IDEwLjIxMzEgNS45OTQxNCAxMC4yMDU5IDUuNTg1OTRDMTAuMjAyNCA1LjE3NDE1IDEwLjE5NTIgNC43NTcgMTAuMTg0NCA0LjMzNDQ3QzkuOTMzNzkgNC4zMzQ0NyA5LjY4MzE1IDQuMzM5ODQgOS40MzI1IDQuMzUwNTlDOS4xODU0MiA0LjM2MTMzIDguOTMyOTggNC4zNzc0NCA4LjY3NTE3IDQuMzk4OTNMOC41OTk5OCAzLjY0MTZDOS4yNDQ1MSAzLjU3NzE1IDkuODcyOTIgMy41MDAxNiAxMC40ODUyIDMuNDEwNjRDMTEuMTAxMSAzLjMxNzU1IDExLjcwMDkgMy4yMTAxMiAxMi4yODQ1IDMuMDg4MzhaIiBmaWxsPSIjODA4MDgwIi8+CjxwYXRoIGQ9Ik0xNi44MTQ1IDE5LjE3MTRDMTcuMTIyNCAxOS4xNzUgMTcuNDEyNCAxOS4xNzg1IDE3LjY4NDYgMTkuMTgyMUMxNy45NjAzIDE5LjE4MjEgMTguMjE5OSAxOS4xODIxIDE4LjQ2MzQgMTkuMTgyMUMxOS4xNzU5IDE5LjE4MjEgMTkuNjIxNyAxOS4xMjMgMTkuODAwOCAxOS4wMDQ5QzE5Ljk4MzQgMTguODgzMSAyMC4xMTc3IDE4LjY1MDQgMjAuMjAzNiAxOC4zMDY2TDIwLjg4NTcgMTguNDc4NUMyMC43NTY4IDE4Ljg0NzMgMjAuNjQyMyAxOS4yMzQgMjAuNTQyIDE5LjYzODdDMjAuNDQ1MyAyMC4wMzk3IDIwLjM2MTIgMjAuNDY0IDIwLjI4OTYgMjAuOTExNkMxOS42ODQ0IDIwLjg3NTggMTkuMTU4IDIwLjg1MDcgMTguNzEwNCAyMC44MzY0QzE4LjI2MjkgMjAuODIyMSAxNy44NDM5IDIwLjgxNDkgMTcuNDUzNiAyMC44MTQ5QzE3LjA2NjkgMjAuODE0OSAxNi42NDYyIDIwLjgyMjEgMTYuMTkxNCAyMC44MzY0QzE1Ljc0MDIgMjAuODUwNyAxNS4xOTI0IDIwLjg3NTggMTQuNTQ3OSAyMC45MTE2TDE0LjI2MzIgMjAuMjQwMkMxNS4zODc1IDE5LjM4NDQgMTYuMjYxMiAxOC41NTkxIDE2Ljg4NDMgMTcuNzY0MkMxNy41MDczIDE2Ljk2NTcgMTcuODE4OCAxNi4yNzk5IDE3LjgxODggMTUuNzA3QzE3LjgxODggMTUuMzU5NyAxNy43MDYxIDE1LjA3NSAxNy40ODA1IDE0Ljg1M0MxNy4yNTQ5IDE0LjYzMSAxNi45NjY2IDE0LjUyIDE2LjYxNTcgMTQuNTJDMTYuMzI1NyAxNC41MiAxNi4wNTE4IDE0LjYwOTUgMTUuNzkzOSAxNC43ODg2QzE1LjUzOTcgMTQuOTY0IDE1LjMwMTYgMTUuMjMwOCAxNS4wNzk2IDE1LjU4ODlMMTQuMjk1NCAxNS4wOTQ3QzE0LjczNTggMTQuMzU3MSAxNS4xODg4IDEzLjgyMzYgMTUuNjU0MyAxMy40OTQxQzE2LjEyMzQgMTMuMTY0NyAxNi42NjA1IDEzIDE3LjI2NTYgMTNDMTguMDY0MSAxMyAxOC43MTk0IDEzLjIyNTYgMTkuMjMxNCAxMy42NzY4QzE5Ljc0NzEgMTQuMTI3OSAyMC4wMDQ5IDE0LjY5OTEgMjAuMDA0OSAxNS4zOTAxQzIwLjAwNDkgMTUuOTU5NSAxOS43ODgyIDE2LjUxMjcgMTkuMzU1IDE3LjA0OThDMTguOTIxNyAxNy41ODMzIDE4LjA3NDkgMTguMjkwNSAxNi44MTQ1IDE5LjE3MTRaIiBmaWxsPSIjNTU4M0JBIi8+CjxwYXRoIGQ9Ik0xMC4yOTEyIDIwLjAyODlDMTAuNTE5NCAyMC4yNTcgMTAuODg5IDIwLjI1NyAxMS4xMTcyIDIwLjAyODlMMTMuNTM1MSAxNy42MTA5QzEzLjgzMzYgMTcuMzEyOSAxMy44MzM2IDE2LjgyOTMgMTMuNTM1NiAxNi41MzA5TDExLjExNzIgMTQuMTEyOUMxMC44ODkgMTMuODg0OCAxMC41MTk0IDEzLjg4NDggMTAuMjkxMiAxNC4xMTI5TDEwLjAzNjcgMTQuMzY3NEM5LjgwODYgMTQuNTk1NSA5LjgwODYgMTQuOTY1MiAxMC4wMzY3IDE1LjE5MzNMMTEuMTUxIDE2LjMwNzZINi45NDEzN0M1LjY5OTE4IDE2LjMwNzYgNC42NDE1NSAxNS4zNDE5IDQuNTk3MjEgMTQuMTAwNkM0LjU1MTA2IDEyLjc5NzMgNS41OTM2OSAxMS43MjY1IDYuODg2NDYgMTEuNzI2NUg3LjA2NjI0QzcuMzg4ODggMTEuNzI2NSA3LjY0OTk3IDExLjQ2NSA3LjY0OTk3IDExLjE0MjhWMTAuNzgzN0M3LjY0OTk3IDEwLjQ2MSA3LjM4ODQ0IDEwLjIgNy4wNjYyNCAxMC4ySDYuOTYyMDZDNC44MjE0NyAxMC4xOTkxIDMuMDI4NDYgMTEuOTUwOCAzLjA2OTc2IDE0LjA5MDlDMy4xMDkzMiAxNi4xNjUyIDQuODAyOSAxNy44MzQyIDYuODg2OSAxNy44MzQySDExLjE1MTFMMTAuMDM2OCAxOC45NDg1QzkuODA4NyAxOS4xNzY2IDkuODA4NyAxOS41NDYzIDEwLjAzNjggMTkuNzc0NEwxMC4yOTEyIDIwLjAyODlaIiBmaWxsPSIjNTU4M0JBIi8+Cjwvc3ZnPgo=',
						editGrid: 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iODAwcHgiIGhlaWdodD0iODAwcHgiIHZpZXdCb3g9IjAgMCAyNCAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj4KICAgIDxnIHN0cm9rZT0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPgogICAgICAgIDxnIGZpbGw9IiMyMTIxMjEiIGZpbGwtcnVsZT0ibm9uemVybyI+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik0yMC43NTI5LDEyLjYzNzYgQzIyLjA3MSwxMy41NzkxIDIyLjIyODIsMTUuNDc4OCAyMS4wODI4LDE2LjYyNDIgTDE2LjE0NjksMjEuNTYwMiBDMTUuODk5MSwyMS44MDggMTUuNTk3LDIxLjk5NDcgMTUuMjY0NSwyMi4xMDU1IEwxMi42OTIyLDIyLjk2MyBDMTEuNjgyNiwyMy4yOTk1IDEwLjc0MTEsMjIuMzAxIDExLjEzNjMsMjEuMzEyOSBMMTIuMzc3MSwxOC4yMTA4IEMxMi41MDY5LDE3Ljg4NjMgMTIuNzAxMywxNy41OTE2IDEyLjk0ODQsMTcuMzQ0NCBMMTcuMzc1NywxMi45MTcxIEMxOC4yODE4LDEyLjAxMSAxOS43MTAyLDExLjg5MjggMjAuNzUyOSwxMi42Mzc2IFogTTE3Ljc1LDMgQzE5LjU0NDksMyAyMSw0LjQ1NTA3IDIxLDYuMjUgTDIxLDExLjYxMTYgQzIwLjUyOTgsMTEuMzQ3NiAyMC4wMTcyLDExLjE5NzkgMTkuNSwxMS4xNTkzIEwxOS41LDEwIEwxNS41LDEwIEwxNS41LDEzLjM3ODYgTDEzLjM3ODYsMTUuNSBMMTAsMTUuNSBMMTAsMTkuNSBMMTAuNzg0NCwxOS41IEwxMC4xODUzLDIxIEwxMC4xODUzLDIxIEw2LjI1LDIxIEM0LjQ1NTA3LDIxIDMsMTkuNTQ0OSAzLDE3Ljc1IEwzLDYuMjUgQzMsNC40NTUwNyA0LjQ1NTA3LDMgNi4yNSwzIEwxNy43NSwzIFogTTguNSwxNS41IEw0LjUsMTUuNSBMNC41LDE3Ljc1IEM0LjUsMTguNjY4MTc1IDUuMjA3MTA4NzUsMTkuNDIxMTkyNSA2LjEwNjQ3MjU2LDE5LjQ5NDE5ODggTDYuMjUsMTkuNSBMOC41LDE5LjUgTDguNSwxNS41IFogTTguNSwxMCBMNC41LDEwIEw0LjUsMTQgTDguNSwxNCBMOC41LDEwIFogTTE0LDEwIEwxMCwxMCBMMTAsMTQgTDE0LDE0IEwxNCwxMCBaIE04LjUsNC41IEw2LjI1LDQuNSBDNS4yODM1LDQuNSA0LjUsNS4yODM1IDQuNSw2LjI1IEw0LjUsOC41IEw4LjUsOC41IEw4LjUsNC41IFogTTE3Ljc1LDQuNSBMMTUuNSw0LjUgTDE1LjUsOC41IEwxOS41LDguNSBMMTkuNSw2LjI1IEMxOS41LDUuMzMxODI1IDE4Ljc5Mjg5MTMsNC41Nzg4MDc1IDE3Ljg5MzUyNzQsNC41MDU4MDExOSBMMTcuNzUsNC41IFogTTE0LDQuNSBMMTAsNC41IEwxMCw4LjUgTDE0LDguNSBMMTQsNC41IFoiPjwvcGF0aD4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPg==',
						listEmpty: 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz48IS0tIFVwbG9hZGVkIHRvOiBTVkcgUmVwbywgd3d3LnN2Z3JlcG8uY29tLCBHZW5lcmF0b3I6IFNWRyBSZXBvIE1peGVyIFRvb2xzIC0tPg0KPHN2ZyB3aWR0aD0iODAwcHgiIGhlaWdodD0iODAwcHgiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4NCjxwYXRoIGQ9Ik0xNSAxOC41TDIwIDEzLjVNMjAgMTguNUwxNSAxMy41IiBzdHJva2U9IiM4MDgwODAiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4NCjxwYXRoIGQ9Ik0yMSA2TDMgNiIgc3Ryb2tlPSIjODA4MDgwIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+DQo8cGF0aCBkPSJNMjEgMTBMMyAxMCIgc3Ryb2tlPSIjODA4MDgwIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+DQo8cGF0aCBkPSJNMTEgMTRMMyAxNCIgc3Ryb2tlPSIjODA4MDgwIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+DQo8cGF0aCBkPSJNMTEgMThIMyIgc3Ryb2tlPSIjODA4MDgwIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+DQo8L3N2Zz4=',
						storage: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjUiIGhlaWdodD0iMjUiIHZpZXdCb3g9IjAgMCAyNSAyNSIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9IkVUTC1SaWJib24iPgo8ZyBpZD0iVmVjdG9yIj4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMi40OTk4IDQuMjVDMTQuODA4NiA0LjMyNjAxIDE3LjA3ODEgNC44NjkxMSAxOS4xNzEyIDUuODQ2NDlDMTkuNDM5OSA1Ljk3Mjc2IDE5LjY2NjggNi4xNzM0OSAxOS44MjQ5IDYuNDI0ODZDMTkuOTgzIDYuNjc2MjIgMjAuMDY1NyA2Ljk2NzY2IDIwLjA2MzEgNy4yNjQ1OVY5LjgzOTE5QzE5Ljc0NjQgOS4zOTI2MiAxOS4yNDk4IDkuMDY4OTYgMTguNjMxMiA5LjAyNDA5QzE4LjQzNyA5IDE4LjIxODQgOSAxNy45OTk5IDlDMTcuNzgxMyA5IDE3LjU4NyA5IDE3LjM2ODUgOS4wMjQwOUMxNi40NDkxIDkuMDkwNzkgMTUuNzk5IDkuNzczMzkgMTUuNjA5MSAxMC41NjAxQzE0LjU4OTMgMTAuNzgzNSAxMy41NDgzIDEwLjkxMDkgMTIuNDk5OCAxMC45MzkyQzEwLjM0NzcgMTAuODgxMSA4LjIyNzM3IDEwLjQwNTUgNi4yNTY1OCA5LjUzODkyVjEyLjk4MTZDNy40OTY2MSAxMy41NzM0IDguODA1MjggMTMuOTk5OSAxMC4xNDkgMTQuMjUyOUMxMC4wNDE4IDE0Ljc0NzUgMTAuMTQ1NSAxNS4yNDQxIDEwLjM5MzQgMTUuNjUzMUM4Ljk3MDggMTUuNDMxOCA3LjU3OTk3IDE1LjAyNjIgNi4yNTY1OCAxNC40NDQzVjE3LjczNTRDNi4yNTY2OSAxNy43Nzc3IDYuMjY4MzggMTcuODE5MiA2LjI5MDM5IDE3Ljg1NTRDNi4zMTI0IDE3Ljg5MTYgNi4zNDM4OSAxNy45MjEgNi4zODE0NSAxNy45NDA1QzcuNjkxOSAxOC41NTI3IDkuMDc3NDQgMTguOTgwMyAxMC40OTg1IDE5LjIxMzZDMTAuMjMzMyAxOS41ODUzIDEwLjA4MzIgMjAuMDM3NyAxMC4xMTYyIDIwLjUwMzVDOC42MzcxOCAyMC4yNDQ4IDcuMTk1MjMgMTkuNzkxNyA1LjgyODQ3IDE5LjE1MzVDNS41NTk3MiAxOS4wMjcyIDUuMzMyODMgMTguODI2NSA1LjE3NDc0IDE4LjU3NTFDNS4wMTY2NSAxOC4zMjM4IDQuOTMzOTkgMTguMDMyMyA0LjkzNjU4IDE3LjczNTRWNy4yNjQ1OUM0LjkzMzk5IDYuOTY3NjYgNS4wMTY2NSA2LjY3NjIyIDUuMTc0NzQgNi40MjQ4NkM1LjMzMjgzIDYuMTczNDkgNS41NTk3MiA1Ljk3Mjc2IDUuODI4NDcgNS44NDY0OUM3LjkyMTU4IDQuODY5MTEgMTAuMTkxIDQuMzI2MDEgMTIuNDk5OCA0LjI1Wk0xMi40OTk4IDUuNTg3ODRDMTAuMzg0OCA1LjY2MDU4IDguMzA2NTEgNi4xNjExOSA2LjM5MDM3IDcuMDU5NDZDNi4zNTQzNyA3LjA3NDgzIDYuMzIzMDYgNy4wOTk0MSA2LjI5OTU4IDcuMTMwNzJDNi4yNzYwOSA3LjE2MjA0IDYuMjYxMjcgNy4xOTg5OCA2LjI1NjU4IDcuMjM3ODRWOC4wNDA1NEM4LjIxMDkzIDguOTczMjggMTAuMzM1OCA5LjQ5NTM4IDEyLjQ5OTggOS41NzQ1OUMxNC42NjM5IDkuNDk1MzggMTYuNzg4NyA4Ljk3MzI4IDE4Ljc0MzEgOC4wNDA1NFY3LjI2NDU5QzE4Ljc0MyA3LjIyMjI2IDE4LjczMTMgNy4xODA3NyAxOC43MDkzIDcuMTQ0NkMxOC42ODczIDcuMTA4NDQgMTguNjU1OCA3LjA3OSAxOC42MTgyIDcuMDU5NDZDMTYuNjk4NCA2LjE2MjU5IDE0LjYxNzUgNS42NjIwNyAxMi40OTk4IDUuNTg3ODRaIiBmaWxsPSIjNkM3NTdEIi8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMTcuOTk5OCAxMS42N0MxNy44NTk4IDExLjY3IDE3LjY5OTggMTEuNjcgMTcuNTU5OCAxMS42ODk4QzE3LjM3OTkgMTEuNzA5NiAxNy4xOTk5IDExLjg0ODQgMTcuMTU5OSAxMi4xMjYxTDE3LjA5OTkgMTIuNTAyOEMxNi45OTk5IDEzLjE1NzIgMTYuNTM5OSAxMy42NTMgMTYuMDQgMTMuOTEwOEMxNS45NiAxMy45NTA0IDE1Ljg4IDEzLjk5MDEgMTUuODIgMTQuMDI5OEMxNS4zNCAxNC4zMjcyIDE0LjY4IDE0LjQ4NTggMTQuMDYwMSAxNC4yMjgxTDEzLjcwMDEgMTQuMDg5MkMxMy40NjAxIDEzLjk5MDEgMTMuMjIwMSAxNC4wNjk0IDEzLjEyMDIgMTQuMjI4MUMxMi45NjAyIDE0LjQ2NiAxMi44MDAyIDE0LjcyMzggMTIuNjgwMiAxNC45ODE2QzEyLjYwMDIgMTUuMTQwMiAxMi42NDAyIDE1LjM3ODIgMTIuODYwMiAxNS41MzY4TDEzLjE2MDEgMTUuNzc0OEMxMy42ODAxIDE2LjE5MTIgMTMuODgwMSAxNi44MjU4IDEzLjg2MDEgMTcuMzgxVjE3LjY1ODZDMTMuODgwMSAxOC4yMzM3IDEzLjY4MDEgMTguODY4MyAxMy4xNjAxIDE5LjI2NDlMMTIuODYwMiAxOS41MDI4QzEyLjY2MDIgMTkuNjYxNSAxMi42MjAyIDE5Ljg5OTQgMTIuNjgwMiAyMC4wNTgxQzEyLjgwMDIgMjAuMzE1OSAxMi45NjAyIDIwLjU3MzYgMTMuMTIwMiAyMC44MTE2QzEzLjIyMDEgMjAuOTUwNCAxMy40NDAxIDIxLjAyOTcgMTMuNzAwMSAyMC45NTA0TDE0LjA2MDEgMjAuODExNkMxNC42OCAyMC41NzM2IDE1LjM0IDIwLjcxMjUgMTUuODIgMjEuMDA5OUMxNS45IDIxLjA0OTYgMTUuOTYgMjEuMDg5MiAxNi4wNCAyMS4xMjg5QzE2LjUzOTkgMjEuNDA2NSAxNi45OTk5IDIxLjg4MjQgMTcuMDk5OSAyMi41MzY4TDE3LjE1OTkgMjIuOTEzNkMxNy4xOTk5IDIzLjE3MTQgMTcuMzc5OSAyMy4zMyAxNy41NTk4IDIzLjM0OTlDMTcuNjk5OCAyMy4zNjk3IDE3Ljg1OTggMjMuMzY5NyAxNy45OTk4IDIzLjM2OTdDMTguMTM5OCAyMy4zNjk3IDE4LjI5OTggMjMuMzY5NyAxOC40Mzk4IDIzLjM0OTlDMTguNjE5OCAyMy4zMyAxOC43OTk4IDIzLjE5MTIgMTguODM5OCAyMi45MTM2TDE4Ljg5OTggMjIuNTM2OEMxOC45OTk3IDIxLjg4MjQgMTkuNDU5NyAyMS4zODY3IDE5Ljk1OTcgMjEuMTI4OUMyMC4wMzk3IDIxLjA4OTIgMjAuMTE5NyAyMS4wNDk2IDIwLjE3OTcgMjEuMDA5OUMyMC42NTk2IDIwLjcxMjUgMjEuMzE5NiAyMC41NTM4IDIxLjkzOTYgMjAuODExNkwyMi4yOTk1IDIwLjk1MDRDMjIuNTM5NSAyMS4wNDk2IDIyLjc3OTUgMjAuOTcwMiAyMi44Nzk1IDIwLjgxMTZDMjMuMDM5NSAyMC41NzM2IDIzLjE5OTUgMjAuMzE1OSAyMy4zMTk1IDIwLjA1ODFDMjMuMzk5NSAxOS44OTk0IDIzLjM1OTUgMTkuNjYxNSAyMy4xMzk1IDE5LjUwMjhMMjIuODM5NSAxOS4yNjQ5QzIyLjMxOTUgMTguODQ4NCAyMi4xMTk1IDE4LjIxMzkgMjIuMTM5NSAxNy42NTg2VjE3LjM4MUMyMi4xMTk1IDE2LjgwNTkgMjIuMzE5NSAxNi4xNzE0IDIyLjgzOTUgMTUuNzc0OEwyMy4xMzk1IDE1LjUzNjhDMjMuMzM5NSAxNS4zNzgyIDIzLjM3OTUgMTUuMTQwMiAyMy4zMTk1IDE0Ljk4MTZDMjMuMTk5NSAxNC43MjM4IDIzLjAzOTUgMTQuNDY2IDIyLjg3OTUgMTQuMjI4MUMyMi43Nzk1IDE0LjA4OTIgMjIuNTU5NSAxNC4wMDk5IDIyLjI5OTUgMTQuMDg5MkwyMS45Mzk2IDE0LjIyODFDMjEuMzE5NiAxNC40NjYgMjAuNjU5NiAxNC4zMjcyIDIwLjE3OTcgMTQuMDI5OEMyMC4wOTk3IDEzLjk5MDEgMjAuMDM5NyAxMy45NTA0IDE5Ljk1OTcgMTMuOTEwOEMxOS40NTk3IDEzLjYzMzEgMTguOTk5NyAxMy4xNTcyIDE4Ljg5OTggMTIuNTAyOEwxOC44Mzk4IDEyLjEyNjFDMTguNzk5OCAxMS44NjgzIDE4LjYxOTggMTEuNzA5NiAxOC40Mzk4IDExLjY4OThDMTguMjk5OCAxMS42NyAxOC4xMzk4IDExLjY3IDE3Ljk5OTggMTEuNjdaTTE3LjQ3OTkgMTAuNTE5OEMxNy42NTk4IDEwLjUgMTcuODE5OCAxMC41IDE3Ljk5OTggMTAuNUMxOC4xNzk4IDEwLjUgMTguMzU5OCAxMC41IDE4LjUxOTggMTAuNTE5OEMxOS4zMzk3IDEwLjU3OTMgMTkuODk5NyAxMS4yMzM3IDE5Ljk5OTcgMTEuOTQ3NkwyMC4wNTk3IDEyLjMyNDRDMjAuMDc5NyAxMi41MjI3IDIwLjIzOTcgMTIuNzQwOCAyMC40OTk2IDEyLjg3OTZDMjAuNTk5NiAxMi45MzkxIDIwLjY5OTYgMTIuOTc4OCAyMC43Nzk2IDEzLjAzODNDMjEuMDM5NiAxMy4xOTY5IDIxLjI5OTYgMTMuMjE2NyAyMS40Nzk2IDEzLjEzNzRMMjEuODM5NiAxMi45OTg2QzIyLjUxOTUgMTIuNzQwOCAyMy4zNTk1IDEyLjg3OTYgMjMuODE5NCAxMy41NTM4QzI0LjAxOTQgMTMuODMxNCAyNC4xOTk0IDE0LjE0ODcgMjQuMzM5NCAxNC40NjZDMjQuNjk5NCAxNS4xOTk3IDI0LjM5OTQgMTUuOTkyOSAyMy44Mzk0IDE2LjQ0OUwyMy41Mzk0IDE2LjY4N0MyMy4zNzk1IDE2LjgwNTkgMjMuMjc5NSAxNy4wNDM5IDIzLjI3OTUgMTcuMzQxNEMyMy4yNzk1IDE3LjQwMDggMjMuMjc5NSAxNy40NjAzIDIzLjI3OTUgMTcuNUMyMy4yNzk1IDE3LjUzOTcgMjMuMjc5NSAxNy42MTkgMjMuMjc5NSAxNy42NTg2QzIzLjI3OTUgMTcuOTU2MSAyMy4zNzk1IDE4LjE5NDEgMjMuNTM5NCAxOC4zMTNMMjMuODM5NCAxOC41NTFDMjQuNDE5NCAxOC45ODczIDI0LjY5OTQgMTkuODAwMyAyNC4zMzk0IDIwLjUzNEMyNC4xNzk0IDIwLjg1MTMgMjMuOTk5NCAyMS4xNDg3IDIzLjgxOTQgMjEuNDQ2MkMyMy4zNTk1IDIyLjEyMDQgMjIuNTE5NSAyMi4yNTkyIDIxLjgzOTYgMjIuMDAxNEwyMS40Nzk2IDIxLjg2MjZDMjEuMjc5NiAyMS43ODMzIDIxLjAzOTYgMjEuODAzMSAyMC43Nzk2IDIxLjk2MThDMjAuNjc5NiAyMi4wMjEyIDIwLjU5OTYgMjIuMDgwNyAyMC40OTk2IDIyLjEyMDRDMjAuMjM5NyAyMi4yNTkyIDIwLjA3OTcgMjIuNDc3MyAyMC4wNTk3IDIyLjY3NTZMMTkuOTk5NyAyMy4wNTI0QzE5Ljg5OTcgMjMuNzY2MyAxOS4zMzk3IDI0LjQyMDcgMTguNTE5OCAyNC40ODAyQzE4LjMzOTggMjQuNSAxOC4xNzk4IDI0LjUgMTcuOTk5OCAyNC41QzE3LjgxOTggMjQuNSAxNy42Mzk4IDI0LjUgMTcuNDc5OSAyNC40ODAyQzE2LjY1OTkgMjQuNDIwNyAxNi4wOTk5IDIzLjc2NjMgMTYgMjMuMDUyNEwxNS45NCAyMi42NzU2QzE1LjkyIDIyLjQ3NzMgMTUuNzYgMjIuMjU5MiAxNS41IDIyLjEyMDRDMTUuNCAyMi4wNjA5IDE1LjMgMjIuMDIxMiAxNS4yMiAyMS45NjE4QzE0Ljk2IDIxLjgwMzEgMTQuNyAyMS43ODMzIDE0LjUyMDEgMjEuODYyNkwxNC4xNjAxIDIyLjAwMTRDMTMuNDgwMSAyMi4yNTkyIDEyLjY0MDIgMjIuMTIwNCAxMi4xODAyIDIxLjQ0NjJDMTEuOTgwMiAyMS4xNjg2IDExLjgwMDIgMjAuODUxMyAxMS42NjAyIDIwLjUzNEMxMS4zMDAzIDE5LjgwMDMgMTEuNjAwMyAxOS4wMDcxIDEyLjE2MDIgMTguNTUxTDEyLjQ2MDIgMTguMzEzQzEyLjYyMDIgMTguMTk0MSAxMi43MjAyIDE3Ljk1NjEgMTIuNzIwMiAxNy42NTg2QzEyLjcyMDIgMTcuNTk5MiAxMi43MjAyIDE3LjUzOTcgMTIuNzIwMiAxNy41QzEyLjcyMDIgMTcuNDYwMyAxMi43MjAyIDE3LjM4MSAxMi43MjAyIDE3LjM0MTRDMTIuNzIwMiAxNy4wNDM5IDEyLjYyMDIgMTYuODA1OSAxMi40NjAyIDE2LjY4N0wxMi4xNjAyIDE2LjQ0OUMxMS41ODAzIDE2LjAxMjcgMTEuMzAwMyAxNS4xOTk3IDExLjY2MDIgMTQuNDY2QzExLjgyMDIgMTQuMTQ4NyAxMi4wMDAyIDEzLjg1MTMgMTIuMTgwMiAxMy41NTM4QzEyLjY0MDIgMTIuODc5NiAxMy40ODAxIDEyLjc0MDggMTQuMTYwMSAxMi45OTg2TDE0LjUyMDEgMTMuMTM3NEMxNC43MiAxMy4yMTY3IDE0Ljk2IDEzLjE5NjkgMTUuMjIgMTMuMDM4M0MxNS4zMiAxMi45Nzg4IDE1LjQgMTIuOTE5MyAxNS41IDEyLjg3OTZDMTUuNzYgMTIuNzQwOCAxNS45MiAxMi41MjI3IDE1Ljk0IDEyLjMyNDRMMTYgMTEuOTQ3NkMxNi4wOTk5IDExLjIzMzcgMTYuNjU5OSAxMC41NzkzIDE3LjQ3OTkgMTAuNTE5OFpNMTcuOTk5OCAxNS43NzQ4QzE3LjAxOTkgMTUuNzc0OCAxNi4yMzk5IDE2LjU2OCAxNi4yMzk5IDE3LjUxOThDMTYuMjM5OSAxOC40NzE3IDE3LjAzOTkgMTkuMjY0OSAxNy45OTk4IDE5LjI2NDlDMTguOTc5NyAxOS4yNjQ5IDE5Ljc1OTcgMTguNDcxNyAxOS43NTk3IDE3LjUxOThDMTkuNzU5NyAxNi41NjggMTguOTc5NyAxNS43NzQ4IDE3Ljk5OTggMTUuNzc0OFpNMTUuMDYgMTcuNTE5OEMxNS4wNiAxNS45MTM2IDE2LjM3OTkgMTQuNjA0OCAxNy45OTk4IDE0LjYwNDhDMTkuNjE5NyAxNC42MDQ4IDIwLjkzOTYgMTUuOTEzNiAyMC45Mzk2IDE3LjUxOThDMjAuOTM5NiAxOS4xMjYxIDE5LjYxOTcgMjAuNDM0OCAxNy45OTk4IDIwLjQzNDhDMTYuMzU5OSAyMC40MzQ4IDE1LjA2IDE5LjEyNjEgMTUuMDYgMTcuNTE5OFoiIGZpbGw9IiM2Qzc1N0QiLz4KPC9nPgo8L2c+Cjwvc3ZnPg=='
					},
					sheet: null
				};

				self.$el = {
					head: $(self.options.document).find('head'),
					body: $(self.options.document).find('body'),
					arGridColumns: Array.from({ length: self.options.widget.gpGrid.columns }, (_, index) => index + 1),
					editGrid: $(self.options.document).find('visiology-designer-sidebar-smart-forms-button'),
					modal: $(`
						<ui-dialog class="dialog-element with-header hidden" data-rmc-component="dashboard-grid" data-rmc-toggle="modal">
							<p-dialog class="ui-dialog">
								<div class="p-dialog-mask p-overlay-mask" style="position: fixed; height: 100%; width: 100%; left: 0px; top: 0px; display: flex; justify-content: center; align-items: center; pointer-events: auto; z-index: 11101;">
									<div class="p-dialog" role="dialog" style="width: 828px; height: 640px; min-width: calc(100% - 136px); min-height: calc(100% - 112px); display: flex; flex-direction: column; pointer-events: auto; z-index: 11102;">
										<div class="p-dialog-header">
											<div class="header">
												<span class="header-text">${self.widget.header}</span>
											</div>
										</div>
										<div class="p-dialog-content">
											<div class="corner-buttons located-inside">
												<div class="corner-button button-maximize">
													<i class="maximize-icon"></i>
												</div>
												<div class="corner-button button-close">
													<i class="close-icon"></i>
												</div>
											</div>
											<div class="dialog-body"></div>
										</div>
									</div>
								</div>
							</p-dialog>
						</ui-dialog>`),
					preview: null,
					tabs: {
						column: null,
						group: null,
						row: null,
						widget: null,
						widgets: null
					},
					tools: {
						addColumn: null,
						addGroup: null,
						addRow: null,
						addWidget: null,
						removeEl: null,
						moveStart: null,
						moveEnd: null
					}
				};

				self.localStorageSet(self, self.options.storage);
				self.addVendorToHead(self);
				self.addStyleToHead(self);
				self.changeButton(self);
			}
		}
	}

	addStyleToHead(self) {
		$(self.options.document).find('#style-dashboardGrid').remove();

		let stringCssFromJson = '';

		stringCssFromJson += self.styleModalBase(self);

		let css = `
			/* Стили для компонента "${self.widget.header}" */

			${stringCssFromJson}`,
			head = self.options.document.head || self.options.document.getElementsByTagName('head')[0],
			style = self.options.document.createElement('style');

		style.id = 'style-dashboardGrid';
		head.appendChild(style);

		style.type = 'text/css';
		if (style.styleSheet) {
			style.styleSheet.cssText = css;
		} else {
			style.appendChild(self.options.document.createTextNode(css));
		}
	}

	addVendorToHead(self) {
		Object.keys(self.options.vendors).forEach(key => {
			let obVendor = self.options.vendors[`${key}`];

			if (obVendor.hasOwnProperty('styles') && Array.isArray(obVendor.styles) && obVendor.styles.length) {
				obVendor.styles.forEach(url => {
					if (self.$el.head.find(`link[href="${url}"]`).length == 0) {
						self.$el.head.append(
							$('<link/>', {
								attr: {
									rel: 'stylesheet',
									href: `${url}`
								}
							})
						);
					}
				});
			}
		});
	}

	changeButton(self) {
		if (!(self.$el.editGrid.hasClass('dashboard-grid'))) {
			let contentSelector = `.content${((self.$el.editGrid.find('.content-text').length) ? '-text' : '')}`;

			self.$el.editGrid.find('*').addBack().off();
			self.$el.editGrid.find(`${contentSelector}`).html(self.widget.header);
			self.$el.editGrid.find('.icons img').attr({
				'src': self.widget.icons.editGrid,
				'width': '26px',
				'height': '26px'
			});

			self.$el.editGrid.find('.ui-item-actions-panel')
				.on('click', function(e) {
					e.stopPropagation();
					e.preventDefault();

					self.showModal(self);
				})
				.hover(
					function() {
						setTimeout(function() {
							let $tooltip = $(self.options.document).find('.tooltip-text');

							if ($tooltip.length) {
								$tooltip.html(self.widget.header);
							}
						}, 0);
					},
					function() {}
				);

			self.$el.editGrid.addClass('dashboard-grid');
		}
	}

	showModal(self) {
		if (self.isActive(self)) {
			self.options.storage = self.localStorageGet(self);

			if (!(self.$el.editGrid.children('.dialog-element').length)) {
				self.$el.editGrid.append(self.$el.modal);
				self.$el.modal = self.$el.editGrid.children('.dialog-element');

				self.$el.modal
					.on('click', '.button-maximize', function(e) {
						self.$el.modal.find('.p-dialog').toggleClass('p-dialog-maximized');
						$(e.currentTarget).find('i').toggleClass('maximize-icon minimize-icon');
					})
					.on('click', '.button-close', function(e) {
						self.$el.body.removeClass('p-overflow-hidden');
						self.$el.modal.addClass('hidden');
					});
			}

			if (self.$el.modal.hasClass('hidden')) {
				self.$el.body.addClass('p-overflow-hidden');
				self.$el.modal.removeClass('hidden');

				self.renderModalContent(self);
			}
		}
	}

	styleModalBase(self) {
		return `
			/* Стили прогресс бара */
			.dashboard-grid .ui-item-actions-panel .container .progress {
				--dbg-progress-bg: var(--surface-200);
			}

			.dashboard-grid .ui-item-actions-panel .container:hover .progress {
				--dbg-progress-bg: var(--surface-50);
			}

			.dashboard-grid .ui-item-actions-panel .container:active .progress {
				--dbg-progress-bg: var(--surface-100);
			}

			.progress[data-rmc-component="dashboard-grid"] {
				--dbg-corner: calc(1% * var(--dbg-progress, 0));
				pointer-events: none;
				position: absolute;
				width: 56px;
				height: 56px;
				top: 0;
				left: 0;
				background-image: radial-gradient(
						circle,
						var(--dbg-progress-bg) 0% 40%,
						var(--dbg-progress-bg),
						transparent 45% 65%,
						var(--dbg-progress-bg),
						var(--dbg-progress-bg) 70%
					),
					conic-gradient(
						var(--dbg-corner-color) 0% var(--dbg-corner),
						transparent var(--dbg-corner)
					);
				border-radius: 6px 0 0 6px;
				z-index: 0;
			}

			.progress[data-rmc-component="dashboard-grid"] + img {
				z-index: 1;
			}

			/* Стили модальной формы, общие */
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] {
				--p-dialog-background: transparent;
				--ui-dialog-background: var(--surface-0);
				--ui-dialog-header-padding: 20px 20px 16px;
				--ui-dialog-content-padding: 0 20px 20px;
				--ui-dialog-content-scroll-button-height: 0;
				--ui-dialog-body-scroll-margin: 3px;
				--ui-dialog-footer-padding: 24px;
				--ui-dialog-border-radius: 6px;
				--ui-dialog-header-border-bottom: unset;
				--ui-dialog-border: none;
				--ui-dialog-width: auto;
				--ui-dialog-height: auto;
				--ui-dialog-max-height: 90%;
				--ui-dialog-backdrop-filter: none;
				--ui-dialog-shadow: 0 2px 12px 0 rgba(0, 0, 0, .1);
				--ui-dialog-position: relative;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .p-dialog {
				background: var(--ui-dialog-background);
				background: var(--bluegray-50);
				-webkit-backdrop-filter: var(--ui-dialog-backdrop-filter);
				backdrop-filter: var(--ui-dialog-backdrop-filter);
				box-shadow: var(--ui-dialog-shadow);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .p-dialog:not(.p-dialog-maximized) {
				position: var(--ui-dialog-position);
				width: var(--ui-dialog-width);
				height: var(--ui-dialog-height);
				max-height: var(--ui-dialog-max-height);
				border: var(--ui-dialog-border);
				border-radius: var(--ui-dialog-border-radius);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .p-dialog-header {
				display: flex;
				justify-content: center;
				padding: var(--ui-dialog-header-padding);
				background-color: inherit;
				border-top-right-radius: inherit;
				border-top-left-radius: inherit;
				border-bottom: var(--ui-dialog-header-border-bottom);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .header-text {
				color: var(--surface-750);
				font-family: Inter;
				font-size: 18px;
				font-style: normal;
				font-weight: 700;
				line-height: 21px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .p-dialog-content {
				overflow: hidden;
				margin-right: unset;
				padding: var(--ui-dialog-content-padding);
				background-color: inherit;
				border-bottom-right-radius: inherit;
				border-bottom-left-radius: inherit;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .corner-buttons {
				position: absolute;
				display: flex;
				gap: 0;
				width: 0;
				height: 0;
				top: 10px;
				right: 74px;
				z-index: 1000;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .corner-buttons .corner-button {
				cursor: pointer;
				display: flex;
				justify-content: center;
				align-items: center;
				width: 32px;
				height: 32px;
				padding: 10px;
				border-radius: 50%;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .corner-buttons .corner-button:hover {
				background: var(--yellow-100);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .corner-buttons .corner-button:hover i {
				background-color: var(--yellow-700);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .corner-buttons .corner-button:active {
				background: var(--yellow-200);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .corner-buttons .corner-button:active i {
				background-color: var(--yellow-800);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .ui-dialog-body-content {
				width: 100%;
				font-size: 14px;
				font-style: normal;
				font-weight: 400;
				line-height: 21px;
				color: var(--surface-750);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dialog-body {
				height: 100%;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid {
				display: flex;
				gap: 20px;
				width: 100%;
				height: 100%;
				font-size: 14px;
				color: var(--surface-500);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__column {
				display: flex;
				flex-direction: column;
				gap: 12px;
				width: 100%;
				height: 100%;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__column .panelGrid__header,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__column .panelGrid__footer {
				flex: 0 0 auto;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__column .panelGrid__list {
				flex: 1 1 auto;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__header {
				align-items: center;
				font-family: Inter;
				font-size: 14px;
				font-weight: 700;
				color: var(--colors_gray-550);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__footer {
				display: flex;
				align-items: center;
				gap: 6px;
				flex-grow: 0;
				flex-shrink: 0;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__footer .btn {
				--ui-button-border-radius: 6px;
				--ui-small-button-border-radius: 4px;
				--ui-button-min-width: 50px;
				--ui-button-padding: 10px 12px;
				cursor: pointer;
				min-width: var(--ui-button-min-width);
				height: 38px;
				font-size: 14px;
				font-weight: 700;
				padding: var(--ui-button-padding);
				outline: none;
				border-radius: var(--ui-button-border-radius);
				-webkit-user-select: none;
				user-select: none;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__footer .btn-primary {
				color: var(--surface-0);
				background-color: var(--yellow-600);
				border: 1px solid var(--yellow-700);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__footer .btn-primary:hover {
				background-color: var(--yellow-700);
				border-color: var(--yellow-800);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__footer .btn-primary:active {
				background-color: var(--yellow-800);
				border-color: var(--yellow-900);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__footer .btn-default {
				color: #495057;
				background: #fafafa;
				border: 1px solid #ced4da;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__footer .btn-default:hover {
				background-color: var(--surface-100);
				border-color: var(--surface-400);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__footer .btn-default:active {
				background-color: var(--surface-200);
				border-color: var(--surface-400);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__footer .btn-link {
				color: var(--yellow-600);
				background: none;
				border: none;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__footer .btn-link:hover {
				background-color: var(--yellow-600_a4);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__footer .btn-link:active {
				background-color: var(--yellow-800_a16);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__grid,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__sidebar {
				display: flex;
				height: 100%;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__grid {
				flex: 1 1 auto;
				min-width: calc(75% - 20px);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__sidebar {
				flex: 0 0 auto;
				width: 25%;
				max-width: 400px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__list {
				display: flex;
				height: calc(100% - 29px);
				flex-direction: column;
				justify-content: flex-start;
				align-items: center;
				gap: 12px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__list:not(.panelGrid__list--empty):not(.panelGrid__list--visible) {
				overflow-y: auto;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__list .gridContainer {
				flex: 1 1 auto;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__list--empty {
				justify-content: center;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__element {
				pointer-events: none;
				display: flex;
				flex-direction: column;
				gap: 8px;
				width: 100%;
				color: var(--bluegray-300);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__element__header,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__element__tags__item span {
				font-family: Monaco;
				color: var(--surface-750);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__element__header {
				display: flex;
				align-items: center;
				gap: 8px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__element__header img {
				flex: 0 0 auto;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__element__header span,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__element__tags__item {
				overflow: hidden;
				text-overflow: ellipsis;
				white-space: nowrap;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__element__header span {
				flex: 1 1 auto;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .gridContainer {
				display: flex;
				flex-direction: column;
				gap: 12px;
				width: 100%;
				height: 100%;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .gridContainer__tools,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .gridContainer__preview {
				display: flex;
				background: var(--surface-0);
				border-radius: 6px;
				box-shadow: 0 1px 3px #0000001f, 0 1px 1px #00000024, 0 2px 1px -1px #00000005;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .gridContainer__tools {
				flex: 0 0 auto;
				align-items: center;
				position: relative;
				width: 100%;
				padding: 0 12px;
				overflow-y: auto;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .gridContainer__tools__delimiter {
				width: 1px;
				min-width: 1px;
				height: 28px;
				margin: 0 14px;
				background-color: var(--surface-250);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .gridContainer__tools__button {
				cursor: pointer;
				display: flex;
				flex-direction: column;
				justify-content: center;
				align-items: center;
				text-align: center;
				padding: 6px 8px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .gridContainer__tools__button:hover {
				background-color: var(--surface-100);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .gridContainer__tools__button.disabled {
				pointer-events: none;
				opacity: .4;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .gridContainer__tools__button.disabled .icon-block {
				opacity: .4;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .gridContainer__tools__button .text-btn {
				font-size: 12px;
				font-weight: 600;
				line-height: 17px;
				color: var(--surface-650);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .gridContainer__tools__button img {
				width: 24px;
				height: 24px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .gridContainer__preview {
				flex: 1 1 auto;
				width: 100%;
				height: calc(100% - 68px);
				min-height: 0;
				overflow: hidden;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] [class^="dGrid__"].storage {
				position: relative;
				padding-top: 28px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] [class^="dGrid__"].storage:before {
				pointer-events: none;
				content: 'Настройки применены';
				position: absolute;
				display: block;
				max-width: calc(100% - 6px);
				height: 20px;
				top: 3px;
				left: 3px;
				font-size: 12px;
				line-height: 20px;
				overflow: hidden;
				text-overflow: ellipsis;
				white-space: nowrap;
				padding-left: 24px;
				background-image: url(${self.widget.icons.storage});
				background-repeat: no-repeat;
				background-position: 0 50%;
				background-size: 20px;
				z-index: 1;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__row,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__col,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__group,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__widget {
				display: flex;
				width: 100%;
				gap: 12px;
				padding: 12px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element__container {
				display: flex;
				width: 100%;
				justify-content: flex-start;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid {
				height: 100%;
				flex-wrap: nowrap;
				flex-direction: column;
				justify-content: flex-start;
				align-items: flex-start;
				overflow: auto;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid .tools-button,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid .tools-button i {
				width: 24px;
				height: 24px;
				vertical-align: top;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid .tools-button {
				cursor: pointer;
				line-height: 24px;
				text-align: center;
				border-radius: 50%;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid .tools-button i {
				padding: 4px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid .tools-button:hover {
				background-color: var(--yellow-100);
				box-shadow: 0 0 0 2.8px var(--yellow-100);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid .tools-button:hover i {
				color: var(--yellow-700);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid .tools-button:active {
				background-color: var(--yellow-200);
				box-shadow: 0 0 0 2.8px var(--yellow-200);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid .tools-button:active i {
				color: var(--yellow-800);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid .tools-button + .dGrid__row {
				margin-top: 4px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] [class^="dGrid__"].active {
				background-color: var(--yellow-50);
				border-color: var(--yellow-600);
				box-shadow: 0 0 0 2.8px var(--yellow-100);
				z-index: 1;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__row--group {
				width: 100%;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__row,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__col,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__group,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__widget {
				cursor: pointer;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__row {
				gap: 0;
				flex-wrap: nowrap;
				justify-content: flex-start;
				align-items: stretch;
				background-color: var(--bluegray-50);
				border: 1px solid var(--surface-250);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__col {
				width: calc((1 / 12) * 100%);
				flex: 1 1 auto;
				flex-direction: column;
				justify-content: flex-start;
				align-items: stretch;
				margin-right: -1px;
				background-color: #D0E1FD;
				border: 1px solid #5583BA;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__col:not(.direction-row) .dGrid__element__container {
				flex: 1 1 auto;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__col.direction-row {
				flex-direction: row;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__col.w-custom {
				flex-grow: 0;
				flex-shrink: 0;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__col.dGrid__col--relative {
				position: relative;
				min-height: 214px;
				align-items: stretch;
			}

			${self.$el.arGridColumns.map(col => {
				return `
					[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__col.w-custom.col-${col} {
						width: calc((${parseInt(col)} / ${parseInt(self.options.widget.gpGrid.columns)}) * 100%);
					}`;
			}).join('\n')}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__group {
				justify-content: center;
				align-items: center;
				background-color: var(--bluegray-50);
				border: 1px dashed var(--surface-750);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__widget {
				width: 100px;
				flex: 1 1 auto;
				justify-content: flex-start;
				align-items: center;
				gap: 8px;
				overflow: hidden;
				background: var(--surface-0);
				border-radius: 6px;
				box-shadow: 0 1px 3px var(--bluegray-300), 0 1px 1px var(--bluegray-300), 0 2px 1px -1px var(--bluegray-300);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__widget.active {
				box-shadow: 0 1px 3px var(--yellow-500), 0 1px 1px var(--yellow-300), 0 2px 1px -1px var(--yellow-100);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position {
				position: absolute;
				width: auto;
				z-index: 2;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position .dGrid__group,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position .dGrid__widget {
				width: 48px;
				padding: 10px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position .dGrid__group.storage,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position .dGrid__widget.storage {
				width: 64px;
				padding-top: 10px;
				padding-left: 28px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position .dGrid__group.storage:before,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position .dGrid__widget.storage:before {
				width: 24px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position[data-matrix] {
				transform-origin: 50% 50%;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position[data-matrix="[[1,0,0],[0,0,0],[0,0,0]]"] {
				top: 0;
				left: 0;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position[data-matrix="[[0,1,0],[0,0,0],[0,0,0]]"] {
				top: 0;
				left: 50%;
				transform: translateX(-50%);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position[data-matrix="[[0,0,1],[0,0,0],[0,0,0]]"] {
				top: 0;
				right: 0;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position[data-matrix="[[0,0,0],[1,0,0],[0,0,0]]"] {
				top: 50%;
				left: 0;
				transform: translateY(-50%);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position[data-matrix="[[0,0,0],[0,1,0],[0,0,0]]"] {
				top: 50%;
				left: 50%;
				transform: translateX(-50%) translateY(-50%);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position[data-matrix="[[0,0,0],[0,0,1],[0,0,0]]"] {
				top: 50%;
				right: 0;
				transform: translateY(-50%);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position[data-matrix="[[0,0,0],[0,0,0],[1,0,0]]"] {
				left: 0;
				bottom: 0;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position[data-matrix="[[0,0,0],[0,0,0],[0,1,0]]"] {
				left: 50%;
				bottom: 0;
				transform: translateX(-50%);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position[data-matrix="[[0,0,0],[0,0,0],[0,0,1]]"] {
				right: 0;
				bottom: 0;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position[data-matrix].dGrid__element--margin {
				padding: 12px;
				background: linear-gradient(135deg, var(--surface-650) 0%, var(--surface-650) 8%, transparent 8%, transparent 42%, var(--surface-650) 42%, var(--surface-650) 58%, transparent 58%, transparent 92%, var(--surface-650) 92%, var(--surface-650) 100%);
				background-position: 50% 50%;
				background-repeat: repeat;
				background-size: 14px 14px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position .panelGrid__element__header span,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__element--position .panelGrid__element__tags {
				display: none;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .dGrid__widget .panelGrid__element {
				padding: 0;
				background: transparent;
				box-shadow: none;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] #panelGrid__tab--column .panelGrid__list,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] #panelGrid__tab--group .panelGrid__list,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] #panelGrid__tab--row .panelGrid__list,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] #panelGrid__tab--widget .panelGrid__list {
				padding: 12px;
				background: var(--surface-0);
				border-radius: 6px;
				box-shadow: 0 1px 3px #0000001f, 0 1px 1px #00000024, 0 2px 1px -1px #00000005;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__tabs,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .panelGrid__tab {
				width: 100%;
				height: 100%;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container {
				width: 100%;
				display: flex;
				flex-direction: column;
				gap: 15px;
				color: #495057;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .p-inputtext {
				font-family: Inter;
				font-size: 1rem;
				color: #495057;
				background: #fff;
				padding: .5rem;
				border: 1px solid #ced4da;
				transition: background-color .2s,color .2s,border-color .2s,box-shadow .2s;
				appearance: none;
				border-radius: 3px;
				--p-inputtext-padding-y: .5rem;
				--p-inputtext-padding-x: .5rem;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .p-inputtext:enabled:hover {
				border-color: var(--primary-color);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .p-component.p-inputtext:enabled:focus {
				outline: 0 none;
				outline-offset: 0;
				box-shadow: none;
				border-color: var(--primary-color);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .p-inputtext.ng-dirty.ng-invalid {
				border-color: #f44336;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .p-inputtext.p-inputtext-sm {
				font-size: .875rem;
				padding: .4375rem;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .p-inputtext.p-inputtext-lg {
				font-size: 1.25rem;
				padding: .625rem;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .p-inputtext.p-component:enabled:focus {
				box-shadow: none;
				border-color: inherit;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .p-inputtext.p-component:enabled:hover {
				border-color: inherit;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .group-container--disabled,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .field-container--disabled,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .field-container--disabled + .field-container {
				user-select: none;
				pointer-events: none;
				position: relative;
				opacity: 0.75;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .group-container--disabled:before,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .field-container--disabled:after {
				content: '';
				position: absolute;
				opacity: 0.25;
				background: linear-gradient(135deg, var(--surface-650) 0%, var(--surface-650) 8%, transparent 8%, transparent 42%, var(--surface-650) 42%, var(--surface-650) 58%, transparent 58%, transparent 92%, var(--surface-650) 92%, var(--surface-650) 100%);
				background-color: var(--surface-0);
				background-position: 50% 50%;
				background-repeat: repeat;
				background-size: 14px 14px;
				z-index: 1;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .group-container--disabled:before {
				width: 100%;
				height: 100%;
				top: 0;
				left: 0;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .field-container--disabled:after {
				top: -0.3rem;
				left: -10rem;
				right: -10rem;
				bottom: -0.3rem;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .group-element {
				display: flex;
				flex-direction: column;
				color: #495057;
				background: #f8f9fa;
				border-radius: 3px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .group-element .group-element-header {
				user-select: none;
				position: relative;
				font-size: 14px;
				line-height: 20px;
				color: var(--p-text-color);
				padding: 6px 16px;
				background: var(--surface-250);
				border: 1px solid var(--colors_gray-400);
				border-radius: 3px 3px 0 0;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .group-element .group-element-header:before {
				content: '';
				position: absolute;
				display: block;
				height: 2px;
				left: 1px;
				right: 1px;
				top: 100%;
				border-top: 1px solid var(--surface-400);
				border-bottom: 1px solid var(--surface-0);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .group-element .group-element-header .text {
				display: block;
				width: 100%;
				overflow: hidden;
				text-overflow: ellipsis;
				white-space: nowrap;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .group-element .group-element-header--switch {
				padding-right: 58px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .group-element .group-element-header--switch .switch-container {
				position: absolute;
				width: 34px;
				top: 6px;
				right: 16px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .group-element .group-element-content {
				display: flex;
				flex-direction: column;
				gap: 0.6rem;
				color: #495057;
				padding: 1rem;
				background: var(--surface-100);
				border: 1px solid #dee2e6;
				border-radius: 0 0 3px 3px;
				border-top: none;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .group-element .group-element-content .field-container + .field-container:before {
				content: '';
				display: block;
				width: 100%;
				height: 2px;
				margin-bottom: 0.5rem;
				border-top: 1px solid var(--surface-400);
				border-bottom: 1px solid var(--surface-0);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .input-container,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .select-container {
				display: flex;
				flex-direction: column;
				justify-content: flex-start;
				gap: 5px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .input-container .description-element,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .select-container .description-element {
				display: flex;
				align-items: center;
				font-size: 14px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .select-container .select-element {
				cupsor: pointer;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .input-container .input-element,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .select-container .select-element {
				width: 100%;
				height: 38px;
				font-size: 14px;
				line-height: 16px;
				overflow: hidden;
				text-overflow: ellipsis;
				white-space: nowrap;
				outline: none !important;
				padding: 10px 12px;
				border: 1px solid var(--colors_gray-400);
				border-radius: 6px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .input-container .input-element:disabled,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .select-container .select-element:disabled {
				opacity: 1;
				color: unset;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .input-container .input-element:hover,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .select-container .select-element:hover {
				border-color: inherit;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .switch-container {
				display: flex;
				flex-direction: row;
				align-items: center;
				justify-content: flex-start;
				gap: 10px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .switch-container .switch {
				position: relative;
				display: flex;
				align-items: center;
				width: 34px;
				min-width: 34px;
				height: 20px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .switch-container .slider {
				cursor: pointer;
				position: absolute;
				background-color: var(--colors_gray-400);
				border: 2px solid var(--colors_gray-400);
				border-radius: 34px;
				box-shadow: 0 0 0px 1px var(--surface-400), 0 0 0px 2px var(--surface-0);
				inset: 0;
				transition: .4s;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .switch-container .slider:before {
				content: '';
				position: absolute;
				width: 14px;
				height: 14px;
				top: 1px;
				left: 1px;
				background-color: var(--surface-0);
				border-radius: 50%;
				transition: .4s;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .switch-container .description-element {
				display: flex;
				align-items: center;
				max-width: calc(100% - 44px);
				font-size: 14px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .switch-container input:checked + .slider {
				background-color: var(--colors_yellow-300);
				border: 2px solid var(--colors_yellow-300);
				box-shadow: 0 0 0px 1px var(--colors_yellow-400), 0 0 0px 2px var(--surface-0);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .switch-container input:checked + .slider:before {
				transform: translate(14px);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .toggle-container {
				display: inline-flex;
				flex-direction: row;
				font-family: Inter;
				font-size: 1rem;
				font-weight: 400;
				color: #495057;
				vertical-align: bottom;
				outline-color: transparent;
				user-select: none;
				background-color: var(--surface-0);
				border: 1px solid var(--colors_gray-400);
				border-radius: 4px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .toggle-container .toggle {
				cursor: pointer;
				position: relative;
				display: inline-flex;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .toggle-container .toggle-element {
				transition: background-color .2s, color .2s, border-color .2s, box-shadow .2s;
				line-height: 18px;
				padding: 4px 8px;
				border-radius: 4px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .toggle-container .toggle-element:hover {
				color: #495057;
				background: #e9ecef;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .toggle-container input {
				pointer-events: none;
				position: absolute;
				top: 0px;
				left: 0px;
				opacity: 0;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .toggle-container input:checked + .toggle-element {
				color: #212529;
				background: var(--primary-color);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .position-container {
				display: flex;
				flex-direction: column;
				justify-content: flex-start;
				gap: 5px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .position-container .position-wrap {
				width: 100%;
				max-width: 200px;
				padding: 12px;
				background: var(--surface-0);
				border-radius: 6px;
				box-shadow: 0 1px 3px var(--bluegray-300), 0 1px 1px var(--bluegray-300), 0 2px 1px -1px var(--bluegray-300);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .position-container .position-element {
				position: relative;
				width: 100%;
				padding-top: 100%;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .position-container .position-grid,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .position-container .position-row {
				display: flex;
				flex-wrap: nowrap;
				justify-content: space-between;
				gap: 12px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .position-container .position-grid {
				position: absolute;
				flex-direction: column;
				width: 100%;
				height: 100%;
				top: 0;
				left: 0;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .position-container .position-cell {
				cursor: pointer;
				position: relative;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .position-container .position-cell input {
				pointer-events: none;
				position: absolute;
				top: 0px;
				left: 0px;
				opacity: 0;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .position-container .position-cell input:checked + .position-element {
				background-color: var(--yellow-200);
				border-color: var(--yellow-600);
				box-shadow: 0 1px 3px var(--yellow-500), 0 1px 1px var(--yellow-300), 0 2px 1px -1px var(--yellow-100);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .position-container .position-cell .position-element {
				display: block;
				width: 28px;
				height: 28px;
				background: var(--bluegray-50);
				border-radius: 6px;
				box-shadow: 0 1px 3px var(--bluegray-300), 0 1px 1px var(--bluegray-300), 0 2px 1px -1px var(--bluegray-300);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .margin-container {
				display: flex;
				flex-direction: column;
				justify-content: flex-start;
				gap: 5px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .margin-container .margin-wrap {
				display: inline-block;
				width: 192px;
				height: 156px;
				padding: 52px 70px;
				background: linear-gradient(135deg, var(--surface-650) 0%, var(--surface-650) 8%, transparent 8%, transparent 42%, var(--surface-650) 42%, var(--surface-650) 58%, transparent 58%, transparent 92%, var(--surface-650) 92%, var(--surface-650) 100%);
				background-color: var(--surface-0);
				background-position: 50% 50%;
				background-repeat: repeat;
				background-size: 14px 14px;
				border-radius: 6px;
				box-shadow: 0 1px 3px var(--bluegray-300), 0 1px 1px var(--bluegray-300), 0 2px 1px -1px var(--bluegray-300);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .margin-container .margin-element {
				position: relative;
				width: 52px;
				height: 52px;
				padding: 12px;
				background: var(--surface-0);
				border-radius: 6px;
				box-shadow: 0 1px 3px #0000001f, 0 1px 1px #00000024, 0 2px 1px -1px #00000005;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .margin-container .margin-input {
				position: absolute;
				width: 40px;
				text-align: center;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .margin-container .margin-input.margin-input--top,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .margin-container .margin-input.margin-input--bottom {
				left: 50%;
				transform: translateX(-50%);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .margin-container .margin-input.margin-input--left,
			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .margin-container .margin-input.margin-input--right {
				top: 50%;
				transform: translateY(-50%);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .margin-container .margin-input.margin-input--top {
				bottom: 100%;
				margin-bottom: 15px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .margin-container .margin-input.margin-input--left {
				right: 100%;
				margin-right: 15px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .margin-container .margin-input.margin-input--right {
				left: 100%;
				margin-left: 15px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .margin-container .margin-input.margin-input--bottom {
				top: 100%;
				margin-top: 15px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .panelGrid__element[data-el-role="widget-in-group"] {
				pointer-events: auto;
				width: auto;
				margin-left: -10px;
				margin-right: -10px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .panelGrid__element[data-el-role="widget-in-group"] .description-element {
				gap: 12px;
				justify-content: space-between;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .panelGrid__element[data-el-role="widget-in-group"] .group-element-content {
				flex-direction: row;
				flex-wrap: wrap;
				overflow: hidden;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .panelGrid__element[data-el-role="widget-in-group"] .group-element-content [data-field-role="input"] {
				flex: 1 1 auto;
				width: calc(100% - 78px);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .panelGrid__element[data-el-role="widget-in-group"] .group-element-content [data-field-role="toggle"] {
				flex: 0 0 auto;
				width: 68px;
				padding-top: 26px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .panelGrid__element[data-el-role="widget-in-group"] .group-element-content [data-field-role]:before {
				display: none;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .form-container .panelGrid__element--widget {
				padding: 12px;
				background: var(--surface-0);
				border-radius: 6px;
				box-shadow: 0 1px 3px var(--bluegray-300), 0 1px 1px var(--bluegray-300), 0 2px 1px -1px var(--bluegray-300);
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .select2-container {
				width: 100% !important;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .select2-container .select2-selection--single {
				height: 38px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .select2-container .select2-selection--single .select2-selection__rendered {
				padding-top: 4px;
				padding-left: 12px;
				padding-bottom: 4px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .select2-container .select2-selection--single .select2-selection__arrow {
				height: 36px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .select2-container .select2-selection--single .select2-selection__clear {
				height: 36px;
				line-height: 36px;
				padding: 0px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .select2-container .select2-results__option {
				line-height: 20px;
				padding: 4px 12px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .select2-container .select2-search--dropdown {
				padding: 6px 8px;
			}

			[data-rmc-component="dashboard-grid"][data-rmc-toggle="modal"] .select2-container .select2-search--dropdown .select2-search__field {
				line-height: 20px;
				padding: 4px 8px;
				border-radius: 4px;
			}
			`;
	}

	getStoreWidgetGridData(self) {
		return [];
	}

	async renderModalContent(self) {
		let $content = {
			panelTools: '',
			panelGrid: {
				main: $('<div/>', {
					class: 'panelGrid',
					html: [
						$('<div/>', { class: 'panelGrid__grid' }),
						$('<div/>', { class: 'panelGrid__sidebar' })
					]
				}),
				template: $('<div/>', {
					class: 'panelGrid__column',
					html: [
						$('<div/>', { class: 'panelGrid__header' }),
						$('<div/>', { class: 'panelGrid__list' }),
						$('<div/>', { class: 'panelGrid__footer hidden' })
					]
				}),
				cols: {
					grid: {
						title: 'Настройка сетки',
						listEmpty: '<strong>Для настройки сетки необходимо наличие виджетов</strong>',
						content: ''
					},
					sidebar: {
						content: [],
						tabs: {
							column: {
								title: 'Настройки  столбца',
								content: ''
							},
							group: {
								title: 'Настройки группы',
								content: ''
							},
							row: {
								title: 'Настройки строки',
								content: ''
							},
							widget: {
								title: 'Настройки виджета',
								content: ''
							},
							widgets: {
								title: 'Список виджетов',
								listEmpty: '<strong>Виджеты не найдены</strong>',
								content: ''
							}
						}
					}
				}
			}
		};

		Object.keys($content.panelGrid.cols).forEach(key => {
			if ($content.panelGrid.cols[`${key}`].hasOwnProperty('tabs')) {
				Object.keys($content.panelGrid.cols[`${key}`].tabs).forEach(keyTab => {
					let $contentTab = $content.panelGrid.template.clone();

					$contentTab.find('.panelGrid__header')
						.html($content.panelGrid.cols[`${key}`].tabs[`${keyTab}`].title);

					$content.panelGrid.cols[`${key}`].tabs[`${keyTab}`].content = 
						$('<div/>', {
							class: `panelGrid__tab${((keyTab !== 'widgets') ? ' hidden' : '')}`,
							id: `panelGrid__tab--${keyTab}`,
							html: $contentTab
						});

					if (keyTab !== 'widgets') {
						$content.panelGrid.cols[`${key}`].tabs[`${keyTab}`].content.find('.panelGrid__footer').html([
							$('<button/>', { class: 'btn btn-default', attr: { 'data-el-type': `${keyTab}`, 'data-action': 'apply' }, html: 'Применить' }),
							$('<button/>', { class: 'btn btn-link', attr: { 'data-el-type': `${keyTab}`, 'data-action': 'default' }, html: 'По умолчанию' })
						]).removeClass('hidden');
					}
				});
			} else {
				$content.panelGrid.cols[`${key}`].content = $content.panelGrid.template.clone();
				$content.panelGrid.cols[`${key}`].content
					.find('.panelGrid__header')
					.html($content.panelGrid.cols[`${key}`].title);
			}
		});

		self.$el.modal.find('.dialog-body').html([
			$content.panelTools,
			$content.panelGrid.main
		]);

		self.widget.sheet = [];

		await new Promise(function(resolve, reject) {
			resolve(visApi().getWidgets().map(item => {
				let widgetType = item.widgetState.type;
				let widgetIcon = `assets/widget-icons/${self.transformCamelCase(item.widgetState.type.split('Widget')[0])}.svg`;

				if (item.w !== null) {
					if (!(
						item.w.hasOwnProperty('props') && (item.w.props.hasOwnProperty('dbgWidget') || item.w.props.hasOwnProperty('cssUseFileStyles'))
					)) {
						if (widgetType === "UserWidget") {
							if (item.w.hasOwnProperty('props') && item.w.props.hasOwnProperty('dhrDashboardIsolation')) {
								widgetType = '"Шапка дашборда"';
								widgetIcon = 'data:image/png;base64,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';
							} else if (item.w.hasOwnProperty('props') && item.w.props.hasOwnProperty('dtLayoutUseCustom')) {
								widgetType = '"Таблица Datatable"';
								widgetIcon = 'data:image/png;base64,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';
							} else if (item.w.hasOwnProperty('props') && item.w.props.hasOwnProperty('msTemplateCustomMap')) {
								widgetType = '"Кубическая карта"';
								widgetIcon = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAADBSURBVHgB7djBDYMwEETRSRrFnUMHTgeEA+GQBPDCsGtgnuSTVxa+8CUDInJrzbDysPqv1Y571jl3LX4/6rPyhjmzB/bpUXZ+6ZzZEyenC0Tbe4HXwl63Yc5dwv8/TB73rHNyGezCsudWsQvLnpvMFZBdWPbcRCGLdtkLsAvrXuwEbmHZc1K9BpUWtlR4YUvVVmIzhSyaSkyeo0lQYcUFu7DVFvuw87xepw87TyGLptfphb0O8eetSuAWNkHFFrmXN8MZBIJDHOQYAAAAAElFTkSuQmCC';
							} else if (item.w.hasOwnProperty('props') && item.w.props.hasOwnProperty('markers') && item.w.props.markers.hasOwnProperty('showMarker') && item.w.props.markers.hasOwnProperty('showPopup')) {
								widgetType = '"Leaflet карта"';
								widgetIcon = 'data:image/png;base64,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';
							} else {
								widgetIcon = 'assets/widget-icons/user-widget.svg';
							}
						} else {
							widgetIcon = widgetIcon.split('/highcharts-').join('/');
						}

						self.widget.sheet.push({
							...item,
							...{
								widgetState: {
									...item.widgetState,
									typeText: widgetType,
									typeIcon: widgetIcon
								}
							}
						});
					}
				} else {
					self.widget.sheet.push({
						...item,
						...{
							widgetState: {
								...item.widgetState,
								typeText: widgetType,
								typeIcon: widgetIcon
							}
						}
					});
				}
			}));
		});

		self.options.sheet.active = self.options.sheet.list.find(el => {
			if (typeof el.widgets.find(w => w.guid === self.widget.sheet[0].guid()) !== 'undefined') return true;
		});

		let $modalContent = {
			grid: self.renderGridContent(self, $content),
			tabs: {
				column: self.renderTabContentColumn(self),
				group: self.renderTabContentGroup(self),
				row: self.renderTabContentRow(self),
				widget: self.renderTabContentWidget(self),
				widgets: self.renderTabContentWidgets(self, $content)
			}
		};

		$modalContent.tabs.group
			.off('change', 'input[name="dbgFormGroup_groupPosAbsolute"]').on('change', 'input[name="dbgFormGroup_groupPosAbsolute"]', function(e) {
				e.stopPropagation();
				e.preventDefault();

				// Disable the width/height group fields when changing the group positioning (static/absolute)
				self.changeWidgetSizeDisable(self, 'group');
			})
			.off('change', 'input[name="dbgFormGroup_fieldDirectionRow"]').on('change', 'input[name="dbgFormGroup_fieldDirectionRow"]', function(e) {
				e.stopPropagation();
				e.preventDefault();

				// Disable the width/height widget fields when changing the direction of widgets in the group
				self.changeWidgetSizeDisable(self, 'group');
			});

		$modalContent.tabs.widget
			.off('change', 'input[name="dbgFormWidget_groupPosAbsolute"]').on('change', 'input[name="dbgFormWidget_groupPosAbsolute"]', function(e) {
				e.stopPropagation();
				e.preventDefault();

				// Disable the width/height widget fields when changing the widget positioning (static/absolute)
				self.changeWidgetSizeDisable(self, 'widget');
			});

		// Render "grid" content
		$content.panelGrid.cols.grid.content.find('.panelGrid__list').html(
			$modalContent.grid.content
		).addClass(`${(($modalContent.grid.empty) ? ' panelGrid__list--empty' : '')}`);

		// Render "sidebar" tab content: column
		$content.panelGrid.cols.sidebar.tabs.column.content.find('.panelGrid__list').html(
			$modalContent.tabs.column
		);

		// Render "sidebar" tab content: group
		$content.panelGrid.cols.sidebar.tabs.group.content.find('.panelGrid__list').html(
			$modalContent.tabs.group
		);

		// Render "sidebar" tab content: row
		$content.panelGrid.cols.sidebar.tabs.row.content.find('.panelGrid__list').html(
			$modalContent.tabs.row
		);

		// Render "sidebar" tab content: widget
		$content.panelGrid.cols.sidebar.tabs.widget.content.find('.panelGrid__list').html(
			$modalContent.tabs.widget
		);

		// Render "sidebar" content: widgets
		$content.panelGrid.cols.sidebar.tabs.widgets.content.find('.panelGrid__list').html(
			$modalContent.tabs.widgets.content
		).addClass(`${(($modalContent.tabs.widgets.length == 0) ? ' panelGrid__list--empty' : '')}`);

		// Generate "sidebar" content
		$content.panelGrid.cols.sidebar.content = $('<div/>', {
			class: 'panelGrid__tabs',
			html: Object.keys($content.panelGrid.cols.sidebar.tabs).map(key => {
				return $content.panelGrid.cols.sidebar.tabs[`${key}`].content;
			})
		});

		$content.panelGrid.cols.sidebar.content.find('select.select2-control').each((idx, el) => {
			$(el).select2({
				allowClear: true,
				dropdownParent: $(el).parent(),
				language: 'ru',
				placeholder: 'Виджет не выбран'
			});
		});

		Object.keys($content.panelGrid.cols).forEach(key => {
			self.$el.modal
				.find(`.panelGrid__${key}`)
				.html($content.panelGrid.cols[`${key}`].content);
		});

		self.$el.preview = self.$el.modal.find('.dGrid');

		// Init tab blocks
		self.$el.tabs.column = self.$el.modal.find('#panelGrid__tab--column');
		self.$el.tabs.group = self.$el.modal.find('#panelGrid__tab--group');
		self.$el.tabs.row = self.$el.modal.find('#panelGrid__tab--row');
		self.$el.tabs.widget = self.$el.modal.find('#panelGrid__tab--widget');
		self.$el.tabs.widgets = self.$el.modal.find('#panelGrid__tab--widgets');

		// Init tool buttons
		self.$el.tools.saveGrid = self.$el.modal.find('.btn-save-grid');
		self.$el.tools.applyGrid = self.$el.modal.find('.btn-apply-grid');
		self.$el.tools.addColumn = self.$el.modal.find('.btn-add-column');
		self.$el.tools.addGroup = self.$el.modal.find('.btn-add-group');
		self.$el.tools.addRow = self.$el.modal.find('.btn-add-row');
		self.$el.tools.addWidget = self.$el.modal.find('.btn-add-widget');
		self.$el.tools.removeEl = self.$el.modal.find('.btn-remove-el');
		self.$el.tools.moveStart = self.$el.modal.find('.btn-move-start');
		self.$el.tools.moveEnd = self.$el.modal.find('.btn-move-end');

		self.$el.tools.applyGrid.off('click').on('click', function(e) {
			self.applyGrid(self);
		});

		self.$el.tools.saveGrid.off('click').on('click', function(e) {
			self.saveGrid(self);
		});

		self.$el.tools.addColumn.off('click').on('click', function(e) {
			self.$el.preview.find('[class^="dGrid__"].active').append(
				self.renderElementPreview(self, 'column')
			);
		});

		self.$el.tools.addGroup.off('click').on('click', function(e) {
			self.$el.preview.find('[class^="dGrid__"].active').append(
				self.renderElementPreview(self, 'group')
			);
		});

		self.$el.tools.addRow.off('click').on('click', function(e) {
			self.$el.preview.append(
				self.renderElementPreview(self, 'row')
			);
		});

		self.$el.tools.addWidget.off('click').on('click', function(e) {
			self.renderElementPreview(self, 'widget', 'append')
		});

		self.$el.tools.removeEl.off('click').on('click', function(e) {
			let $active = self.$el.preview.find('[class^="dGrid__"].active');

			// Remove element attrs changed to the other elements
			self.removeSourceStorage(self, $active);

			if (typeof $active.attr('data-remove-parent') !== 'undefined') {
				$active.parent().remove();
			} else {
				$active.remove();
			}

			self.updateStateTools(self, '');
			self.changeSidebarTab(self, '');
		});

		self.$el.tools.moveStart.off('click').on('click', function(e) {
			let type = self.$el.preview.find('[class^="dGrid__"].active').attr('data-el-type');
			let $target = ((type === 'column')
				? self.$el.preview.find('[class^="dGrid__"].active')
				: ((type === 'row')
					? self.$el.preview.find('[class^="dGrid__"].active').closest('.dGrid__row--group')
					: self.$el.preview.find('[class^="dGrid__"].active').closest(`.dGrid__element__container--${type}`)
				)
			);

			if (typeof $target !== 'undefined') {
				let prev = $target.prev();

				if (prev.length) {
					$target.insertBefore(prev);
				}
			}
		});

		self.$el.tools.moveEnd.off('click').on('click', function(e) {
			let type = self.$el.preview.find('[class^="dGrid__"].active').attr('data-el-type');
			let $target = ((type === 'column')
				? self.$el.preview.find('[class^="dGrid__"].active')
				: ((type === 'row')
					? self.$el.preview.find('[class^="dGrid__"].active').closest('.dGrid__row--group')
					: self.$el.preview.find('[class^="dGrid__"].active').closest(`.dGrid__element__container--${type}`)
				)
			);

			if (typeof $target !== 'undefined') {
				let next = $target.next();

				if (next.length) {
					$target.insertAfter(next);
				}
			}
		});

		self.$el.preview.off('click').on('click', function(e) {
			self.updateStateTools(self, `${($(e.target).attr('data-el-type') ?? '')}`);

			// Remove class "active" from old active blocks
			self.$el.modal.find('[class^="dGrid__"].active').not(e.target).removeClass('active');

			if (typeof $(e.target).attr('data-el-type') !== 'undefined') {
				if ($(e.target).hasClass('active') === false) {
					$(e.target).addClass('active');
					self.changeSidebarTab(self, `${$(e.target).attr('data-el-type')}`, $(e.target));
				}
			} else {
				self.changeSidebarTab(self, '');
			}
		});

		self.$el.modal.find('[data-action="apply"]').off('click').on('click', function(e) {
			let settings = {
				type: `${$(e.target).attr('data-el-type')}`
			};

			settings.form = $(e.target).closest('.panelGrid__tab').find(`[data-role="${settings.type}"]`);
			settings.source = self.$el.preview.find(`[class^="dGrid__"][data-el-type="${settings.type}"].active`);

			self.applySidebarTabSettings(self, settings);
		});

		self.$el.modal.find('[data-action="default"]').off('click').on('click', function(e) {
			let type = `${$(e.target).attr('data-el-type')}`;
			let $source = self.$el.preview.find(`[class^="dGrid__"][data-el-type="${type}"].active`);

			self.removeSidebarTabSettings(self, `${type}`, $source);
		});

		self.renderModalPreview(self);
	}

	renderModalPreview(self) {
		let arStorage = self.options.storage.find(el => el.guid === self.options.sheet.active.guid);

		if (typeof arStorage !== 'undefined') {
			let arPreview = arStorage.grid;

			if (arPreview.hasOwnProperty('rows')) {
				arPreview.rows.forEach(row => {
					let settingRow = {
						type: 'row',
						el: self.renderElementPreview(self, 'row')[0]
					};

					settingRow.source = settingRow.el.children('[data-el-type="row"]');

					// Render row and apply preview settings
					self.$el.preview.append(settingRow.el);
					self.applyPreviewSettings(self, settingRow, row.storage);

					if (row.hasOwnProperty('cols')) {
						row.cols.forEach(col => {
							let settingCol = {
								type: 'column',
								source: self.renderElementPreview(self, 'column')[0]
							};

							// Render column and apply preview settings
							settingRow.source.append(settingCol.source);
							self.applyPreviewSettings(self, settingCol, col.storage);

							if (col.hasOwnProperty('elements')) {
								col.elements.forEach(element => {
									let settingElement = {
										type: `${element.type}`,
										el: self.renderElementPreview(self, `${element.type}`)[0]
									};

									settingElement.source = settingElement.el.children(`[data-el-type="${element.type}"]`);

									// Render widget|group and apply preview settings
									settingCol.source.append(settingElement.el);
									self.applyPreviewSettings(self, settingElement, element.storage);
								});
							}
						});
					}
				});
			}
		}
	}

	arStorageGenerate(self, returnIndex = false) {
		let arStorage = self.localStorageGet(self);
		let obGrid = self.getStorage(self, 'preview');
		let idxStorage = arStorage.findIndex(el => {
			if (el.guid === self.options.sheet.active.guid) return true;
		});

		if (arStorage.length) {
			if (idxStorage !== -1) {
				arStorage[idxStorage] = {
					guid: self.options.sheet.active.guid,
					grid: obGrid
				};
			} else {
				arStorage.push({
					guid: self.options.sheet.active.guid,
					grid: obGrid
				});
			}
		} else {
			arStorage.push({
				guid: self.options.sheet.active.guid,
				grid: obGrid
			});
		}

		if (idxStorage === -1) {
			// Update "idxStorage" after push data in "arStorage"
			idxStorage = arStorage.findIndex(el => {
				if (el.guid === self.options.sheet.active.guid) return true;
			});
		}

		if (returnIndex) {
			return [idxStorage, arStorage];
		} else {
			return arStorage;
		}
	}

	saveGrid(self) {
		if (typeof self.options.sheet.active !== 'undefined') {
			self.saveGridToWidget(self, {
				dbgStorage: self.arStorageGenerate(self)
			});
		}
	}

	saveGridToWidget(self, dbgStorage = {}) {
		// Close modal
		self.$el.modal.find('.button-close').trigger('click');

		const $sheets = $(self.options.document).find('visiology-designer-dashboard-sheet-tabs');
		const $viewer = $(self.options.document).find('#viewer-frame');
		const $doc = $viewer.contents();
		const baseProps = { timeout: 10000, checkPresence: true, checkVisibility: true };

		// Work with sheets
		$sheets.find('.sheet-elements visiology-designer-dashboard-edit-input [id*="sheet-tab__title"]');

		let $tabParent = $sheets.find('.sheet-elements visiology-designer-dashboard-edit-input [id*="sheet-tab__title"]').filter(function() {
			return ($(this).text().trim() === self.options.widgetTabParent.name.trim());
		}).eq(0).closest('.sheet-element');
		let isActiveTabParent = $tabParent.hasClass('__active');

		if (!isActiveTabParent) {
			$tabParent.trigger('click');

			self.waitForElementAdvanced(`#${self.options.renderTo}`, { ...{
				callback: function() {
					self.saveGridToWidget_props(self, { $doc, dbgStorage, baseProps });
				},
				context: $doc
			}, ...baseProps });
		} else if ($doc.find(`#${self.options.renderTo}`).length) {
			self.saveGridToWidget_props(self, { $doc, dbgStorage, baseProps });
		}
	}

	saveGridToWidget_props(self, props = {}) {
		const { $doc, dbgStorage, baseProps } = props;

		$doc.find(`#${self.options.renderTo}`).trigger('click');

		self.waitForElementAdvanced('.visualizations-container', { ...{
			callback: function($visContainer) {
				if ($visContainer.find('.content-container:hidden')) {
					$visContainer.find('.collapsible-container').trigger('click');
				}

				self.waitForElementAdvanced('#visualization-tab-view_settings', { ...{
					callback: function($btnSettings) {
						if (!($btnSettings.hasClass('active'))) {
							$btnSettings.trigger('click');
						}

						self.waitForElementAdvanced('#user-properties-accordion-tab', { ...{
							callback: function($panelContainer) {
								let $btnProperties = $panelContainer.children('.accordion-element').children('.p-accordionheader');

								if (!($btnProperties.parent().hasClass('p-accordionpanel-active'))) {
									$btnProperties.trigger('click');
								}

								self.waitForElementAdvanced($btnProperties.siblings('.p-accordioncontent:visible'), { ...{
									callback: function($propContainer) {
										let $btnExtentionJSON = $propContainer.find('visiology-designer-accordion-tab .accordion-element > .p-accordionheader');

										if (!($btnExtentionJSON.parent().hasClass('p-accordionpanel-active'))) {
											$btnExtentionJSON.trigger('click');
										}

										self.waitForElementAdvanced($btnExtentionJSON.siblings('.p-accordioncontent:visible'), { ...{
											callback: function($jsonContainer) {
												const topWindow = (() => { try { return window.top.window; } catch(e) { return window; } })();

												if (topWindow.hasOwnProperty('monaco')) {
													// 1. Находим DOM-элемент редактора
													const editorContainer = $jsonContainer.find('.monaco-editor').parent()[0];

													// 2. Ищем экземпляр, который привязан к этому элементу
													const editorInstance = topWindow.monaco.editor.getEditors().find(
														editor => editor._domElement === editorContainer
													);

													// 3. Теперь можно работать с экземпляром
													if (editorInstance) {
														let newText = JSON.stringify(dbgStorage);
														editorInstance.setValue(newText);

														setTimeout(() => {
															alert('Настройки сетки успешно выставлены в настройках виджета. Для сохранения результата необходимо самостоятельно сохранить дашборд.');
														}, 0);
													}
												} else {
													alert('Ошибка! Среди подключенных библиотек не найден скрипт "Monaco Editor".');
												}
											},
											context: $panelContainer
										}, ...baseProps });
									},
									context: $panelContainer
								}, ...baseProps });
							},
							context: $visContainer
						}, ...baseProps });
					},
					context: $visContainer
				}, ...baseProps });
			},
			context: $(self.options.document)
		}, ...baseProps });
	}

	applyGrid(self) {
		if (typeof self.options.sheet.active !== 'undefined') {
			let [idxStorage, arStorage] = self.arStorageGenerate(self, true);

			self.localStorageSet(self, arStorage);
			self.applyGridToSheet(self, (arStorage[idxStorage].grid.rows ?? []));
		}
	}

	applyGridToSheet_obGrid(self, obSheet = {}, arGrid = []) {
		let result = {
			...self.options.widget.gpGrid,
			...{
				height: arGrid.reduce((res, row, idx) => {
					let idxExpanded = row.storage.findIndex(prop => prop.code == "dbgFormRow_fieldExpandedRow");
					let idxFixed = row.storage.findIndex(prop => {
						if (prop.code == "dbgFormRow_groupHeight" && prop.switch.checked === true && prop.fields.find(el => el.type === 'toggle' && el.list[0].value === 'pixels')) {
							return true;
						}
					});
					let key = (idxFixed !== -1) ? 'fixed' : 'freeMargin';

					res[`${key}`] += (
						((key === 'fixed')
							? parseInt(row.storage[idxFixed].fields.find(prop => (prop.type === 'input')).value)
							: 0
						) + (
							(idxExpanded !== -1 && row.storage[idxExpanded].checked)
								? 0
								: ((idx === arGrid.length - 1)
									? (self.options.widget.gpGrid.margin * 2)
									: self.options.widget.gpGrid.margin
								)
						)
					);

					return res;
				}, {
					fixed: 0,
					freeMargin: 0
				})
			}
		};

		result.height.free = obSheet.height - result.height.fixed - result.height.freeMargin;

		return result;
	}

	applyGridToSheet_obRow(self, obSheet = {}, arGrid = [], obGrid = {}, obRowPosition = {}, sRow = {}, iR = 0) {
		let idxRowFixedHeight = sRow.storage.findIndex(prop => (prop.code == "dbgFormRow_groupHeight" && prop.switch.checked === true));
		let idxRowExpanded = sRow.storage.findIndex(prop => prop.code == "dbgFormRow_fieldExpandedRow" && prop.checked === true);
		let result = {
			width: ((idxRowExpanded !== -1) ? obSheet.width : (obSheet.width - (2 * obGrid.padding))),
			margin: ((idxRowExpanded !== -1) ? 0 : obGrid.margin),
			padding: ((idxRowExpanded !== -1) ? 0 : obGrid.padding)
		};

		result.top = obRowPosition.top + result.margin;
		result.left = obRowPosition.left + result.padding;

		if (idxRowFixedHeight !== -1) {
			let obRowHeight = {
				value: sRow.storage[idxRowFixedHeight].fields.find(prop => (prop.type === 'input')).value,
				unit: sRow.storage[idxRowFixedHeight].fields.find(prop => (prop.type === 'toggle')).list[0].value
			};

			switch (obRowHeight.unit) {
				case 'pixels':
					result.height = parseInt(obRowHeight.value);
				break;
				case 'percent':
					result.height = ((obGrid.height.free / 100) * parseInt(obRowHeight.value));
				break;
			}
		} else {
			let calcRowData = arGrid.reduce((res, row, idx) => {
				if (idx !== iR) {
					let iRFixedHeight = row.storage.findIndex(prop => (prop.code == "dbgFormRow_groupHeight" && prop.switch.checked === true));

					if (iRFixedHeight !== -1) {
						let unit = row.storage[iRFixedHeight].fields.find(prop => (prop.type === 'toggle')).list[0].value;

						if (unit !== 'pixels') {
							res.fixed = parseInt(row.storage[iRFixedHeight].fields.find(prop => (prop.type === 'input')).value);
							res.free -= res.fixed;
						}
					} else {
						res.freeRow += 1;
					}
				}

				return res;
			}, {
				fixed: 0, // Зафиксированно % другими строками сетки
				free: 100, // Сводобно % для текущей строки сетки
				freeRow: 1 // Количество строк для распределения свободных %
			});

			result.height = parseInt(Math.round((obGrid.height.free / 100) * (calcRowData.free / calcRowData.freeRow)));
		}

		if (sRow.hasOwnProperty('cols') && sRow.cols.length) {
			result.width = sRow.cols.reduce((res, col, idx) => {
				let idxFixedPixels = col.storage.findIndex(prop => {
					if (prop.code == "dbgFormCol_groupWidth" && prop.switch.checked === true && prop.fields.find(el => el.type === 'toggle' && el.list[0].value === 'pixels')) {
						return true;
					}
				});
				let idxFixedGrid = col.storage.findIndex(prop => {
					if (prop.code == "dbgFormCol_groupWidth" && prop.switch.checked === true && prop.fields.find(el => el.type === 'toggle' && el.list[0].value === 'grid')) {
						return true;
					}
				});
				let key = {
					type: ((idxFixedPixels !== -1 || idxFixedGrid !== -1)
						? ((idxFixedPixels !== -1) ? 'pixels' : 'grid')
						: 'freeMargin'),
					value: ((idxFixedPixels !== -1 || idxFixedGrid !== -1) ? 'fixed' : 'freeMargin')
				};

				res[`${key.value}`] += ((
					(key.value === 'fixed')
						? (key.type === 'pixels')
							? parseInt(col.storage[idxFixedPixels].fields.find(prop => (prop.type === 'input')).value)
							: parseInt((Math.round(
								(
									(result.width + obGrid.margin) / obGrid.columns
								) * col.storage[idxFixedGrid].fields.find(prop => (prop.type === 'select')).selected
							) - obGrid.margin))
						: 0
				) + ((idx !== 0) ? obGrid.margin : 0));

				return res;
			}, {
				value: ((idxRowExpanded !== -1) ? obSheet.width : (obSheet.width - (2 * obGrid.padding))),
				fixed: 0,
				freeMargin: 0
			});

			result.width.free = result.width.value - result.width.fixed - result.width.freeMargin;
		}

		return result;
	}

	applyGridToSheet_obCol(self, obGrid = {}, obColPosition = {}, obRow = {}, sRow = {}, sCol = {}, iC = 0) {
		let idxColFixedWidth = sCol.storage.findIndex(prop => (prop.code == "dbgFormCol_groupWidth" && prop.switch.checked === true));
		let idxColDirection = sCol.storage.findIndex(prop => prop.code == "dbgFormCol_fieldDirectionRow" && prop.checked === true);
		let result = {
			height: obRow.height,
			top: obColPosition.top,
			left: (obColPosition.left + ((iC !== 0) ? obGrid.margin : 0)),
			margin: obGrid.margin,
			isDirHoriz: ((idxColDirection !== -1) ? true : false)
		};

		if (idxColFixedWidth !== -1) {
			let obColWidth = {
				value: sCol.storage[idxColFixedWidth].fields.find(prop => (prop.type === 'input')).value,
				col: sCol.storage[idxColFixedWidth].fields.find(prop => (prop.type === 'select')).selected,
				unit: sCol.storage[idxColFixedWidth].fields.find(prop => (prop.type === 'toggle')).list[0].value
			};

			switch (obColWidth.unit) {
				case 'pixels':
					result.width = parseInt(obColWidth.value);
				break;
				case 'percent':
					result.width = ((obRow.width.free / 100) * parseInt(obColWidth.value));
				break;
				case 'grid':
					result.width = parseInt(Math.round(((obRow.width.value + result.margin) / obGrid.columns) * obColWidth.col)) - result.margin;
				break;
			}
		} else {
			let calcColData = sRow.cols.reduce((res, col, idx) => {
				if (idx !== iC) {
					let iCFixedWidth = col.storage.findIndex(prop => (prop.code == "dbgFormCol_groupWidth" && prop.switch.checked === true));

					if (iCFixedWidth !== -1) {
						let unit = col.storage[iCFixedWidth].fields.find(prop => (prop.type === 'toggle')).list[0].value;

						if (unit !== 'pixels' && unit !== 'grid') {
							res.fixed = parseInt(col.storage[iCFixedWidth].fields.find(prop => (prop.type === 'input')).value);
							res.free -= res.fixed;
						}
					} else {
						res.freeCol += 1;
					}
				}

				return res;
			}, {
				fixed: 0, // Зафиксированно % другими строками сетки
				free: 100, // Сводобно % для текущей строки сетки
				freeCol: 1 // Количество столбцов для распределения свободных %
			});

			result.width = parseInt(Math.round((obRow.width.free / 100) * (calcColData.free / calcColData.freeCol)));
		}

		if (sCol.hasOwnProperty('elements') && sCol.elements.length) {
			let fixedDir = ((result.isDirHoriz) ? 'width' : 'height');
			let colElemStatic = sCol.elements.reduce((res, elem) => {
				let iEPosAbsolute = elem.storage.findIndex(prop => (self.checkString(`${prop.code}`, "dbgForm", "_groupPosAbsolute") && prop.switch.checked === true));
				if (iEPosAbsolute === -1) res.push(elem);
				return res;
			}, []);

			result.dirSize = colElemStatic.reduce((res, elem, idx) => {
				let idxFixedSize = {
					width: elem.storage.findIndex(prop => {
						if (self.checkString(`${prop.code}`, "dbgForm", "_groupWidth") && prop.switch.checked === true && prop.fields.find(el => el.type === 'toggle' && el.list[0].value === 'pixels')) {
							return true;
						}
					}),
					height: elem.storage.findIndex(prop => {
						if (self.checkString(`${prop.code}`, "dbgForm", "_groupHeight") && prop.switch.checked === true && prop.fields.find(el => el.type === 'toggle' && el.list[0].value === 'pixels')) {
							return true;
						}
					})
				};
				let key = ((idxFixedSize[`${fixedDir}`] !== -1) ? 'fixed' : 'freeMargin');

				res[`${key}`] += (
					((key === 'fixed')
						? parseInt(elem.storage[idxFixedSize[`${fixedDir}`]].fields.find(prop => (prop.type === 'input')).value)
						: 0
					) + ((idx !== 0) ? obGrid.margin : 0)
				);

				return res;
			}, {
				fixed: 0,
				freeMargin: 0
			});

			result.dirSize.free = result[`${fixedDir}`] - result.dirSize.fixed - result.dirSize.freeMargin;
		}

		return result;
	}

	applyGridToSheet_obElem(self, obGrid = {}, obElemPosition = {}, obCol = {}, sCol = {}, sElem = {}, idxElems = {}) {
		let isGroupElement = sElem.storage.findIndex(prop => (prop.type === 'widgets'));
		let idxElemPosAbsolute = sElem.storage.findIndex(prop => (self.checkString(`${prop.code}`, "dbgForm", "_groupPosAbsolute") && prop.switch.checked === true));
		let idxElemFixed = {
			width: sElem.storage.findIndex(prop => (self.checkString(`${prop.code}`, "dbgForm", "_groupWidth") && prop.switch.checked === true)),
			height: sElem.storage.findIndex(prop => (self.checkString(`${prop.code}`, "dbgForm", "_groupHeight") && prop.switch.checked === true))
		};
		let result = {
			margin: obGrid.margin
		};

		if (idxElemPosAbsolute !== -1) {
			// Position absolute
			let sElemData = {
				width: ((idxElemFixed.width !== -1) ? {
					value: sElem.storage[idxElemFixed.width].fields.find(prop => (prop.type === 'input')).value,
					unit: sElem.storage[idxElemFixed.width].fields.find(prop => (prop.type === 'toggle')).list[0].value
				} : {}),
				height: ((idxElemFixed.height !== -1) ? {
					value: sElem.storage[idxElemFixed.height].fields.find(prop => (prop.type === 'input')).value,
					unit: sElem.storage[idxElemFixed.height].fields.find(prop => (prop.type === 'toggle')).list[0].value
				} : {}),
				margin: ((typeof sElem.storage[idxElemPosAbsolute].fields.find(prop => (prop.type === 'margin' && prop.checked === true)) !== 'undefined')
					? sElem.storage[idxElemPosAbsolute].fields.find(prop => (prop.type === 'margin' && prop.checked === true)).margin
					: { top: 0, left: 0, right: 0, bottom: 0 }
				),
				position: {
					...sElem.storage[idxElemPosAbsolute].fields.find(prop => (prop.type === 'position')).matrix.reduce((res, row, iR) => {
						row.forEach((col, iC) => {
							if (col === 1) {
								res = {
									row: ((iR == 0) ? 'top' : ((iR == 1) ? 'center' : 'bottom')),
									col: ((iC == 0) ? 'left' : ((iC == 1) ? 'center' : 'right'))
								};
							}
						});

						return res;
					}, {}),
					...{
						parent: {
							width: obCol.width,
							height: obCol.height,
							top: obCol.top,
							left: obCol.left
						}
					}
				}
			};

			let sizeMap = {
				calcSize: {
					width: ['left', 'right'],
					height: ['top', 'bottom']
				},
				calcPos: {
					row: {
						size: 'height',
						pos: ['top', 'center', 'bottom']
					},
					col: {
						size: 'width',
						pos: ['left', 'center', 'right']
					}
				}
			};

			Object.keys(sizeMap.calcSize).forEach(key => {
				if (sElemData.hasOwnProperty(`${key}`) && Object.keys(sElemData[`${key}`]).length) {
					switch (sElemData[`${key}`].unit) {
						case 'pixels':
							result[`${key}`] = parseInt(sElemData[`${key}`].value);
						break;
						case 'percent':
							let sElemSize = (
								sElemData.position.parent[`${key}`] - (
									sElemData.margin[sizeMap.calcSize[`${key}`][0]] + sElemData.margin[sizeMap.calcSize[`${key}`][1]]
								)
							);

							result[`${key}`] = Math.round((sElemSize / 100) * parseInt(sElemData[`${key}`].value));
						break;
					}
				} else {
					result[`${key}`] = (
						sElemData.position.parent[`${key}`] - (
							sElemData.margin[sizeMap.calcSize[`${key}`][0]] + sElemData.margin[sizeMap.calcSize[`${key}`][1]]
						)
					);
				}
			});

			Object.keys(sizeMap.calcPos).forEach(key => {
				switch (sElemData.position[`${key}`]) {
					case `${sizeMap.calcPos[`${key}`].pos[0]}`:
						// top | left
						let calcKeyStart = sizeMap.calcPos[`${key}`].pos[0];

						result[`${calcKeyStart}`] = sElemData.position.parent[`${calcKeyStart}`] + (
							(sElemData.margin.hasOwnProperty(`${calcKeyStart}`))
								? sElemData.margin[`${calcKeyStart}`]
								: 0
						);
					break;
					case `${sizeMap.calcPos[`${key}`].pos[1]}`:
						// center | center
						let calcDataCenter = {
							size: sizeMap.calcPos[`${key}`].size, // width | height
							pos: sizeMap.calcPos[`${key}`].pos[0] // left | top
						};

						result[`${calcDataCenter.pos}`] = ((sElemData.position.parent[`${calcDataCenter.size}`] >= result[`${sizeMap.calcPos[`${key}`].size}`])
							? (Math.round(
									parseInt(sElemData.position.parent[`${calcDataCenter.size}`] - result[`${sizeMap.calcPos[`${key}`].size}`]) / 2
								) + sElemData.position.parent[`${calcDataCenter.pos}`])
							: sElemData.position.parent[`${calcDataCenter.pos}`]
						);
					break;
					case `${sizeMap.calcPos[`${key}`].pos[2]}`:
						// bottom | right
						let calcKeyEnd = sizeMap.calcPos[`${key}`].pos[2];
						let calcDataEnd = {
							size: sizeMap.calcPos[`${key}`].size, // width | height
							pos: sizeMap.calcPos[`${key}`].pos[0] // left | top
						};

						result[`${calcDataEnd.pos}`] = ((sElemData.position.parent[`${calcDataEnd.pos}`] + sElemData.position.parent[`${calcDataEnd.size}`]) - (
							((sElemData.margin.hasOwnProperty(`${calcKeyEnd}`))
								? sElemData.margin[`${calcKeyEnd}`]
								: 0
							) + result[`${sizeMap.calcPos[`${key}`].size}`]
						));
					break;
				}
			});

			idxElems.iEA += 1;
		} else {
			// Position static
			let element = {
				calc: {
					size: `${((obCol.isDirHoriz) ? 'width' : 'height')}`,
					pos: `${((obCol.isDirHoriz) ? 'left' : 'top')}`
				},
				fixed: {
					size: `${((obCol.isDirHoriz) ? 'height' : 'width')}`,
					pos: `${((obCol.isDirHoriz) ? 'top' : 'left')}`
				}
			};

			Object.values(element.fixed).forEach(keyFixed => (result[`${keyFixed}`] = obCol[`${keyFixed}`]));

			if (idxElemFixed[`${element.calc.size}`] !== -1) {
				let obElemFixed = {
					value: sElem.storage[idxElemFixed[`${element.calc.size}`]].fields.find(prop => (prop.type === 'input')).value,
					unit: sElem.storage[idxElemFixed[`${element.calc.size}`]].fields.find(prop => (prop.type === 'toggle')).list[0].value
				};

				switch (obElemFixed.unit) {
					case 'pixels':
						result[`${element.calc.size}`] = parseInt(obElemFixed.value);
					break;
					case 'percent':
						result[`${element.calc.size}`] = Math.round((obCol.dirSize.free / 100) * parseInt(obElemFixed.value));
					break;
				}
			} else {
				let elemStatic = sCol.elements.reduce((res, elem) => {
					let iEPosAbsolute = elem.storage.findIndex(prop => (self.checkString(`${prop.code}`, "dbgForm", "_groupPosAbsolute") && prop.switch.checked === true));
					if (iEPosAbsolute === -1 && elem !== sElem) res.push(elem);
					return res;
				}, []);

				let calcElemData = elemStatic.reduce((res, elem) => {
					let iEFixedSize = {
						width: elem.storage.findIndex(prop => (self.checkString(`${prop.code}`, "dbgForm", "_groupWidth") && prop.switch.checked === true)),
						height: elem.storage.findIndex(prop => (self.checkString(`${prop.code}`, "dbgForm", "_groupHeight") && prop.switch.checked === true))
					};

					if (iEFixedSize[`${element.calc.size}`] !== -1) {
						let unit = elem.storage[iEFixedSize[`${element.calc.size}`]].fields.find(prop => (prop.type === 'toggle')).list[0].value;

						if (unit !== 'pixels') {
							res.fixed = parseInt(elem.storage[iEFixedSize[`${element.calc.size}`]].fields.find(prop => (prop.type === 'input')).value);
							res.free -= res.fixed;
						}
					} else {
						res.freeElem += 1;
					}

					return res;
				}, {
					fixed: 0, // Зафиксированно % другими элементами сетки
					free: 100, // Сводобно % для текущего элемента сетки
					freeElem: 1 // Количество элементов для распределения свободных %
				});

				result[`${element.calc.size}`] = parseInt(Math.round((obCol.dirSize.free / 100) * (calcElemData.free / calcElemData.freeElem)));
			}

			result[`${element.calc.pos}`] = obElemPosition[`${element.calc.pos}`] + ((idxElems.iES !== 0) ? obGrid.margin : 0);

			idxElems.iES += 1;
		}

		if (isGroupElement !== -1) {
			let widgets = sElem.storage[isGroupElement].widgets;
			let idxGroupDirection = sElem.storage.findIndex(prop => prop.code == "dbgFormGroup_fieldDirectionRow" && prop.checked === true);

			result.isDirHoriz = ((idxGroupDirection !== -1) ? true : false);

			if (widgets.length) {
				let fixedDir = ((result.isDirHoriz) ? 'width' : 'height');

				result.dirSize = widgets.reduce((res, elem, idx) => {
					let key = ((elem.size === true && elem[`${fixedDir}Unit`].list[0].value === 'pixels') ? 'fixed' : 'freeMargin');

					res[`${key}`] += (
						((key === 'fixed')
							? parseInt(elem[`${fixedDir}`])
							: 0
						) + ((idx !== 0) ? obGrid.margin : 0)
					);

					return res;
				}, {
					fixed: 0,
					freeMargin: 0
				});

				result.dirSize.free = result[`${fixedDir}`] - result.dirSize.fixed - result.dirSize.freeMargin;
			}
		}

		return result;
	}

	applyGridToSheet_obGroupElem(self, obGrid = {}, obGroupElemPosition = {}, obGroup = {}, widgets = [], sGroupElem = {}, iGE = 0) {
		let result = {
			margin: obGrid.margin
		};
		let element = {
			calc: {
				size: `${((obGroup.isDirHoriz) ? 'width' : 'height')}`,
				pos: `${((obGroup.isDirHoriz) ? 'left' : 'top')}`
			},
			fixed: {
				size: `${((obGroup.isDirHoriz) ? 'height' : 'width')}`,
				pos: `${((obGroup.isDirHoriz) ? 'top' : 'left')}`
			}
		};

		Object.values(element.fixed).forEach(keyFixed => (result[`${keyFixed}`] = obGroup[`${keyFixed}`]));

		if (sGroupElem.size === true) {
			switch (sGroupElem[`${element.calc.size}Unit`].list[0].value) {
				case 'pixels':
					result[`${element.calc.size}`] = parseInt(sGroupElem[`${element.calc.size}`]);
				break;
				case 'percent':
					result[`${element.calc.size}`] = Math.round((obGroup.dirSize.free / 100) * parseInt(sGroupElem[`${element.calc.size}`]));
				break;
			}
		} else {
			let calcGroupElemData = widgets.reduce((res, elem, idx) => {
				if (idx !== iGE) {
					if (elem.size === true) {
						let unit = elem[`${element.calc.size}Unit`].list[0].value;

						if (unit !== 'pixels') {
							res.fixed = parseInt(elem[`${element.calc.size}`]);
							res.free -= res.fixed;
						}
					} else {
						res.freeElem += 1;
					}
				}

				return res;
			}, {
				fixed: 0, // Зафиксированно % другими элементами группы
				free: 100, // Сводобно % для текущего элемента группы
				freeElem: 1 // Количество элементов для распределения свободных %
			});

			result[`${element.calc.size}`] = parseInt(Math.round((obGroup.dirSize.free / 100) * (calcGroupElemData.free / calcGroupElemData.freeElem)));
		}

		result[`${element.calc.pos}`] = obGroupElemPosition[`${element.calc.pos}`] + ((iGE !== 0) ? obGrid.margin : 0);

		return result;
	}

	applyGridToSheet(self, arGrid = []) {
		if (arGrid.length) {
			let arResultPosition = [];
			let obSheet = self.options.widget.gpSheet;
			let obGrid = self.applyGridToSheet_obGrid(self, obSheet, arGrid);
			let obRowPosition = {
				top: 0,
				left: 0
			};

			arGrid.forEach((sRow, iR) => {
				let obRow = self.applyGridToSheet_obRow(self, obSheet, arGrid, obGrid, obRowPosition, sRow, iR);

				if (sRow.hasOwnProperty('cols') && sRow.cols.length) {
					let obColPosition = {
						top: obRow.top,
						left: obRow.left
					};

					sRow.cols.forEach((sCol, iC) => {
						let obCol = self.applyGridToSheet_obCol(self, obGrid, obColPosition, obRow, sRow, sCol, iC);

						if (sCol.hasOwnProperty('elements') && sCol.elements.length) {
							let idxElems = { iEA: 0, iES: 0 };
							let obElemPosition = {
								top: obCol.top,
								left: obCol.left
							};

							sCol.elements.forEach((sElem, iE) => {
								let obElem = self.applyGridToSheet_obElem(self, obGrid, obElemPosition, obCol, sCol, sElem, idxElems);
								let isGroupElement = sElem.storage.findIndex(prop => (prop.type === 'widgets'));
								let isElemAbsolute = (sElem.storage.findIndex(prop => (self.checkString(`${prop.code}`, "dbgForm", "_groupPosAbsolute") && prop.switch.checked === true)) !== -1);

								if (isGroupElement !== -1) {
									let widgets = sElem.storage[isGroupElement].widgets;

									if (widgets.length) {
										let obGroupElemPosition = {
											top: obElem.top,
											left: obElem.left
										};

										widgets.forEach((sGroupElem, iGE) => {
											let obGroupElem = self.applyGridToSheet_obGroupElem(self, obGrid, obGroupElemPosition, obElem, widgets, sGroupElem, iGE);

											if (sGroupElem.guid !== '') {
												arResultPosition.push({
													guid: `${sGroupElem.guid}`,
													width: obGroupElem.width,
													height: obGroupElem.height,
													top: obGroupElem.top,
													left: obGroupElem.left
												});
											}

											// Update obGroupElemPosition coordinates for the next group elem
											if (obElem.isDirHoriz) {
												obGroupElemPosition.left = obGroupElem.left + obGroupElem.width;
											} else {
												obGroupElemPosition.top = obGroupElem.top + obGroupElem.height;
											}
										});
									}
								} else {
									let idxWidgetGuid = sElem.storage.findIndex(prop => (self.checkString(`${prop.code}`, "dbgForm", "_fieldWidgetGuid")))

									if (idxWidgetGuid !== -1 && sElem.storage[idxWidgetGuid].selected !== '') {
										arResultPosition.push({
											guid: `${sElem.storage[idxWidgetGuid].selected}`,
											width: obElem.width,
											height: obElem.height,
											top: obElem.top,
											left: obElem.left
										});
									}
								}

								if (isElemAbsolute === false) {
									// Position static: Update obElemPosition coordinates for the next elem
									if (obCol.isDirHoriz) {
										obElemPosition.left = obElem.left + obElem.width;
									} else {
										obElemPosition.top = obElem.top + obElem.height;
									}
								}
							});
						}

						// Update obColPosition coordinates for the next col
						obColPosition.left = obCol.left + obCol.width;
					});
				}

				// Update obRowPosition coordinates for the next row
				obRowPosition.top = obRow.top + obRow.height;
			});

			self.applyWidgetPositions(self, arResultPosition);
		}
	}

	async applyWidgetPositions_each(self, arWidgets = [], $docViewer) {
		const $doc = $docViewer;
		const baseProps = { timeout: 10000, checkPresence: true, checkVisibility: true };

		let progress = {
			errors: [],
			value: 0,
			color: 'black'
		};

		self.$el.editGridProgress.removeClass('hidden');

		for (const widget of arWidgets) {
			try {
				progress.value = Math.round((100 / (arWidgets.length + 1)) * ((arWidgets.findIndex(el => el.guid === widget.guid) + 1) ?? 1));
				progress.color =  ((progress.value <= 33)
					? '#CE3434'
					: ((progress.value <= 66)
						? '#E59708'
						: ((progress.value <= 100) ? '#14AE5C' : 'black')
				));

				self.$el.editGridProgress[0].style.setProperty('--dbg-progress', `${progress.value}`);
				self.$el.editGridProgress[0].style.setProperty('--dbg-corner-color', `${progress.color}`);

				await new Promise((resolve) => {
					let $docWidget = $doc.find(`#${widget.guid}`);

					$docWidget.trigger('click');

					self.waitForElementAdvanced('.visualizations-container', { ...{
						callback: function($visContainer) {
							if ($visContainer.find('.content-container:hidden')) {
								$visContainer.find('.collapsible-container').trigger('click');
							}

							self.waitForElementAdvanced('#visualization-tab-view_settings', { ...{
								callback: function($btnSettings) {
									if (!($btnSettings.hasClass('active'))) {
										$btnSettings.trigger('click');
									}

									self.waitForElementAdvanced('#element-position-accordion-tab', { ...{
										callback: function($panelContainer) {
											let $btnPosition = $panelContainer.find('.accordion-element');

											if (!($btnPosition.hasClass('p-accordionpanel-active'))) {
												$btnPosition.find('.p-accordionheader').trigger('click');
											}

											self.waitForElementAdvanced('.p-accordioncontent:visible', { ...{
												callback: function($posContainer) {
													let inputX = $posContainer.find('#position-x-position__number-input input.input-element').get(0);

													inputX.value = widget.left;
													inputX.dispatchEvent(new Event('input', { bubbles: true }));

													self.waitForElementAdvanced(`#widget-${widget.guid}[style*="left: ${widget.left}px;"]`, { ...{
														callback: function() {
															let inputY = $posContainer.find('#position-y-position__number-input input.input-element').get(0);

															inputY.value = widget.top;
															inputY.dispatchEvent(new Event('input', { bubbles: true }));

															self.waitForElementAdvanced(`#widget-${widget.guid}[style*="top: ${widget.top}px;"]`, { ...{
																callback: function() {
																	let inputWidth = $posContainer.find('#position-width__number-input input.input-element').get(0);

																	inputWidth.value = widget.width;
																	inputWidth.dispatchEvent(new Event('input', { bubbles: true }));

																	self.waitForElementAdvanced(`#widget-${widget.guid}[style*="width: ${widget.width}px;"]`, { ...{
																		callback: function() {
																			let inputHeight = $posContainer.find('#position-height__number-input input.input-element').get(0);

																			inputHeight.value = widget.height;
																			inputHeight.dispatchEvent(new Event('input', { bubbles: true }));

																			self.waitForElementAdvanced(`#widget-${widget.guid}[style*="height: ${widget.height}px;"]`, { ...{
																				callback: function() {
																					$doc.find('.va-widgets-container').trigger('click');
																					setTimeout(() => { resolve(true); }, 250);
																				},
																				context: $doc
																			}, ...baseProps });
																		},
																		context: $doc
																	}, ...baseProps });
																},
																context: $doc
															}, ...baseProps });
														},
														context: $doc
													}, ...baseProps });
												},
												context: $panelContainer
											}, ...baseProps });
										},
										context: $visContainer
									}, ...baseProps });
								},
								context: $visContainer
							}, ...baseProps });
						},
						context: $(self.options.document)
					}, ...baseProps });
				});

				setTimeout(() => {
					console.log('Успешное применение положения элемента:', widget);
				}, 250);
			} catch (error) {
				progress.errors.push(error);
				console.error('Ошибка применения положения элемента: ', error);
			}
		}

		self.$el.editGridProgress[0].style.setProperty('--dbg-progress', '100');
		self.$el.editGridProgress[0].style.setProperty('--dbg-corner-color', `${((progress.errors.length) ? '#CE3434' : '#14AE5C')}`);

		setTimeout(() => {
			if (progress.errors.length) {
				// Error feedback
				alert(`При выполнении выставления настроек виджетов произошла ошибка(и): ${progress.error.join('; ')}.`);
			} else {
				// Success feedback
				alert('Положение элементов успешно выставлены в настройках виджетов. Для сохранения результата необходимо использовать кнопку "Сохранить настройки" и самостоятельно сохранить дашборд.');
			}

			self.$el.editGridProgress.addClass('hidden');
		}, 0);
	}

	applyWidgetPositions(self, arWidgets = []) {
		if (arWidgets.length) {
			// Close modal
			self.$el.modal.find('.button-close').trigger('click');

			// Work with iframe
			const $viewer = $(self.options.document).find('#viewer-frame');

			self.waitForIframeLoad($viewer, function($iframe) {
				if (!(self.$el.editGrid.find('.icons-container .progress').length)) {
					self.$el.editGrid.find('.icons-container').prepend(
						$('<div/>', {
							class: 'progress hidden',
							attr: {
								'data-rmc-component': 'dashboard-grid',
								'style': '--dbg-progress: 0; --dbg-corner-color: black'
							}
						})
					);

					self.$el.editGridProgress = self.$el.editGrid.find('.icons-container .progress');
				}

				self.applyWidgetPositions_each(self, arWidgets, $iframe.contents());
			});
		}
	}

	applySidebarTabSettings(self, settings = {}) {
		if (Object.keys(settings).length && settings.hasOwnProperty('form') && settings.hasOwnProperty('source')) {
			let $arStorage = [];

			settings.form.children('[data-field-role]').each((idx, field) => {
				let obStorage = {};
				let setting = {
					$container: $(field),
					type: $(field).attr('data-field-role')
				};

				switch (setting.type) {
					case 'widgets':
						obStorage.widgets = [];

						setting.$container.find('[data-el-role="widget-in-group"]').map((idx, widgetGroup) => {
							obStorage.widgets.push({
								guid: $(widgetGroup).find('[name^="dbgFormGroup_fieldWidgetGuid"]').val(),
								size: $(widgetGroup).find('[type="checkbox"][name^="dbgFormGroup_groupSize"]').prop('checked'),
								width: $(widgetGroup).find('[name^="dbgFormGroup_groupSize_fieldWidthValue"]').val(),
								widthUnit: {
									list: [
										{
											value: $(widgetGroup).find('[name^="dbgFormGroup_groupSize_fieldWidthUnit"]:checked').val(),
											checked: true
										}
									]
								},
								height: $(widgetGroup).find('[name^="dbgFormGroup_groupSize_fieldHeightValue"]').val(),
								heightUnit: {
									list: [
										{
											value: $(widgetGroup).find('[name^="dbgFormGroup_groupSize_fieldHeightUnit"]:checked').val(),
											checked: true
										}
									]
								}
							});
						});
					break;
					case 'group':
						setting.$field = (setting.$container.find('.group-element-header--switch input[type="checkbox"]').length)
							? setting.$container.find('.group-element-header--switch input[type="checkbox"]')
							: null;
						obStorage.fields = [];

						if (setting.$field !== null) {
							obStorage.switch = {
								checked: setting.$field.prop('checked')
							};
						}

						setting.$container.find('.group-element-content [data-field-role]').map((idx, fieldGroup) => {
							let [settingField, obStorageField] = self.applySidebarTabSettingsGetValues({
								$container: $(fieldGroup),
								type: $(fieldGroup).attr('data-field-role')
							}, {});

							obStorage.fields.push({
								...{
									type: settingField.type,
									code: settingField.$field.attr('name')
								},
								...obStorageField
							});
						});
					break;
					default:
						[setting, obStorage] = self.applySidebarTabSettingsGetValues(setting, obStorage);
				}

				if (setting.type !== 'widgets' && typeof setting.$field !== 'undefined' && setting.$field !== null) {
					obStorage.code = setting.$field.attr('name');
				}

				$arStorage.push({
					...{
						type: setting.type
					},
					...obStorage
				});
			});

			self.applyPreviewSettings(self, settings, $arStorage);
		}
	}

	applyPreviewSettings(self, settings = {}, $arStorage = []) {
		if ($arStorage.length) {
			settings.source
				.addClass('storage')
				.data('fields', $arStorage);

			// Remove old custom settings
			self.removeSourceStorage(self, settings.source);

			// Apply new custom settings
			switch (settings.type) {
				case 'column':
					let width = {
						custom: $arStorage.find(el => el.code == 'dbgFormCol_groupWidth' && el.hasOwnProperty('switch') && el.switch.checked)
					};

					if (typeof width.custom !== 'undefined' && width.custom.switch.checked) {
						width.value = width.custom.fields.find(el => el.code == 'dbgFormCol_groupWidth_fieldValue').value;
						width.col = width.custom.fields.find(el => el.code == 'dbgFormCol_groupWidth_fieldCol').selected;
						width.unit = width.custom.fields.find(el => el.code == 'dbgFormCol_groupWidth_fieldUnit').list.find(el => el.checked).value;

						settings.source.addClass('w-custom');

						if (width.unit !== 'grid' && width.value !== '') {
							settings.source.css({ width: `${width.value}${((width.unit == 'pixels') ? 'px' : '%')}` });
						} else if (width.unit === 'grid' && width.col !== '') {
							settings.source.addClass(`col-${width.col}`);
						}
					}

					if ($arStorage.find(el => el.code == 'dbgFormCol_fieldDirectionRow').checked) {
						settings.source.addClass('direction-row');
					} else {
						settings.source.removeClass('direction-row');
					}
				break;
				case 'group':
					settings.source
						.html([
							self.renderWidgetPreview('group', {
								src: `${self.widget.icons.addGroup}`,
								alt: 'Группа виджетов',
								text: 'Группа виджетов',
								guid: ''
							})
						])
						.attr('title', 'Группа виджетов');

					self.drawSidebarElementPosAbsolute({
						prefix: 'dbgFormGroup',
						source: settings.source,
						$storage: $arStorage
					});
				break;
				case 'widget':
					let widgetGuid = $arStorage.filter(el => el.code === 'dbgFormWidget_fieldWidgetGuid')[0].selected;

					if (widgetGuid !== '') {
						let widgetState = self.widget.sheet.filter(el => el.widgetState.guid === widgetGuid)[0].widgetState;

						settings.source
							.html([
								self.renderWidgetPreview('widget', {
									src: `${widgetState.typeIcon}`,
									alt: `${widgetState.typeText}`,
									text: `${widgetState.title.text}`,
									guid: `${widgetState.guid}`
								})
							])
							.attr('title', `${widgetState.title.text}`)
							.data('widgetGuid', widgetGuid);
					} else {
						settings.source.html('')
							.attr('title', '')
							.data('widgetGuid', '');
					}

					self.drawSidebarElementPosAbsolute({
						prefix: 'dbgFormWidget',
						source: settings.source,
						$storage: $arStorage
					});
				break;
			}
		}
	}

	applySidebarTabSettingsGetValues(setting = {}, obStorage = {}) {
		switch (setting.type) {
			case 'input':
				setting.$field = setting.$container.find('input[type="text"]');
				obStorage.value = setting.$field.val();
			break;
			case 'margin':
				obStorage.margin = {
					top: 0,
					left: 0,
					right: 0,
					bottom: 0
				};

				setting.$field = setting.$container.find('input[type="checkbox"]');
				obStorage.checked = setting.$field.prop('checked');

				Object.keys(obStorage.margin).forEach(key => {
					let margin = parseInt(setting.$container.find(`input[type="text"][name$="_${key}"]`).val());

					if (!(isNaN(margin))) {
						obStorage.margin[`${key}`] = margin;
					}
				});
			break;
			case 'position':
				setting.$field = setting.$container.find('input[type="radio"]:checked');
				obStorage.matrix = JSON.parse(setting.$field.val());
			break;
			case 'select':
				setting.$field = setting.$container.find('select');
				obStorage.selected = setting.$field.val();
			break;
			case 'switch':
				setting.$field = setting.$container.find('input[type="checkbox"]');
				obStorage.checked = setting.$field.prop('checked');
			break;
			case 'toggle':
				setting.$field = setting.$container.find('input[type="radio"]:checked');
				obStorage.list = [
					{
						value: setting.$field.val(),
						checked: true
					}
				];
			break;
		}

		return [setting, obStorage];
	}

	drawSidebarElementPosAbsolute(element = {}) {
		let $groupPosAbsolute = element.$storage.filter(el => el.code === `${element.prefix}_groupPosAbsolute` && el.hasOwnProperty('switch') && el.switch.checked)[0];

		element.$container = element.source.closest('.dGrid__element__container');
		element.$parent = element.$container.parent();

		if (typeof $groupPosAbsolute !== 'undefined') {
			let matrix = $groupPosAbsolute.fields.filter(el => el.code === `${element.prefix}_groupPosAbsolute_fieldPos`)[0].matrix;

			element.$container.addClass('dGrid__element--position').attr({
				'data-matrix': JSON.stringify(matrix)
			});

			if ($groupPosAbsolute.fields.filter(el => el.code === `${element.prefix}_groupPosAbsolute_fieldMargin` && el.checked).length) {
				element.$container.addClass('dGrid__element--margin');
			} else {
				element.$container.removeClass('dGrid__element--margin');
			}
		} else {
			element.$container.removeClass('dGrid__element--position').attr('data-matrix', '');
			element.$container.removeClass('dGrid__element--margin');
		}

		if (element.$parent.find('.dGrid__element--position').length) {
			element.$parent.addClass('dGrid__col--relative');
		} else {
			element.$parent.removeClass('dGrid__col--relative');
		}
	}

	getStorage(self, type = 'widget') {
		let $result = {};

		switch (type) {
			case 'preview':
				$result = {
					rows: self.$el.preview.find('[data-el-type="row"]').map((rI, rEl) => {
						return {
							storage: ($(rEl).data().fields ?? []),
							cols: $(rEl).find('[data-el-type="column"]').map((cI, cEl) => {
								return {
									storage: ($(cEl).data().fields ?? []),
									elements: $(cEl).find('[data-el-type]').map((i, el) => {
										return {
											type: $(el).attr('data-el-type'),
											storage: ($(el).data().fields ?? [])
										}
									}).get()
								}
							}).get()
						};
					}).get()
				};
			break;
		}

		return $result;
	}

	removeSidebarTabSettings(self, type, $source) {
		$source
			.removeClass('storage')
			.data('fields', {});
	
		self.removeSourceStorage(self, $source);
		self.changeSidebarTab(self, `${type}`, $source);
	}

	removeSourceStorage(self, $target) {
		switch ($target.attr('data-el-type')) {
			case 'column':
				// Remove custom settings
				$target
					.removeClass('direction-row w-custom')
					.removeClass(`${self.$el.arGridColumns.map(col => `col-${col}`).join(' ')}`)
					.css({ width: '' });
			break;
			case 'group':
			case 'widget':
				let $elementContainer = $target.closest('.dGrid__element__container');
				let $elementParent = $elementContainer.parent();

				$target.attr('title', '');

				$elementContainer.removeClass('dGrid__element--position').attr('data-matrix', '');
				$elementContainer.removeClass('dGrid__element--margin');

				if (!($elementParent.find('.dGrid__element--position').length)) {
					$elementParent.removeClass('dGrid__col--relative');
				}
			break;
		}

		if ($target.attr('data-el-type') === 'widget') {
			$target.html('').data('widgetGuid', '');
		}
	}

	removeWidgetInGroup(e) {
		$(e.target).closest('[data-el-role="widget-in-group"]').remove();
	}

	changeWidgetSizeDisable(self, type) {
		let target = {
			$container: self.$el.preview.find('[class^="dGrid__"].active'),
			$panel: self.$el.tabs[`${((type === 'widget') ? 'widget' : 'group')}`],
			arKeyFields: ['Width', 'Height'],
			keyType: ((type === 'widget') ? 'Widget' : 'Group')
		};

		let sCol = {
			storage: target.$container.closest('[data-el-type="column"]').data('fields')
		};

		sCol.wDir = (
			(typeof sCol.storage !== 'undefined' && Object.keys(sCol.storage).length > 0) ? 
				((sCol.storage.findIndex(prop => prop.code == "dbgFormCol_fieldDirectionRow" && prop.checked === true) !== -1)
					? 'Height'
					: 'Width')
				: 'Width'
			);
		sCol.wIsAbsolute = target.$panel.find(`[name="dbgForm${target.keyType}_groupPosAbsolute"]`).prop('checked');

		target.arKeyFields.forEach(key => {
			let isGroupDisabled = ((sCol.wIsAbsolute !== true) ? ((key === sCol.wDir) ? true : false) : false);
			let sGroup = {
				$fields: [
					target.$panel.find(`[name="dbgForm${target.keyType}_group${key}"]`),
					target.$panel.find(`[name="dbgForm${target.keyType}_group${key}_fieldValue"]`),
					target.$panel.find(`[name="dbgForm${target.keyType}_group${key}_fieldUnit"]`)
				]
			};

			sGroup.$el = sGroup.$fields[0].closest('.group-container[data-field-role="group"]');

			sGroup.$fields.forEach(el => {
				$(el).prop('disabled', isGroupDisabled);
			});

			if (isGroupDisabled) {
				sGroup.$el.addClass('group-container--disabled');
			} else {
				sGroup.$el.removeClass('group-container--disabled');
			}
		});

		if (type === 'group') {
			target.$widgets = target.$panel.find('[data-el-role="widget-in-group"]');
			target.wDir = ((target.$panel.find('[name="dbgFormGroup_fieldDirectionRow"]').prop('checked') === true) ? 'Height' : 'Width');

			target.arKeyFields.forEach(key => {
				let isWidgetDisabled = ((key === target.wDir) ? true : false);
				let sWidget = {
					$fields: [
						target.$panel.find(`[name*="dbgFormGroup_groupSize_field${key}Value"]`),
						target.$panel.find(`[name*="dbgFormGroup_groupSize_field${key}Unit"]`)
					]
				};

				sWidget.$el = sWidget.$fields[0].closest('.field-container[data-field-role]');

				sWidget.$fields.forEach(el => {
					$(el).prop('disabled', isWidgetDisabled);
				});

				if (isWidgetDisabled) {
					sWidget.$el.addClass('field-container--disabled');
				} else {
					sWidget.$el.removeClass('field-container--disabled');
				}
			});
		}
	}

	changeSidebarTab(self, type, $source) {
		let $target = null;

		switch (type) {
			case 'column':
			case 'group':
			case 'row':
			case 'widget':
				$target = self.$el.tabs[`${type}`];
			break;
			default:
				type = 'widgets';
				$target = self.$el.tabs.widgets;
		}

		Object.keys(self.$el.tabs).forEach(key => {
			if (key === type) {
				self.$el.tabs[`${key}`].removeClass('hidden');
			} else {
				self.$el.tabs[`${key}`].addClass('hidden');
			}
		});

		if (typeof $source !== 'undefined' && typeof $source.attr('data-el-type') !== 'undefined') {
			let $settings = {
				fields: self.getTabDefaultSettings(self, `${$source.attr('data-el-type')}`),
				storage: ($source.data('fields') ?? {})
			};
			let dataSettings = (Object.keys($settings.storage).length) ? $settings.storage : $settings.fields;

			dataSettings.forEach(field => {
				switch (field.type) {
					case 'widgets':
						self.changeSidebarField(self, $target, field);
					break;
					case 'group':
						if (field.hasOwnProperty('switch')) {
							self.changeSidebarField(self, $target, {
								type: 'switch',
								code: `${field.code}`,
								checked: field.switch.checked
							});
						}

						field.fields.forEach(fieldInGroup => {
							self.changeSidebarField(self, $target, fieldInGroup);
						});
					break;
					default:
						self.changeSidebarField(self, $target, field);
				}
			});
		}

		$target.find('select.select2-control').each((idx, el) => {
			$(el).trigger('change');
		});

		if (type === 'group' || type === 'widget') {
			self.changeWidgetSizeDisable(self, type);
		}
	}

	changeSidebarField(self, $target, field) {
		switch (field.type) {
			case 'input':
				$target.find(`[name="${field.code}"]`).val((field.value ?? ''));
			break;
			case 'margin':
				$target.find(`[name="${field.code}"]`).prop('checked', (field.checked ?? false));

				Object.keys(field.margin).forEach(key => {
					$target.find(`[name="${field.code}_${key}"]`).val((field.margin[`${key}`] ?? '0'));
				});
			break;
			case 'position':
				$target.find(`[name="${field.code}"][value="${JSON.stringify(field.matrix)}"]`).prop('checked', true);
			break;
			case 'select':
				if (field.hasOwnProperty('selected')) {
					$target.find(`[name="${field.code}"] option[value="${field.selected}"]`).prop('selected', true);
				} else {
					$target.find(`[name="${field.code}"] option[value="${field.list.find(el => el.selected).value}"]`).prop('selected', true);
				}
			break;
			case 'switch':
				$target.find(`[name="${field.code}"]`).prop('checked', (field.checked ?? false));
			break;
			case 'toggle':
				$target.find(`[name="${field.code}"][value="${field.list.find(el => el.checked).value}"]`).prop('checked', true);
			break;
			case 'widgets':
				$target.find('[data-field-role="widgets"] .group-element-content').html('');

				if (field.widgets.length) {
					field.widgets.forEach((widget) => {
						self.renderField(self, {
							type: 'widget',
							storage: widget
						});
					});
				}
			break;
		}
	}

	renderElementPreview(self, type, result = 'html') {
		let $arResult = [];

		switch (type) {
			case 'row':
				$arResult.push(
					$('<div/>', { class: 'dGrid__row--group', html: [
						$('<div/>', {
							class: 'tools-button btn-add-row',
							attr: { 'data-target': 'self' },
							html: $('<i/>', { class: 'pi pi-plus' })
						}).on('click', function(e) {
							$(e.currentTarget).closest('.dGrid__row--group').before(
								self.renderElementPreview(self, 'row')
							);
						}),
						$('<div/>', {
							class: 'dGrid__row',
							attr: {
								'data-el-type': 'row',
								'data-remove-parent': 'true'
							} })
					] })
				);
			break;
			case 'column':
				$arResult.push(
					$('<div/>', { class: 'dGrid__col', attr: { 'data-el-type': 'column' } })
				);
			break;
			case 'widget':
				$arResult.push(
					self.renderField(self, {
						type: 'widget',
						result: `${result}`,
						storage: {}
					})
				);
			break;
			case 'group':
				$arResult.push(
					$('<div/>', { class: 'dGrid__element__container dGrid__element__container--group', html: [
						$('<div/>', {
							class: 'dGrid__group',
							attr: {
								'data-el-type': 'group',
								'data-remove-parent': 'true'
							},
							html: [
								self.renderWidgetPreview('group', {
									src: `${self.widget.icons.addGroup}`,
									alt: 'Группа виджетов',
									text: 'Группа виджетов',
									guid: ''
								})
							]
						})
					] })
				);
			break;
		}

		return $arResult;
	}

	renderGridContent(self, $content) {
		let $result = {
			content: '',
			empty: false
		};

		if (self.widget.sheet !== null && Array.isArray(self.widget.sheet) && self.widget.sheet.length) {
			let $widgetGridData = self.getStoreWidgetGridData(self);
			let $widgetGrid = [
				$('<div/>', { class: 'gridContainer', html: [
					$('<div/>', { class: 'gridContainer__tools', html: [
						`<div class="gridContainer__tools__button btn-save-grid">
							<div class="icon-block">
								<div class="icon-element">
									<img src="${self.widget.icons.saveGrid}">
								</div>
							</div>
							<div class="text-btn">Сохранить настройки</div>
						</div>`,
						`<div class="gridContainer__tools__delimiter"></div>`,
						`<div class="gridContainer__tools__button btn-apply-grid">
							<div class="icon-block">
								<div class="icon-element">
									<img src="${self.widget.icons.applyGrid}">
								</div>
							</div>
							<div class="text-btn">Просмотреть сетку</div>
						</div>`,
						`<div class="gridContainer__tools__delimiter"></div>`,
						`<div class="gridContainer__tools__button btn-add-row">
							<div class="icon-block">
								<div class="icon-element">
									<img src="${self.widget.icons.addRow}">
								</div>
							</div>
							<div class="text-btn">Добавить строку</div>
						</div>`,
						`<div class="gridContainer__tools__button btn-add-column${(($widgetGridData.length === 0) ? ' disabled' : '')}">
							<div class="icon-block">
								<div class="icon-element">
									<img src="${self.widget.icons.addColumn}">
								</div>
							</div>
							<div class="text-btn">Добавить столбец</div>
						</div>`,
						`<div class="gridContainer__tools__button btn-add-widget${(($widgetGridData.length === 0) ? ' disabled' : '')}">
							<div class="icon-block">
								<div class="icon-element">
									<img src="${self.widget.icons.addWidget}">
								</div>
							</div>
							<div class="text-btn">Добавить виджет</div>
						</div>`,
						`<div class="gridContainer__tools__button btn-add-group${(($widgetGridData.length === 0) ? ' disabled' : '')}">
							<div class="icon-block">
								<div class="icon-element">
									<img src="${self.widget.icons.addGroup}">
								</div>
							</div>
							<div class="text-btn">Добавить группу</div>
						</div>`,
						`<div class="gridContainer__tools__button btn-remove-el${(($widgetGridData.length === 0) ? ' disabled' : '')}">
							<div class="icon-block">
								<div class="icon-element">
									<img src="${self.widget.icons.removeEl}">
								</div>
							</div>
							<div class="text-btn">Удалить элемент</div>
						</div>`,
						`<div class="gridContainer__tools__delimiter"></div>`,
						`<div class="gridContainer__tools__button btn-move-start${(($widgetGridData.length === 0) ? ' disabled' : '')}">
							<div class="icon-block">
								<div class="icon-element">
									<img src="${self.widget.icons.moveStart}">
								</div>
							</div>
							<div class="text-btn">Переместить назад</div>
						</div>`,
						`<div class="gridContainer__tools__button btn-move-end${(($widgetGridData.length === 0) ? ' disabled' : '')}">
							<div class="icon-block">
								<div class="icon-element">
									<img src="${self.widget.icons.moveEnd}">
								</div>
							</div>
							<div class="text-btn">Переместить вперед</div>
						</div>`
					] }),
					$('<div/>', { class: 'gridContainer__preview', html: [
						$('<div/>', { class: 'dGrid' })
					] })
				] })
			];

			$result.content = $widgetGrid;
		} else {
			$result.empty = true;
			$result.content = `
				<img src="${self.widget.icons.listEmpty}" width="64px" height="64px">
				${$content.panelGrid.cols.grid.listEmpty}`;
		}

		return $result;
	}

	renderTabContentColumn(self) {
		return (self.renderTabContentForm(self, {
			formType: 'column',
			fields: self.getTabDefaultSettings(self, 'column')
		}));
	}

	renderTabContentGroup(self) {
		return (self.renderTabContentForm(self, {
			formType: 'group',
			fields: self.getTabDefaultSettings(self, 'group')
		}));
	}

	renderTabContentRow(self) {
		return (self.renderTabContentForm(self, {
			formType: 'row',
			fields: self.getTabDefaultSettings(self, 'row')
		}));
	}

	renderTabContentWidget(self) {
		return (self.renderTabContentForm(self, {
			formType: 'widget',
			fields: self.getTabDefaultSettings(self, 'widget')
		}));
	}

	renderTabContentWidgets(self, $content) {
		let $result = {
			content: '',
			length: 0
		};

		if (self.widget.sheet !== null && Array.isArray(self.widget.sheet) && self.widget.sheet.length) {
			let $widgetList = [];

			self.widget.sheet.forEach(item => {
				$widgetList.push(
					self.renderWidgetPreview('widget', {
						src: `${item.widgetState.typeIcon}`,
						alt: `${item.widgetState.typeText}`,
						text: `${item.widgetState.title.text}`,
						guid: `${item.widgetState.guid}`
					})
				);

				$result.length += 1;
			});

			$result.content = $widgetList;
		} else {
			$result.content = `
				<img src="${self.widget.icons.listEmpty}" width="64px" height="64px">
				${$content.panelGrid.cols.sidebar.tabs.widgets.listEmpty}`;
		}

		return $result;
	}
}

rmc.dashboardGrid = function(widget = {}) {
	if (widget.hasOwnProperty('general') && widget.general.hasOwnProperty('renderTo')) {
		new DashboardGridRenderer({
			renderTo: widget.general.renderTo,
			workspaceId: window.location.search.match(/(?<=workspaceId\=)[\w\d\-]+/g)[0],
			dashboardId: window.location.search.match(/(?<=dashboardGuid\=)[\w\d\-]+/g)[0],
			document: (() => { try { return window.top.document; } catch(e) { return document; } })(),
			widget: (widget.props.dbgWidget ?? {}),
			storage: (widget.props.dbgStorage ?? [])
		});
	}
}
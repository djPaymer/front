class DashboardLib {
	colorRgbStringToArray(string) {
		return string.replace(/\s+/g, '').slice(
			string.indexOf('(') + 1,
			string.indexOf(')')
		).split(',').map(c => parseInt(c));
	}

	colorHexToRgb(hex) {
		hex = hex.replace("#", "");
		hex = hex.length === 3 ? hex.replace("#", "").split("").map(c => c + c).join("") : hex.replace("#", "");
		return hex.match(/.{2}/g).map(c => parseInt(c, 16));
	}

	colorRgbToHex(RGB) {
		return `#${RGB.map(c => parseInt(c).toString(16).padStart(2, '0')).join("")}`;
	}

	colorHexToHsl(hex) {
		const [R, G, B] = this.colorHexToRgb(hex).map(c => c / 255),
			min = Math.min(R, G, B),
			max = Math.max(R, G, B);

		let H, S, L = (min + max) / 2;

		if (min === max) {
			H = 0 /* ахроматический */
		} else {
			const d = max - min;

			S = L > 0.5 ? d / (2 - max - min) : d / (max + min);

			switch (max) {
				case R: H = (G - B) / d + (G < B ? 6 : 0); break;
				case G: H = (B - R) / d + 2; break;
				case B: H = (R - G) / d + 4; break;
			}

			H /= 6;
		}

		return [Math.round(H * 360), isNaN(S) ? 100 : Math.round(S * 100), Math.round(L * 100)];
	}

	colorHslToHex(H, S, L) {
		H = H % 360;
		S = Math.max(0, Math.min(100, S)) / 100;
		L = Math.max(0, Math.min(100, L)) / 100;

		const hue2rgb = function (p, q, t) {
			if (t < 0) t += 1;
			if (t > 1) t -= 1;
			if (t < 1 / 6) return p + (q - p) * 6 * t;
			if (t < 1 / 2) return q;
			if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
			return p;
		}

		let R, G, B;

		if (S === 0) {
			R = G = B = L /* ахроматический */
		} else {
			const q = L < 0.5 ? L * (1 + S) : L + S - L * S;
			const p = 2 * L - q;

			R = hue2rgb(p, q, H / 360 + 1 / 3);
			G = hue2rgb(p, q, H / 360);
			B = hue2rgb(p, q, H / 360 - 1 / 3);
		}

		return this.colorRgbToHex([R, G, B].map(c => Math.round(c * 255)));
	}

	colorsHSL(position, ...colors) {
		colors = colors.map(hex => this.colorHexToHsl(hex));

		const H = colors[0][0] + (colors[1][0] - colors[0][0]) * position;
		const S = colors[0][1] + (colors[1][1] - colors[0][1]) * position;
		const L = colors[0][2] + (colors[1][2] - colors[0][2]) * position;

		return this.colorHslToHex(H, S, L);
	}

	colorMix(weight, ...colors) {
		const cnt = colors.length;
		const sgms = cnt - 1;
		const sgm = Math.floor(weight * (cnt - 1));
		const sgmp = (weight * (cnt - 1)) % 1;

		if (sgm >= sgms) return this.colorsHSL(1, colors[sgms - 1], colors[sgms]);
		return this.colorsHSL(sgmp, colors[sgm], colors[sgm + 1]);
	}

	colorsRGB(position, ...colors) {
		colors = colors.map(hex => this.colorHexToRgb(hex));

		const R = Math.round(colors[0][0] + (colors[1][0] - colors[0][0]) * position);
		const G = Math.round(colors[0][1] + (colors[1][1] - colors[0][1]) * position);
		const B = Math.round(colors[0][2] + (colors[1][2] - colors[0][2]) * position);

		return this.colorRgbToHex([R, G, B]);
	}

	/*
	 * Получение цвета текста (светл./темн. цвет) по цвету фона [strColorHex, цвет фона в формате Hex]
	 */
	getTextColor(strColorHex, important = false) {
		const rgb = parseInt(strColorHex.slice(1), 16);
		const r = (rgb >> 16) & 0xff;
		const g = (rgb >> 8) & 0xff;
		const b = (rgb >> 0) & 0xff;

		return `${(((r * 0.299 + g * 0.587 + b * 0.114) > 186) ? '#2D3748' : '#FBFBFB')}${((important === true) ? ' !important' : '')}`;
	}

	/*
	 * Получение рандомной hash-строки длиной в [hashLength, по умолчанию: 16] символов
	 */
	getRandomHash(hashLength) {
		const characters = "0123456789abcdefghijklmnpqrstuvwxyz";
		let length = (hashLength ?? 16);
		let string = "";

		for (let i = 0; i < length; i++) {
			string += characters[Math.floor(Math.random() * characters.length)];
		}

		return string;
	}

	/*
	 * Получение списка листов (использовать в режиме просмотра через консоль)
	 */
	getSheetList() {
		return [...$('.va-sheet-tab')].map(item => { return { "title": $(item).find('button').text(), "href": '#' + $(item).attr('id') } });
	}

	/*
	 * Получение списка активных листов (использовать в режиме просмотра через консоль)
	 */
	getSheetActive() {
		return [...$('.va-sheet-tab.selected')].map(item => { return { "title": $(item).find('button').text(), "href": '#' + $(item).attr('id') } });
	}

	/*
	 * Проверка является ли переданный объекта [obj] HTML объектом
	 */
	isHTMLElement(obj) {
		// Если это jQuery объект, берем первый элемент
		if (obj && obj.jquery) {
			obj = obj[0];
		}
		return obj instanceof HTMLElement;
	}

	/*
	 * Замена пустого значения [values] (в формате объекта или строки) на значение-заменитель [replacer]
	 */
	replaceNull (values, replacer = "—") {
		const returnReplacedValue = (value, rplc) => [undefined, null, NaN, '', 'null', 'undefined', 'NaN', '(ПУСТО)'].includes(value) ? rplc : value;
		if (Array.isArray(values)) return values.map(v => returnReplacedValue(v, replacer));
		else return returnReplacedValue(values, replacer);
	}

	/*
	 * Замена подстрок [matches, объект где: код объекта - подстрока которая заменяется, значение объекта - подстрока на которую заменяем] в искомой строке [str]
	 */
	strMatchReplaceByObj(str = '', matches = {}) {
		let strResult = str;

		if (str !== '' && Object.keys(matches).length !== 0) {
			strResult = str.replace(
				// Match all keys
				new RegExp(Object.keys(matches).join('|'), 'g'),
				// Just get value from replacements
				function (match) {
					return matches[match];
				}
			);
		}

		return strResult;
	}

	/*
	 * Выполнение JSON.stringify для искомой строки [str] с преобразованием функций в строку вместо стандартного их удаления
	 */
	strStringifyFuncInText(str = '') {
		let strResult = str;

		if (str !== '') {
			let JSON_STRINGIFY_REPLACER = function (key, value) {
				if (typeof value === 'function') {
					return value.toString(); // Превращаем функцию в строку
				}

				return value;
			};

			strResult = JSON.stringify(str, JSON_STRINGIFY_REPLACER)
				.replace('"function() {}"', 'function() {}')
				.replace(/"function/g, 'function').replace(/t}"/g, 't}').replace(/\\[rnt]/g, '');
		}

		return strResult;
	}

	/*
	 * Отслеживание появления новых стилей [hrefPattern] через использование MutationObserver
	 */
	watchWaitForCSS(hrefPattern, callback, timeout = 10000) {
		// Проверяем, может уже загружен
		const checkExisting = () => {
			const links = document.querySelectorAll('link[rel="stylesheet"]');

			for (let link of links) {
				if (link.href.includes(hrefPattern)) {
					if (link.sheet) {
						callback();
						return true;
					} else {
						// Есть, но не загружен - ждем его onload
						link.addEventListener('load', function onLoad() {
							link.removeEventListener('load', onLoad);
							callback();
						});

						return true;
					}
				}
			}

			return false;
		};

		if (checkExisting()) return;

		// Если нет - начинаем наблюдать
		const observer = new MutationObserver((mutations) => {
			for (let mutation of mutations) {
				for (let node of mutation.addedNodes) {
					if (
						node.nodeName === 'LINK' &&
						node.rel === 'stylesheet' &&
						node.href.includes(hrefPattern)
					) {
						// Нашли добавленный link
						if (node.sheet) {
							observer.disconnect();
							callback();
						} else {
							node.addEventListener('load', function onLoad() {
								node.removeEventListener('load', onLoad);
								observer.disconnect();
								callback();
							});
						}

						return;
					}
				}
			}
		});

		observer.observe(document.head, { childList: true, subtree: true });

		// Таймаут на случай, если CSS так и не появится
		setTimeout(() => {
			observer.disconnect();
			console.warn(`Timeout waiting for CSS: ${hrefPattern}`);
		}, timeout);
	};

	/*
	 * Изменение формата переданного значения [value] по выбранным настройкам [options]
	 */
	useFormat(value, options = {}) {
		let strResult = value;

		if (value !== '') {
			strResult = value.toLocaleString('ru-RU', {
				style: 'decimal', /* decimal | [ currency | percent | unit ] */
				currency: 'RUB',
				currencyDisplay: 'symbol', /* symbol | [ code | narrowSymbol | name ] */
				unit: 'percent', /* ? [...] */
				unitDisplay: 'short', /* short | [ narrow | long ] */
				maximumFractionDigits: 2,
				signDisplay: 'auto', /* auto | [ always | exceptZero | negative | never ] */
				...options
			});
		}

		return strResult;
	};

	/*
	 * Рисовать KPI, общая функция вывода KPI по выбранным [options] настройкам
	 */
	renderKpiBase(type = 'widget', options = {}) {
		if (options.hasOwnProperty('general')) {
			options.general.type = `${type}`;
		} else {
			options.general = { type: `${type}` };
		}

		return (rmc.dashboardKpi(options));
	};

	/*
	 * Рисовать KPI, вывод карточки KPI по выбранным [options] настройкам
	 */
	renderKpiWidget(options = {}) {
		let kpiRender = this.renderKpiBase('widget', options);

		if (typeof kpiRender.return !== 'boolean') {
			return kpiRender.return;
		}
	};

	/*
	 * Рисовать KPI, вывод динамики KPI по выбранным [options] настройкам
	 */
	renderKpiTrend(options = {}) {
		let kpiRender = this.renderKpiBase('trend', options);

		if (typeof kpiRender.return !== 'boolean') {
			return kpiRender.return;
		}
	};

	/*
	 * Рисовать leaflet, вывод карты по выбранным [options] настройкам
	 */
	renderLeaflet({ options = {}, extension = {} }) {
		rmc.dashboardLeaflet({
			options: (options ?? {}),
			extension: (extension ?? {})
		});
	};

	/*
	 * Рисовать прогресс, вывод прогресса по выбранным [options] настройкам
	 */
	renderProgress(options = {}) {
		let progressRender = (rmc.dashboardProgress(options));

		if (typeof progressRender.return !== 'boolean') {
			return progressRender.return;
		}
	};

	/*
	 * Рисовать уведомление, вывод уведомления по выбранным [options] настройкам
	 */
	renderAlert(options = {}) {
		let alertRender = (rmc.dashboardAlert(options));

		if (typeof alertRender.return !== 'boolean') {
			return alertRender.return;
		}
	};

	/*
	 * Рисовать вкладки, вывод вкладок по выбранным [options] настройкам
	 */
	renderTab(options = {}) {
		let tabRender = (rmc.dashboardTab(options));

		if (typeof tabRender.return !== 'boolean') {
			return tabRender.return;
		}
	};

	/*
	 * Сгенерировать html контента вкладки, контент передается в [tab] настройку
	 */
	renderTabContent(tab = {}) {
		return (rmc.dashboardTabContent(tab));
	};

	/*
	 * Переключить на выбранную вкладку, для переключения использовать событие [e, event] стандартной кнопки переключения на нужную вкладку
	 */
	showTab(e) {
		e.preventDefault();

		let $target = $(e.currentTarget);

		if (typeof $target.attr('data-bs-target') !== 'undefined') {
			let targetBtn = $target.attr('data-bs-target');

			if ($(`${targetBtn}`).length) {
				bootstrap.Tab.getOrCreateInstance(document.querySelector(targetBtn)).show();
			}
		}
	};

	list() {
		return {
			'colorRgbStringToArray(string)': 'Получение массива с значениями цвета из строки вида \'rgb(0, 0, 0)\'',
			'colorHexToRgb(hex)': 'Получение массива RGB цвета из hex цвета',
			'colorRgbToHex(RGB)': 'Получение hex цвета из массива RGB цвета',
			'colorHexToHsl(hex)': 'Получение массива HSL цвета из hex цвета',
			'colorHslToHex(H, S, L)': 'Получение hex цвета из значений HSL цвета',
			'colorsHSL(position, ...colors)': '',
			'colorMix(weight, ...colors)': '',
			'colorsRGB(position, ...colors)': '',
			'getTextColor(strColorHex, important)': 'Получение цвета текста (светл./темн. цвет) по цвету фона [strColorHex, цвет фона в формате Hex]',
			'getRandomHash(hashLength)': 'Получение рандомной hash-строки длиной в [hashLength, по умолчанию: 16] символов',
			'getSheetList()': 'Получение списка листов (использовать в режиме просмотра через консоль)',
			'getSheetActive()': 'Получение списка активных листов (использовать в режиме просмотра через консоль)',
			'isHTMLElement(obj)': 'Проверка является ли переданный объекта [obj] HTML объектом',
			'replaceNull(values, replacer = "—")': 'Замена пустого значения [values] (в формате объекта или строки) на значение-заменитель [replacer]',
			'strMatchReplaceByObj(str, matches)': 'Замена подстрок [matches, объект где: код объекта - подстрока которая заменяется, значение объекта - подстрока на которую заменяем] в искомой строке [str]',
			'strStringifyFuncInText(str)': 'Выполнение JSON.stringify для искомой строки [str] с преобразованием функций в строку вместо стандартного их удаления',
			'watchWaitForCSS(hrefPattern, callback, timeout = 10000)': 'Отслеживание появления новых стилей [hrefPattern] через использование MutationObserver',
			'useFormat(value, options)': [
				'Изменение формата переданного значения [value] по стандартным и выбранным [options] настройкам',
				{
					'style': 'decimal | [ currency | percent | unit ]',
					'currency': 'RUB',
					'currencyDisplay': 'symbol | [ code | narrowSymbol | name ]',
					'unit': 'percent',
					'unitDisplay': 'short | [ narrow | long ]',
					'maximumFractionDigits': 'число',
					'signDisplay': 'auto | [ always | exceptZero | negative | never ]'
				}
			],
			'renderKpiWidget(options)': [
				'Рисовать KPI, вывод карточки KPI по выбранным [options] настройкам',
				{
					'general.renderTo': 'Id блока куда будет вставлен результат генерации, если не задан, то вернется строка с сгенерированной html',
					'general.type': {
						'description': 'Тип карточки KPI. В виде виджета или в виде элемента динамики',
						'values': '"widget" | [ "widget" | "trend" ]',
					},
					'general.number': 'Значение показателя',
					'general.trend': 'Значение динамики',
					'colors.label': 'Настройка "Индивидуальный цвет текста элемента: Заголовок карточки KPI"',
					'colors.number': 'Настройка "Индивидуальный цвет текста элемента: Значение показателя KPI"',
					'colors.directionTrend': 'Настройка "Индивидуальный цвет текста элемента: Направление динамики показателя KPI"',
					'colors.trend': 'Настройка "Индивидуальный цвет текста элемента: Динамика показателя KPI"',
					'number.valSize': {
						'descripion': 'Настройка "Размер текста значения"',
						'values': '"base" | [ "large" | "base" | "small" | "extra-small" ]'
					},
					'number.posLabel': {
						'descripion': 'Настройка "Расположение подписи"',
						'values': '"top" | [ "top" | "bottom" | "none" ]'
					},
					'number.textLabel': 'Настройка "Текст подписи"',
					'trend.isVertical': {
						'descripion': 'Настройка "Вертикальное расположение динамики"',
						'values': 'false | [ true | false ]'
					},
					'trend.emptyColored': {
						'descripion': 'Настройка "Красить элемент при отсутствии динамики"',
						'values': 'true | [ true | false ]'
					},
					'trend.useBackground': {
						'descripion': 'Настройка "Вывести фон динамики"',
						'values': 'true | [ true | false ]'
					},
					'trend.formatOptions': 'Настройка "Изменение форматирования числа"',
					'trend.unit': 'Настройка "Задать единицу измерения динамики"',
					'trend.invert.color': {
						'descripion': 'Настройка "Инвертировать цвет динамики"',
						'values': 'false | [ true | false ]'
					},
					'trend.invert.icon': {
						'descripion': 'Настройка "Инвертировать направление динамики"',
						'values': 'false | [ true | false ]'
					},
					'trend.tooltip.use': {
						'descripion': 'Настройка "Использовать подсказку при наведении на динамику"',
						'values': 'false | [ true | false ]'
					},
					'trend.tooltip.text': 'Настройка "Текст подсказки динамики"',
					'trend.onclick.funcName': 'Настройка "Название функции выполняемой при клике на динамику"',
					'trend.onclick.funcArgs': 'Настройка "Параметры функции выполняемой при клике на динамику"',
					'addit.type': {
						'descripion': 'Настройка "Тип дополнительного элемента"',
						'values': '"none" | [ "icon" | "status" | "badge" | "none" ]'
					},
					'addit.icon': 'Настройка "Дополнительный элемент (иконка). Класс иконки", по умолчанию "fa fa-line-chart"',
					'addit.status.state': {
						'descripion': 'Настройка "Дополнительный элемент (статус). Состояние статуса"',
						'values': '"none" | [ "up" | "down" | "none" ]'
					},
					'addit.badge.state': {
						'descripion': 'Настройка "Дополнительный элемент (значок). Состояние значка"',
						'values': '"none" | [ "up" | "down" | "none" ]'
					},
					'addit.badge.text': 'Настройка "Дополнительный элемент (значок). Текст значка"',
					'addit.tooltip.use': {
						'descripion': 'Настройка "Дополнительный элемент (любой). Использовать подсказку при наведении на дополнительный элемент"',
						'values': 'false | [ true | false ]'
					},
					'addit.tooltip.text': 'Настройка "Дополнительный элемент (любой). Текст подсказки дополнительного элемента"',
					'addit.onclick.funcName': 'Настройка "Дополнительный элемент (любой). Название функции выполняемой при клике на дополнительный элемент"',
					'addit.onclick.funcArgs': 'Настройка "Дополнительный элемент (любой). Параметры функции выполняемой при клике на дополнительный элемент"'
				}
			],
			'renderKpiTrend(options)': [
				'Рисовать KPI, вывод динамики KPI по выбранным [options] настройкам',
				{
					'general.renderTo': 'Id блока куда будет вставлен результат генерации, если не задан, то вернется строка с сгенерированной html',
					'general.type': {
						'description': 'Тип карточки KPI. В виде виджета или в виде элемента динамики',
						'values': '"widget" | [ "widget" | "trend" ]',
					},
					'general.trend': 'Значение динамики',
					'colors.directionTrend': 'Настройка "Индивидуальный цвет текста элемента: Направление динамики показателя KPI"',
					'colors.trend': 'Настройка "Индивидуальный цвет текста элемента: Динамика показателя KPI"',
					'trend.emptyColored': {
						'descripion': 'Настройка "Красить элемент при отсутствии динамики"',
						'values': 'true | [ true | false ]'
					},
					'trend.useBackground': {
						'descripion': 'Настройка "Вывести фон динамики"',
						'values': 'true | [ true | false ]'
					},
					'trend.formatOptions': 'Настройка "Изменение форматирования числа"',
					'trend.unit': 'Настройка "Задать единицу измерения динамики"',
					'trend.invert.color': {
						'descripion': 'Настройка "Инвертировать цвет динамики"',
						'values': 'false | [ true | false ]'
					},
					'trend.invert.icon': {
						'descripion': 'Настройка "Инвертировать направление динамики"',
						'values': 'false | [ true | false ]'
					},
					'trend.tooltip.use': {
						'descripion': 'Настройка "Использовать подсказку при наведении на динамику"',
						'values': 'false | [ true | false ]'
					},
					'trend.tooltip.text': 'Настройка "Текст подсказки динамики"',
					'trend.onclick.funcName': 'Настройка "Название функции выполняемой при клике на динамику"',
					'trend.onclick.funcArgs': 'Настройка "Параметры функции выполняемой при клике на динамику"'
				}
			],
			'renderProgress(options)': [
				'Рисовать прогресс, вывод прогресса по выбранным [options] настройкам',
				{
					'general.renderTo': 'Id блока куда будет вставлен результат генерации, если не задан, то вернется строка с сгенерированной html',
					'general.renderType': {
						'descripion': 'Настройка "Тип вставки прогресс бара"',
						'values': '"append" | [ "append" | "prepend" | "html" ]'
					},
					'general.textLabel': 'Настройка "Подпись прогресс бара"',
					'general.striped': {
						'descripion': 'Настройка "Полосатый прогресс бар"',
						'values': 'false | [ true | false ]'
					},
					'general.fractionDigits': 'Настройка "Количество символов в дробной части значения прогресса"',
					'colors.progress': [
						[
							'Настройка "Цвет прогресс бара"',
							{
								'colors.progress.changed': {
									'descripion': 'Настройка "Задать свой цвет прогресс бара"',
									'values': 'false | [ true | false ]'
								},
								'colors.progress.type': {
									'descripion': 'Настройка "Тип цвета прогресс бара"',
									'values': '"palette" | [ "palette" | "gradient" ]'
								},
								'colors.progress.bg': {
									'descripion': 'Настройка "Определенная цветовая палитра"',
									'values': '"" | [ "" | "success" | "info" | "warning" | "danger" ]'
								}
							}
						],
						[
							'Настройка "Функция определения цвета"',
							{
								'colors.progress': 'Функция для работы с значением и задания цвета прогресс бара'
							}
						]
					],
					'bar.text': [
						[
							'Настройка "Текст в прогресс баре"',
							{
								'bar.text.hide': {
									'descripion': 'Настройка "Скрытие текста в прогресс баре"',
									'values': 'false | [ true | false ]'
								}
							}
						],
						[
							'Настройка "Функция задания текста бара"',
							{
								'bar.text': 'Функция для работы с значением и задания текста прогресс бара'
							}
						]
					]
				}
			],
			'renderAlert(options)': [
				'Рисовать уведомление, вывод уведомления по выбранным [options] настройкам',
				{
					'general.renderTo': 'Id блока куда будет вставлен результат генерации, если не задан, то вернется строка с сгенерированной html',
					'general.renderType': {
						'descripion': 'Настройка "Тип вставки уведомления"',
						'values': '"append" | [ "append" | "prepend" | "html" ]'
					},
					'general.alertType': {
						'descripion': 'Настройка "Тип цветовой палитры уведомления"',
						'values': '"primary" | [ "primary" | "secondary" | "success" | "danger" | "warning" | "info" | "light" | "dark" ]'
					},
					'general.content': {
						'descripion': 'Настройка "Контент выводимый в уведомлении"',
						'values': 'string | object | array(string|object)'
					},
					'icon.show': {
						'descripion': 'Настройка "Отображение иконки в уведомлении"',
						'values': 'false | [ true | false ]'
					},
					'icon.class': 'Настройка "Изменение иконки (FontAwesome 4.7)"',
					'close.show': {
						'descripion': 'Настройка "Отображение кнопки закрытия уведомления"',
						'values': 'false | [ true | false ]'
					}
				}
			],
			'renderTab(options)': [
				'Рисовать вкладки, вывод вкладок по выбранным [options] настройкам',
				{
					'general.renderTo': 'Id блока куда будет вставлен результат генерации',
					'general.renderType': {
						'descripion': 'Настройка "Тип вставки вкладки"',
						'values': '"html" | [ "append" | "prepend" | "html" ]'
					},
					'general.navSize': {
						'descripion': 'Настройка "Изменение размера вкладок"',
						'values': '"base" | [ "base" | "large" | "small" ]'
					},
					'general.navType': {
						'descripion': 'Настройка "Тип навигации по вкладкам"',
						'values': '"tabs" | [ "tabs" | "pills" | "hide" ]'
					},
					'general.navPosition': {
						'descripion': 'Настройка "Расположение навигации по вкладкам"',
						'values': '"top" | [ "top" | "sidebar" ]'
					},
					'general.containerHeight': 'Настройка "Высоты контейнера вкладок", принимает строковые значения',
					'activeTab.type': {
						'descripion': 'Настройка "Изменение активной вкладки по умолчанию", задание типа данных по которым будет происходить сопоставление вкладок',
						'values': '"index" | [ "index" | "id" | "title" ]'
					},
					'activeTab.value': 'Настройка "Изменение активной вкладки по умолчанию", значение для выбранного типа данных',
					'tabs': [
						'Группа настроек "Вкладки"',
						{
							'tab.nav': [
								'Подгруппа настроек описывающая заголовок вкладки',
								{
									'tab.nav.type': {
										'descripion': 'Тип вида заголовка вкладки',
										'values': '"" | [ "" | "icon" | "combine" ]'
									},
									'tab.nav.icon': 'Иконка, принимает строковые значения с названиями классов иконок в FontAwesome 4.7 за вычетом префикса "fa-" из названия класса',
									'tab.nav.title': 'Заголовок вкладки'
								}
							],
							'tab.navId': 'id кнопки навигации',
							'tab.tabId': 'id вкладки',
							'tab.content': 'Cтрока или массив с контентом вкладки'
						}
					]
				}
			],
			'renderTabContent(tab)': 'Сгенерировать html контента вкладки, контент передается в [tab] настройку',
			'showTab(e)': 'Переключить на выбранную вкладку, для переключения использовать событие [e, event] стандартной кнопки переключения на нужную вкладку',
		};
	}
}

(function ($) {
	if (typeof rmc != 'object') { rmc = {}; }

	document.lib = new DashboardLib();
	document.DashboardRenderer = {
		onLoadClass: {
			createModals: [],
			createOffcanvas: [],
			createWatermark: [],
			changeErrors: []
		}
	};
}(jQuery));
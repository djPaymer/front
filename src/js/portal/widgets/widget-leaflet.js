class DashboardLeafletExtension {
	static extensions = new Map();
	static patches = new Map();

	// Регистрация стилей
	static registerStyles(renderTo, styles) {
		if (typeof styles !== 'undefined' && Array.isArray(styles) && styles.length > 0) {
			const prefix = `[id="${renderTo}"]`;

			if ($(`#styleId-${renderTo}`).length) {
				$(`#styleId-${renderTo}`).remove();
			}

			let extensionStyles = styles.reduce((res, row) => {
				if (row.selectors.length && row.styles !== '') {
					res += `
						${row.selectors.map(el => `${prefix} ${el}`).join(', ')} {
							${row.styles}
						}`;
				}

				return res;
			}, '');

			let css = `
				/* Стили для leaflet (расширение карты) */

				${extensionStyles}`,
				head = document.head || document.getElementsByTagName('head')[0],
				style = document.createElement('style');

			style.id = `styleId-${renderTo}`;
			head.appendChild(style);

			style.type = 'text/css';
			if (style.styleSheet) {
				style.styleSheet.cssText = css;
			} else {
				style.appendChild(document.createTextNode(css));
			}
		}
	}

	// Регистрация расширения
	static registerExtension(extension) {
		const { renderTo, name, version, styles, methods, patches } = extension;

		// Регистрация стилей происходит всегда (из-за функционала очистки стилей)
		this.registerStyles(renderTo, styles);

		if (this.extensions.has(name)) {
			console.warn(`⚠️ Extension ${name} already registered`);
			return;
		}

		this.extensions.set(name, { version, patches });

		// Регистрация методов расширения карты
		if (typeof methods !== 'undefined' && Object.keys(methods).length > 0) {
			Object.entries(methods).forEach(([methodName, methodFn]) => {
				// Добавляем метод в прототип (инстанс-метод)
				DashboardLeafletMethod.prototype[methodName] = methodFn;
				console.log(`✅ Instance method added: ${methodName}`);
			});
		}

		// Регистрация патчей расширения карты
		if (typeof patches !== 'undefined' && Object.keys(patches).length > 0) {
			// Применяем патчи
			Object.entries(patches).forEach(([targetMethod, patchConfig]) => {
				this.applyPatch(targetMethod, patchConfig);
			});
		}

		console.log(`✅ Extension "${name}" v${version} registered`);
	}

	// Применение патча
	static applyPatch(targetMethod, patchConfig) {
		if (!this.patches.has(targetMethod)) {
			this.patches.set(targetMethod, []);
		}

		this.patches.get(targetMethod).push(patchConfig);
	}

	// Получение всех патчей для метода
	static getPatchesFor(methodName) {
		return this.patches.get(methodName) || [];
	}
}

class DashboardLeafletMethod {
	// Инстанс-метод: вызывается в функции constructor класса перед началом рендера карты
	methodExtendConstructor(self) {}

	// Используем дополнительный инстанс-метод для расширения функционала в рендере класса
	methodExtendRender(self) {}

	// Инстанс-метод: вызывается при завершении чтения geojson-файлов
	methodLoadGeoJSON(self, data) {
		try {
			if (!(typeof data === 'object' && Object.keys(data).length)) {
				console.error('GeoJSON данные не загружены');
				return;
			}

			Object.keys(data).forEach((geojsonKey) => {
				const geojsonData = data[`${geojsonKey}`];
				const geojsonStyle = (self.options.geoJSON.urls[`${geojsonKey}`].style ?? {});

				self.mapLayers[`${geojsonKey}`] = L.geoJSON(geojsonData, {
					style: (geojsonStyle ?? {}),
					onEachFeature: function(feature, layer) {
						layer.interactive = false;
					}
				});
				self.mapLayers[`${geojsonKey}`].addTo(self.map);
			});
		} catch(e) {
			console.error('Ошибка добавления слоев:', e);
		}
	}
}

class DashboardLeafletRenderer extends DashboardLeafletMethod {
	constructor(props = {}) {
		super();

		this.options = $.extend(true, props, {
			props: {
				view: {
					center: [
						((props.props.hasOwnProperty('view')) ? (parseFloat(props.props.view.lat) ?? 65.6) : 65.6),
						((props.props.hasOwnProperty('view')) ? (parseFloat(props.props.view.lon) ?? 93.6) : 93.6)
					],
					zoom: ((props.props.hasOwnProperty('view')) ? (parseFloat(props.props.view.zoom) ?? 3) : 3)
				},
				zoom: {
					min: ((props.props.hasOwnProperty('zoom')) ? (parseFloat(props.props.zoom.min) ?? 3) : 3),
					max: ((props.props.hasOwnProperty('zoom')) ? (parseFloat(props.props.zoom.max) ?? 17) : 3)
				},
				markers: {
					showMarker: ((props.props.hasOwnProperty('markers')) ? (props.props.markers.showMarker ?? true) : true),
					showPopup: ((props.props.hasOwnProperty('markers')) ? (props.props.markers.showPopup ?? true) : true),
					columnIndex: {
						lat: ((props.props.hasOwnProperty('markers')) ? (props.props.markers.columnIndex.lat ?? null) : null),
						lon: ((props.props.hasOwnProperty('markers')) ? (props.props.markers.columnIndex.lon ?? null) : null)
					},
					popupContent: ((props.props.hasOwnProperty('markers'))
						? props.props.markers.popupContent
						: (row) => { return ''; })
				},
			}
		});

		this.tileLayers = {
			yandex: 'https://core-renderer-tiles.maps.yandex.net/tiles?l=map&x={x}&y={y}&z={z}&scale=1&lang=ru_RU&apikey=4ee87093-576e-4806-944b-e1754466fcba&projection=web_mercator'
		};

		this.map = null;
		this.mapLayers = {};
		this.$wrapper = $(`#${this.options.general.renderTo}`);
		this.$mapContainer = $('<div/>', {
			id: `leaflet-map-${this.options.general.renderTo}`
		});
		this.$mapMarkers = [];

		this.$wrapper.html([
			$('<div/>', {
				class: 'leaflet-wrapper',
				html: [
					this.$mapContainer,
					$('<div/>', { class: 'custom-elements' })
				]
			})
		]);

		// Применяем расширения к инстанс-методам
		this._applyInstanceExtensions();

		// Используем дополнительный инстанс-метод для расширения функционала в конструкторе класса
		this.methodExtendConstructor(this);

		this.render();

		return this;
	}

	#privateLoadGeoJSON() {
		return new Promise((resolve, reject) => {
			const urls = this.options.geoJSON.urls;

			Promise.all(
				Object.values(urls).map(url => {
					url = (typeof url === 'object') ? url.path : url;
					return fetch(url).then(r => r.json());
				})
			)
			.then((data) => {
				resolve(Object.keys(urls).reduce((res, key, idx) => {
					res[`${key}`] = data[idx];
					return res;
				}, {}));
			})
			.catch(error => {
				console.error('Ошибка загрузки GeoJSON:', error);
				reject(error);
			});
		});
	}

	// Применение расширений к методам экземпляра
	_applyInstanceExtensions() {
		const instanceMethods = ['methodExtendConstructor', 'methodExtendRender', 'methodLoadGeoJSON'];

		instanceMethods.forEach(methodName => {
			if (typeof this[methodName] === 'function') {
				this[methodName] = this._rebuildInstanceMethod(methodName);
			}
		});
	}

	// Пересборка инстанс-метода с патчами
	_rebuildInstanceMethod(methodName) {
		const originalMethod = this[methodName];
		if (!originalMethod) return null;

		const patches = DashboardLeafletExtension.getPatchesFor(methodName);
		if (patches.length === 0) return originalMethod;

		// Создаем новую функцию с применением всех патчей
		return function(...args) {
			// Собираем все before и after патчи
			const beforePatches = patches.filter(p => p.before);
			const selfPatches = patches.filter(p => p.self);
			const afterPatches = patches.filter(p => p.after);

			const self = this;
			let result = null;

			for (const patch of beforePatches) {
				// Выполняем before патчи
				const processed = patch.before.apply(self, args);
				if (processed !== undefined) {
					result = processed;
				}
			}

			if (selfPatches.length > 0) {
				// Выполняем self патчи (если есть)
				for (const patch of selfPatches) {
					const processed = patch.self.apply(self, args);
					if (processed !== undefined) {
						result = processed;
					}
				}
			} else {
				// Выполняем оригинальный метод
				const processed = originalMethod.apply(self, args);
				if (processed !== undefined) {
					result = processed;
				}
			}

			for (const patch of afterPatches) {
				// Выполняем after патчи
				const processed = patch.after.apply(self, args);
				if (processed !== undefined) {
					result = processed;
				}
			}

			if (result !== null && result !== undefined) {
				return result;
			}
		};
	}

	renderPopoverElement(props = {}) {
		let objEl = {
			id: ((props.hasOwnProperty('id')) ? props.id : ''),
			class: ((props.hasOwnProperty('class')) ? props.class : ''),
			style: ((props.hasOwnProperty('style')) ? props.style : {}),
			html: ((props.hasOwnProperty('html')) ? props.html : '')
		};

		return (
			$('<div/>', { id: objEl.id, class: objEl.class })
				.css(objEl.style)
				.html(objEl.html)
		);
	}

	render() {
		try {
			if (this.map) {
				this.map.remove();
				this.map = null;
			}

			$(`#widget-${this.options.general.renderTo}`).addClass(`va-widget--isolation p-0 overflow-hidden`);

			this.map = L.map(this.$mapContainer.attr('id'), {
				minZoom: (this.options.props.zoom.min ?? 3),
				maxZoom: (this.options.props.zoom.max ?? 17),
				zoomControl: false,
				maxBoundsViscosity: 1.0
			}).setView(this.options.props.view.center, this.options.props.view.zoom);

			L.control.zoom({
				zoomInTitle: '',
				zoomOutTitle: ''
			}).addTo(this.map);

			L.tileLayer(
				`${(this.options.tileLayer ?? this.tileLayers[Object.keys(this.tileLayers)[0]])}`,
				{
					maxZoom: (this.options.props.zoom.max ?? 17)
				}
			).addTo(this.map);

			if (this.options.hasOwnProperty('geoJSON') && this.options.geoJSON.hasOwnProperty('urls') && Object.keys(this.options.geoJSON.urls).length) {
				this.#privateLoadGeoJSON()
					.then(data => {
						this.geoJSON = { data: data };

						// public method loadGeoJSON
						this.methodLoadGeoJSON(this, data);
					})
					.catch(error => {
						console.error('Ошибка загрузки GeoJSON:', error);
					});
			}

			if (this.options.hasOwnProperty('props') && this.options.props.hasOwnProperty('markers')) {
				if (this.options.props.markers.showMarker && this.options.data.length) {
					const coordColumns = {
						lat: (this.options.props.markers.columnIndex.lat ?? null),
						lon: (this.options.props.markers.columnIndex.lon ?? null)
					};

					if (coordColumns.lat !== null && coordColumns.lon !== null) {
						this.options.data.forEach(row => {
							const coordMarker = [
								parseFloat(row.values[coordColumns.lat]),
								parseFloat(row.values[coordColumns.lon])
							];

							let iconMarker = L.icon({
								iconUrl: '/admin/portal/assets/front/images/vendors/leaflet/marker-icon.svg',
								shadowUrl: '/admin/portal/assets/front/images/vendors/leaflet/marker-shadow.svg',
								iconSize: [25, 41],
								shadowSize: [41, 41],
								iconAnchor: [12, 41],
								popupAnchor: [1, -34]
							});

							const marker = L.marker(coordMarker, {icon: iconMarker}).addTo(this.map);

							if (this.options.props.markers.showPopup && this.options.props.markers.hasOwnProperty('popupContent')) {
								if (typeof this.options.props.markers.popupContent === 'function') {
									const popupContent = this.options.props.markers.popupContent.apply(this, [row]);

									if (popupContent !== '') {
										marker.bindPopup(popupContent, {
											maxWidth: 300,
											minWidth: 220
										});
									}
								}
							}
						});
					}
				}
			}

			// Используем дополнительный инстанс-метод для расширения функционала в рендере класса
			this.methodExtendRender(this);
		} catch(e) {
			console.error('Ошибка создания карты:', e);
		}
	}
}

rmc.dashboardLeaflet = function({ options = {}, extension = {} }) {
	if (Object.keys(extension).length) {
		DashboardLeafletExtension.registerExtension({
			...{
				renderTo: `${options.general.renderTo}`
			},
			...extension
		});
	}

	(new DashboardLeafletRenderer({
		...options,
		...{
			data: (options.data.primaryData.items || [])
		}
	}));
}
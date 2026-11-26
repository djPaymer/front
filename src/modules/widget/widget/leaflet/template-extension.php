<?
	$modulePath = "widget/widget/leaflet";
	include "modules/includes.php";
?>
<? if (isset($widgetLeafletData) && count($widgetLeafletData) > 0): ?>
	<script type="text/javascript">
		class DashboardSessionStorage {
			storageKeyDate = `dashboard_FilterDate_${visApi().getDashboard().guid}_${visApi().getDashboard().sheets[0].guid}`;
			storageKeyBase = `dashboard_FilterBase_${visApi().getDashboard().guid}_${visApi().getDashboard().sheets[0].guid}`;
			storageKeyCollapsed = `dashboard_FilterCollapsed_${visApi().getDashboard().guid}_${visApi().getDashboard().sheets[0].guid}`;

			getStorageKey(type = 'date') {
				let key = '';

				switch (type) {
					case 'base': key = this.storageKeyBase; break;
					case 'collapsed': key = this.storageKeyCollapsed; break;
					default: key = this.storageKeyDate;
				}

				return key;
			}

			set(arStorage, type = 'date') {
				const storageKey = this.getStorageKey(type);
				sessionStorage.setItem(`${storageKey}`, JSON.stringify(arStorage));
			}

			get(type = 'date') {
				const storageKey = this.getStorageKey(type);
				const arStorage = sessionStorage.getItem(`${storageKey}`);
				return arStorage ? JSON.parse(arStorage) : [];
			}

			remove(type = 'date') {
				const storageKey = this.getStorageKey(type);
				sessionStorage.removeItem(`${storageKey}`);
			}
		}

		document.storage = new DashboardSessionStorage();

		(function($){
			let w = <?= json_encode($widgetLeafletData["w"][0]); ?>;

			w.data.primaryData.items = <?= json_encode($widgetLeafletData["data"]); ?>;
			w.data.primaryData.items.lastItem = w.data.primaryData.items[w.data.primaryData.items.length - 1];

			w.general = {
				...w.general,
				...{
					// Begin: KNP
					mode: 'heatMap', // ['heatMap', 'heatMapMo', 'azsMap', 'azsMapMo']
					modeMoName: '',
					filters: [
						{ widgetGuid: '6eb5b8e3b937422aa257ae27b837ce60' },
						{ widgetGuid: 'ecd9a78524494467aa61b693e551d952' },
						{ widgetGuid: 'db053160e0a64b71ade20ae98b6e626a', type: 'date' },
						{ widgetGuid: '3a17eb519938452bb7526c8b2f90345c', type: 'base' }
					]
					// End: KNP
				}
			};

			w.props = {
				view: {
					lat: 65.6,
					lon: 93.6,
					zoom: 4.48
				},
				zoom: {
					min: 4.48,
					max: 15
				}
			};

			w.geoJSON = {
				urls: {
					krasnoyarsk: '/admin/portal/assets/config/geojson/GEOJSON_Kras.geojson',
					moBorder: '/admin/portal/assets/config/geojson/GEOJSON_MO_border.geojson'
				}
			};

			const extension = {
				name: 'knp-map',
				version: '1.0.0',
				styles: [
					{
						selectors: [
							'.leaflet-wrapper [data-map-mode]'
						],
						styles: `
							transition: none;
							cursor: pointer;
							position: absolute;
							top: 20px;
							right: 20px;
							font-family: var(--dashboard-font-family);
							font-size: var(--dashboard-font-size-base);
							font-weight: var(--dashboard-font-weight-bold);
							line-height: var(--dashboard-font-line-height-base);
							white-space: nowrap;
							padding: var(--dashboard-margin-base) var(--dashboard-margin-large-extra);
							border: 0px solid transparent;
							border-radius: var(--dashboard-border-radius-large);
							box-shadow: 0px 2px 10px rgba(var(--dashboard-theme-text-main-rgb), 0.2);
							z-index: 1000;`
					},
					{
						selectors: [
							'.leaflet-wrapper [data-map-mode="heatMap"]'
						],
						styles: `
							color: #ffffff;
							background: var(--dashboard-color-status-red);`
					},
					{
						selectors: [
							'.leaflet-wrapper [data-map-mode="heatMap"]:hover'
						],
						styles: `
							background: var(--dashboard-color-other-red-700);`
					},
					{
						selectors: [
							'.leaflet-wrapper [data-map-mode="heatMap"]:active'
						],
						styles: `
							background: var(--dashboard-color-other-red-500);`
					},
					{
						selectors: [
							'.leaflet-wrapper [data-map-mode="heatMapMo"]'
						],
						styles: `
							color: #ffffff;
							background: var(--dashboard-color-other-grey-600);`
					},
					{
						selectors: [
							'.leaflet-wrapper [data-map-mode="heatMapMo"]:hover'
						],
						styles: `
							background: var(--dashboard-color-other-grey-700);`
					},
					{
						selectors: [
							'.leaflet-wrapper [data-map-mode="heatMapMo"]:active'
						],
						styles: `
							background: var(--dashboard-color-other-grey-500);`
					},
					{
						selectors: [
							'.leaflet-wrapper [data-map-mode="azsMap"]',
							'.leaflet-wrapper [data-map-mode="azsMapMo"]'
						],
						styles: `
							color: var(--dashboard-theme-text-main);
							background: var(--dashboard-theme-widget-first);`
					},
					{
						selectors: [
							'.leaflet-wrapper [data-map-mode="azsMap"]:hover',
							'.leaflet-wrapper [data-map-mode="azsMapMo"]:hover'
						],
						styles: `
							background: var(--dashboard-theme-btns-secondary-bg-hover);`
					},
					{
						selectors: [
							'.leaflet-wrapper [data-map-mode="azsMap"]:active',
							'.leaflet-wrapper [data-map-mode="azsMapMo"]:active'
						],
						styles: `
							background: var(--dashboard-theme-btns-secondary-bg-active);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .gradient-container'
						],
						styles: `
							display: flex;
							gap: 4px;
							flex-direction: column;
							width: 100%;`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .gradient-container .gradient-line'
						],
						styles: `
							display: inline-block;
							width: 100%;
							height: var(--dashboard-margin-base);
							vertical-align: top;
							background: linear-gradient(to right, #ffcccc, #ff0000);
							border-radius: var(--dashboard-border-radius-small);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .gradient-container .gradient-label'
						],
						styles: `
							display: flex;
							gap: var(--dashboard-margin-small-extra);	
							flex-wrap: wrap;
							justify-content: space-between;
							font-size: var(--dashboard-font-size-small-extra);
							color: var(--dashboard-theme-text-main);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .gradient-container .gradient-label .label--full'
						],
						styles: `
							flex: 0 0 auto;
							width: 100%;`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container'
						],
						styles: `
							text-align: center;
							padding: var(--dashboard-margin-small) var(--dashboard-margin-base);
							background-color: var(--dashboard-theme-widget-second);
							border: 1px solid transparent;
							border-left: 4px solid transparent;
							border-radius: var(--dashboard-border-radius-base);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container[data-status]'
						],
						styles: `
							cursor: pointer;
							background-color: var(--dashboard-theme-elems-form-control-bg-base);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container[data-status]:hover'
						],
						styles: `
							background-color: var(--dashboard-theme-btns-secondary-bg-active);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container[data-status]:active'
						],
						styles: `
							background-color: var(--dashboard-theme-btns-secondary-bg-hover);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--all'
						],
						styles: `
							border-color: var(--dashboard-theme-text-main);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--incident'
						],
						styles: `
							border-color: var(--dashboard-color-status-red);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--incident .h3'
						],
						styles: `
							color: var(--dashboard-color-status-red);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--incident.active',
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--incident.active .h3'
						],
						styles: `
							color: var(--dashboard-color-primary-white);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--incident.active'
						],
						styles: `
							background-color: var(--dashboard-color-status-red);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--risk'
						],
						styles: `
							border-color: var(--dashboard-color-status-yellow);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--risk .h3'
						],
						styles: `
							color: var(--dashboard-color-status-yellow);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--risk.active',
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--risk.active .h3'
						],
						styles: `
							color: var(--dashboard-color-primary-white);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--risk.active'
						],
						styles: `
							background-color: var(--dashboard-color-status-yellow);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--planned'
						],
						styles: `
							border-color: var(--dashboard-color-status-green);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--planned .h3'
						],
						styles: `
							color: var(--dashboard-color-status-green);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--planned.active',
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--planned.active .h3'
						],
						styles: `
							color: var(--dashboard-color-primary-white);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--planned.active'
						],
						styles: `
							background-color: var(--dashboard-color-status-green);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--nowork'
						],
						styles: `
							border-color: var(--dashboard-color-primary-blue-active);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--nowork .h3'
						],
						styles: `
							color: var(--dashboard-color-primary-blue-active);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--nowork.active',
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--nowork.active .h3'
						],
						styles: `
							color: var(--dashboard-color-primary-white);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--nowork.active'
						],
						styles: `
							background-color: var(--dashboard-color-primary-blue-active);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--nodata'
						],
						styles: `
							border-color: var(--dashboard-color-other-grey-300);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--nodata .h3'
						],
						styles: `
							color: var(--dashboard-color-other-grey-300);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--nodata.active',
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--nodata.active .h3'
						],
						styles: `
							color: var(--dashboard-color-primary-white);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info .info-container.info-container--nodata.active'
						],
						styles: `
							background-color: var(--dashboard-color-other-grey-300);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info table.table--rating tbody > tr > td'
						],
						styles: `
							text-align: left !important;
							padding: var(--dashboard-margin-small-extra) !important;`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info table.table--rating tbody > tr:first-child > td'
						],
						styles: `
							padding-top: 0 !important;`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements .panel-info table.table--rating tbody > tr > td:first-child',
							'.leaflet-wrapper .custom-elements .panel-info table.table--rating tbody > tr > td:last-child'
						],
						styles: `
							padding-left: 0 !important;
							padding-right: 0 !important;`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements #panel-info-heatmap .panel-head .panel-head__info .gradient-container',
							'.leaflet-wrapper .custom-elements #panel-info-heatmap .panel-head .panel-head__info .gradient-container .gradient-line'
						],
						styles: `
							height: var(--dashboard-margin-small);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements #panel-info-heatmap:not(.show) .panel-head .panel-head__info'
						],
						styles: `
							position: relative;
							padding-bottom: var(--dashboard-margin-base);`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements #panel-info-heatmap:not(.show) .panel-head .panel-head__info .gradient-container'
						],
						styles: `
							position: absolute;
							left: 0;
							bottom: 0;`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements #panel-info-heatmap.show .panel-head .panel-head__info .gradient-container'
						],
						styles: `
							display: none;`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements #panel-filters.show'
						],
						styles: `
							display: flex !important;
							max-width: 1044px;
							width: 1044px;
							overflow: visible;`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements #panel-filters.show .panel-head'
						],
						styles: `
							flex: 0 0 auto;
							width: 200px;`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements #panel-filters.show .panel-body'
						],
						styles: `
							flex: 1 1 auto;
							margin: 0;`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements #panel-filters.show .panel-body .filter-row'
						],
						styles: `
							display: flex;
							gap: var(--dashboard-margin-base);
							width: 100%;`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements #panel-filters.show .panel-body .filter-row .filter-col'
						],
						styles: `
							flex: 1 1 auto;
							width: 50%;`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements #panel-filters.show .panel-body .filter-row .filter-placeholder',
							'.leaflet-wrapper .custom-elements #panel-filters.show .panel-body .filter-row .filter-placeholder .placeholder'
						],
						styles: `
							width: 100%;
							height: 36px;`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements #panel-filters.with-base.show'
						],
						styles: `
							max-width: 1092px;
							width: 1092px;`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements #panel-filters.with-base.show .panel-body .filter-row .filter-button'
						],
						styles: `
							flex: 0 0 auto;
							width: 36px;`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements #panel-filters.with-base.show .panel-body .filter-row .filter-button img',
							'.leaflet-wrapper .custom-elements #panel-filters.with-base.show .panel-body .filter-row .filter-button svg'
						],
						styles: `
							vertical-align: top;`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements #panel-filters.with-base.show .panel-body .filter-row .filter-button .btn'
						],
						styles: `
							border-radius: 8px;`
					},
					{
						selectors: [
							'.leaflet-wrapper .custom-elements #panel-filters.with-base.show .panel-body .filter-row .filter-button .btn svg'
						],
						styles: `
							fill: var(--bs-btn-color);`
					}
				],
				methods: {
					changeElementVisibilityAndMapView: (self) => {
						let mode = self.mapMode.templates[`${self.mapMode.current}`];
						let bounds = L.latLngBounds();

						// Change visibility to the markers and map view
						bounds = self.changeMarkerVisibilityAndMapView(self, bounds, mode);

						// Change visibility to the heatmap layers and map view
						bounds = self.changeHeatmapVisibilityAndMapView(self, bounds, mode);

						if (bounds.isValid()) {
							self.map.fitBounds(bounds, {
								padding: [80, 80],
								maxZoom: 12,
								duration: 0.5
							});
						}
					},
					changeHeatmapVisibilityAndMapView: (self, bounds, mode) => {
						if (self.mapLayers.hasOwnProperty('heatmap')) {
							let idxNoWork = ((self.mapMode.filters.status.length) ? $.inArray('nowork', self.mapMode.filters.status) : -1);
							let layerStatus = [...self.mapMode.filters.status];

							if (idxNoWork !== -1) {
								layerStatus.splice(idxNoWork, 1);
							}

							self.mapLayers.heatmap.eachLayer(function(l) {
								if (l.feature) {
									let layer = l.getElement();

									if (layer) {
										let layerName = l.feature.properties.NAME || l.feature.properties.name || 'Неизвестный МО';
										let layerVisibility = {};

										if (layerStatus.length) {
											// Visibility by filters
											layerVisibility = ((self.mapMode.current === 'heatMap')
												? ((layerStatus.includes(`${((l.feature.hasOnlyNoData === false) ? l.feature.colors.type : 'nodata')}`))
													? { display: '', opacity: '' }
													: { display: '', opacity: '0' }
												)
												: ((self.mapMode.current === 'heatMapMo')
													? {
														display: '',
														opacity: `${((layerName !== self.mapMode.moName) ? '0' : '')}`
													}
													: { display: 'none', opacity: '' }
												)
											);
										} else {
											// Base visibility
											layerVisibility = ((self.mapMode.current === 'heatMap')
												? { display: '', opacity: '' }
												: ((self.mapMode.current === 'heatMapMo')
													? {
														display: '',
														opacity: `${((layerName !== self.mapMode.moName) ? '0' : '')}`
													}
													: { display: 'none', opacity: '' }
												)
											);
										}

										$(layer).css(layerVisibility);

										if (
											(mode.marker.mo && !bounds.isValid() && layerName === self.mapMode.moName) || 
											(!mode.marker.show && self.mapMode.filters.status.length && layerVisibility.display !== 'none' && layerVisibility.opacity !== '0')
										) {
											bounds.extend(l._bounds._southWest);
											bounds.extend(l._bounds._northEast);
										}
									}
								}
							});
						}

						return bounds;
					},
					changeMarkerVisibilityAndMapView: (self, bounds, mode) => {
						self.$mapMarkers.forEach(m => {
							if (!m.marker._map) {
								m.marker.addTo(self.map);
							}

							if (!mode.marker.show && self.mapMode.filters.status.length === 0) {
								bounds.extend(m.marker._latlng);
							}

							let marker = m.marker.getElement();

							if (marker) {
								let markerVisibility = {};

								if (self.mapMode.filters.status.length) {
									// Visibility by filters
									markerVisibility = ((mode.marker.show)
										? ((mode.marker.mo)
											? ((m.moName === self.mapMode.moName)
												? ((self.mapMode.filters.status.includes(`${m.statusCode}`))
													? { display: '' }
													: { display: 'none' }
												)
												: { display: 'none' })
											: ((self.mapMode.filters.status.includes(`${m.statusCode}`))
												? { display: '' }
												: { display: 'none' }
											))
										: { display: 'none' }
									);
								} else {
									// Base visibility
									markerVisibility = ((mode.marker.show)
										? ((mode.marker.mo)
											? ((m.moName === self.mapMode.moName)
												? { display: '' }
												: { display: 'none' })
											: { display: '' })
										: { display: 'none' }
									);
								}

								$(marker).css(markerVisibility);

								if (mode.marker.show && markerVisibility.display !== 'none') {
									bounds.extend(m.marker._latlng);
								}
							}
						});

						return bounds;
					},
					changeMapMode: (self) => {
						let mode = self.mapMode.templates[`${self.mapMode.current}`];

						// Change state on made toggler button
						self.$el.modeToggler
							.attr('data-map-mode', `${self.mapMode.current}`)
							.removeClass('d-none')
							.html(mode.title);

						// Render heatmap layers if need
						if (
							(!(self.mapLayers.hasOwnProperty('heatmap'))) && 
							['heatMap', 'heatMapMo'].includes(`${self.mapMode.current}`)
						) {
							self.renderLayerHeatmap(self);
						}

						// Change visibility to the map elements and map view
						self.changeElementVisibilityAndMapView(self);

						// Change visibility to the panel elements
						Object.keys(mode.panel).forEach(key => {
							if (key === 'InfoHeatmap' && mode.panel[`${key}`]) {
								if (self.$el[`panel${key}`].children().length === 0) {
									// Render heatmap info if need
									self.renderPanelInfoHeatmap(self);
								}
							}

							if (key === 'InfoMO' && self.mapMode.moName != '') {
								let moInfo = self.renderMoInfoBase(self, self.mapMode.moName);
								self.$el[`panel${key}`].html(moInfo.content);
							}

							self.$el[`panel${key}`].css({
								display: `${((mode.panel[`${key}`]) ? 'block' : 'none')}`
							});

							if (self.$el[`panel${key}`].find('.panel-head').length) {
								// Change panel collapse state
								let isExpanded = Object.keys(self.mapMode.statePanel).reduce((res, el) => {
									if (self.mapMode.statePanel[`${el}`].panel.includes(`${key}`)) {
										res = self.mapMode.statePanel[`${el}`].isExpanded;
									}
									return res;
								}, false);

								if (isExpanded) {
									self.$el[`panel${key}`].addClass('show');
								} else {
									self.$el[`panel${key}`].removeClass('show');
								}
							}

							if (self.$el[`panel${key}`].find('[data-filter]').length) {
								// Change state on filters
								self.$el[`panel${key}`].find('[data-filter]').each((idx, el) => {
									let filter = { $el: $(el) };

									filter.type = filter.$el.attr('data-filter');
									filter.value = filter.$el.attr(`data-${filter.type}`);

									if (Object.keys(self.mapMode.filters).includes(`${filter.type}`) && self.mapMode.filters[`${filter.type}`].length) {
										if (self.mapMode.filters[`${filter.type}`].includes(`${filter.value}`)) {
											filter.$el.addClass('active');
										} else {
											filter.$el.removeClass('active');
										}
									} else {
										filter.$el.removeClass('active');
									}
								});
							}
						});
					},
					changeMapZIndex: (self, widgets) => {
						if (widgets.length) {
							let parentWidget = {
								$el: self.$mapContainer.closest('.va-widget'),
								zIndex: 0
							};

							if (typeof parentWidget.$el.data('zIndex') === "undefined") {
								parentWidget.guid = $(parentWidget.$el).attr('id').split('widget-')[1];
								parentWidget.zIndex = (visApi().getWidgetByGuid(`${parentWidget.guid}`).widgetState.zIndex ?? 0);

								parentWidget.$el.data('zIndex', parseInt(parentWidget.zIndex));
							}

							parentWidget.zIndex = parentWidget.$el.data('zIndex');

							widgets.each((idx, placeholder) => {
								let widget = {
									$el: $(`#widget-${$(placeholder).attr('data-widget')}`)
								};

								if (typeof widget.$el !== 'undefined') {
									widget.guid = $(widget.$el).attr('id').split('widget-')[1];
									widget.zIndex = (visApi().getWidgetByGuid(`${widget.guid}`).widgetState.zIndex ?? 0);

									if (self.mapMode.statePanel.filters.isExpanded) {
										if (parseInt(widget.zIndex) <= parentWidget.zIndex) {
											parentWidget.zIndex = (parseInt(widget.zIndex) - 1);
										}
									} else {
										if (parseInt(widget.zIndex) >= parentWidget.zIndex) {
											parentWidget.zIndex = (parseInt(widget.zIndex) + 1);
										}
									}
								}
							});

							parentWidget.$el.css({
								'z-index': parentWidget.zIndex
							});
						}
					},
					createMarkerIconWithBadge: (self, { type, statusColor, priceStatus, size = 44 }) => {
						const g = self.GLYPHS[type] || self.GLYPHS.azs;

						if (type !== 'baseFilter') {
							const stroke = type === 'base' ? '#000000' : '#ffffff';
							const glyph = type === 'base' ? '#000000' : '#ffffff';

							const showBadge = type !== 'base';
							const badgeColor = self.getPriceBadgeColor(priceStatus);

							const badgeSize = 16;
							const badgeOffset = 4;

							let badgeSvg = '';

							if (showBadge) {
								badgeSvg = `
									<circle cx="${size - badgeOffset - badgeSize/2}" cy="${badgeOffset + badgeSize/2}" r="${badgeSize/2}" fill="${badgeColor}" stroke="white" stroke-width="2"/>
									<svg x="${size - badgeOffset - badgeSize + 3}" y="${badgeOffset + 2}" width="${badgeSize - 6}" height="${badgeSize - 6}" viewBox="${self.RUBLE_ICON.vb}">
										<path fill="white" d="${self.RUBLE_ICON.d}"/>
									</svg>
								`;
							}

							const svg = `
								<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
									<circle cx="${size/2}" cy="${size/2}" r="${size/2 - 4}" fill="${statusColor}" stroke="${stroke}" stroke-width="${size > 44 ? 4 : 3}"/>
									<svg x="${size * 0.25}" y="${size * 0.25}" width="${size * 0.5}" height="${size * 0.5}" viewBox="${g.vb}">
										<path fill="${glyph}" d="${g.d}"/>
									</svg>
									${badgeSvg}
								</svg>
							`;

							return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
						} else {
							return `
								<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
									<path d="${g.d}"/>
								</svg>
							`;
						}

						// return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
					},
					initTooltips: (self) => {
						let $isolationParent = (self.$wrapper.closest('#dashboard-isolation').length) ? $('#dashboard-isolation') : self.$wrapper;

						if ($.fn.isDashboardRenderer($isolationParent)) {
							$isolationParent.DashboardRenderer().initTooltips();
						}
					},
					getAddressIcon: (self) => {
						return `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 640 640">
							<path fill="#666" d="${self.ADDRESS_ICON.d}"/>
						</svg>`;
					},
					getMarkers: (self) => {
						let $result = self.$mapMarkers;

						if ($result.length == 0 && self.options.data.length) {
							self.options.data.forEach(row => {
								const markerData = {
									lat: parseFloat(row.values[0]),
									lon: parseFloat(row.values[1]),
									name: row.values[2],
									status: (row.values[3] || ''),
									tip_azs: (row.values[8] || 'azs'),
									address: (row.values[9] || ''),
									moName: (row.values[21] || 'Неизвестный МО'),
									ost_92: document.lib.replaceNull(row.values[4]),
									ost_95: document.lib.replaceNull(row.values[5]),
									ost_98: document.lib.replaceNull(row.values[6]),
									ost_dt_l: document.lib.replaceNull(row.values[7]),
									ost_dt_z: document.lib.replaceNull(row.values[14]),
									ost_dt_a: document.lib.replaceNull(row.values[15]),
									ost_dt_m: document.lib.replaceNull(row.values[16]),
									priceStatus: null,
									price_92: document.lib.replaceNull(row.values[10]),
									price_95: document.lib.replaceNull(row.values[11]),
									price_98: document.lib.replaceNull(row.values[12]),
									price_dt_l: document.lib.replaceNull(row.values[13]),
									price_dt_z: document.lib.replaceNull(row.values[17]),
									price_dt_a: document.lib.replaceNull(row.values[18]),
									price_dt_m: document.lib.replaceNull(row.values[19]),
									date_razliv: document.lib.replaceNull(row.values[20]),
									moPerIncident: (parseFloat(row.values[22]) || 0),
									moPerRisk: (parseFloat(row.values[23]) || 0),
									azsInMO: (parseFloat(row.values[24]) || 0),
									azsIncidentInMO: (parseFloat(row.values[25]) || 0),
									azsRiskInMO: (parseFloat(row.values[26]) || 0),
									price_MO_92: document.lib.replaceNull(row.values[27]),
									price_MO_95: document.lib.replaceNull(row.values[28]),
									price_MO_98: document.lib.replaceNull(row.values[29]),
									price_MO_dt_l: document.lib.replaceNull(row.values[30]),
									price_MO_dt_z: document.lib.replaceNull(row.values[31]),
									price_MO_dt_a: document.lib.replaceNull(row.values[32]),
									price_MO_dt_m: document.lib.replaceNull(row.values[33]),
									rabotaAZS: document.lib.replaceNull(row.values[34])
								};

								if (isNaN(markerData.lat) || isNaN(markerData.lon)) return;

								markerData.statusColor = self.getStatusColor(markerData.status);
								markerData.statusCode = self.getStatusCode(markerData.status);
								markerData.type = ((markerData.tip_azs === 'Нефтебаза') ? 'base' : 'azs');

								markerData.iconUrl = self.createMarkerIconWithBadge(self, {
									type: markerData.type,
									statusColor: markerData.statusColor,
									priceStatus: markerData.priceStatus
								});
								markerData.customIcon = L.divIcon({
									className: 'custom-marker',
									html: `<img src="${markerData.iconUrl}" alt="marker" style="width: 44px; height: 44px; display: block;">`,
									iconSize: [44, 44],
									iconAnchor: [22, 22],
									popupAnchor: [0, -22]
								});

								const marker = L.marker([markerData.lat, markerData.lon], { icon: markerData.customIcon });

								marker._moName = markerData.moName;
								marker._status = markerData.status;
								marker._moPerIncident = markerData.moPerIncident;
								marker._moPerRisk = markerData.moPerRisk;
								marker._azsInMO = markerData.azsInMO;
								marker._azsIncidentInMO = markerData.azsIncidentInMO;
								marker._azsRiskInMO = markerData.azsRiskInMO;

								marker.on('mouseover', function(e) {
									if (self.$el.tooltipMarker) {
										const typeLabel = markerData.tip_azs === 'Нефтебаза' ? 'Нефтебаза' : 'АЗС';
										const addressIcon = self.getAddressIcon(self);

										if (self.$el.tooltipMo) {
											self.$el.tooltipMo.css('display', 'none');
										}

										self.$el.tooltipMarker.html(`
											<div>
												<div style="font-weight: 700; font-size: 15px; color: #1a1a1a;">${markerData.name || 'Без названия'}</div>
												<div style="color: #666; font-size: 13px;">${typeLabel}</div>
												${markerData.address ? `<div style="display: flex; align-items: center; gap: 6px; color: #888; font-size: 12px; margin-top: 2px;">
													${addressIcon}
													<span>${markerData.address}</span>
												</div>` : ''}
											</div>
										`);
										self.$el.tooltipMarker.css('display', 'block');
									}
								});

								marker.on('mouseout', function(e) {
									if (self.$el.tooltipMarker) {
										self.$el.tooltipMarker.css('display', 'none');
									}
								});

								const fuelsData = [
									{ label: 'АИ-92', value: markerData.ost_92, price: markerData.price_92 },
									{ label: 'АИ-95', value: markerData.ost_95, price: markerData.price_95 },
									{ label: 'АИ-98', value: markerData.ost_98, price: markerData.price_98 },
									{ label: 'ДТ летнее', value: markerData.ost_dt_l, price: markerData.price_dt_l },
									{ label: 'ДТ зимнее', value: markerData.ost_dt_z, price: markerData.price_dt_z },
									{ label: 'ДТ арктическое', value: markerData.ost_dt_a, price: markerData.price_dt_a },
									{ label: 'ДТ межсезонное', value: markerData.ost_dt_m, price: markerData.price_dt_m }
								];

								let divDate = '';
								let tableRows = '';
								let tableHeaders = '';
								let tableWidth = '';

								if (markerData.type === 'azs') {
									tableHeaders = `
										<th style="padding: 4px 10px 4px 0; text-align: left; font-weight: 600; color: #4b5563;">Топливо</th>
										<th style="padding: 4px 10px; text-align: center; font-weight: 600; color: #4b5563;">Литры</th>
										<th style="padding: 4px 0 4px 10px; text-align: right; font-weight: 600; color: #4b5563;">Цена, р.</th>
									`;
									tableWidth = 'min-width: 320px;';

									fuelsData.forEach(f => {
										const val = (f.value !== null && f.value !== undefined && f.value !== '') ? f.value : '—';
										const displayVal = val === '—' ? '—' : val;
										const price = (f.price !== null && f.price !== undefined && f.price !== '') ? f.price : '—';
										tableRows += `
											<tr style="border-bottom: 1px solid #eee;">
												<td style="padding: 6px 10px 6px 0; text-align: left;">${f.label}</td>
												<td style="padding: 6px 10px; text-align: center;">${document.lib.useFormat(document.lib.replaceNull(displayVal))}</td>
												<td style="padding: 6px 0 6px 10px; text-align: center;">${document.lib.useFormat(document.lib.replaceNull(price))}</td>
											</tr>
										`;
									});
								} else {
									divDate = `<div style="font-weight: 400; font-size: 12px;">Дата разлива: ${markerData.date_razliv}</div>`;
									tableHeaders = `
										<th style="padding: 4px 10px 4px 0; text-align: left; font-weight: 600; color: #4b5563;">Топливо</th>
										<th style="padding: 4px 10px; text-align: right; font-weight: 600; color: #4b5563;">Тыс. тонн</th>
									`;
									tableWidth = 'min-width: 220px;';

									fuelsData.forEach(f => {
										const val = (f.value !== null && f.value !== undefined && f.value !== '') ? f.value : '—';
										const displayVal = val === '—' ? '—' : val;
										tableRows += `
											<tr style="border-bottom: 1px solid #eee;">
												<td style="padding: 6px 10px 6px 0; text-align: left;">${f.label}</td>
												<td style="padding: 6px 10px; text-align: right;">${document.lib.useFormat(document.lib.replaceNull(displayVal))}</td>
											</tr>
										`;
									});
								}

								const popupContent = `
									<div style="${tableWidth} font-family: Arial, sans-serif; font-size: 13px;">
										<div style="font-weight: 700; font-size: 16px; color: #1a1a1a; margin-bottom: 6px;">${markerData.name || 'Без названия'}</div>
										<div style="margin-bottom: 10px;">Статус: <span style="font-weight: bold; color: ${markerData.statusColor};">${markerData.status || 'не указан'}</span></div>
										<div style="margin-bottom: 10px;">Режим работы: <span style="font-weight: bold;">${markerData.rabotaAZS || 'не указан'}</span></div>
										<div style="font-weight: 600; font-size: 14px; color: #333; margin: 10px 0 0 0; border-top: 1px solid #e5e7eb; padding-top: 10px;">Остатки топлива</div>
										${divDate}
										<table style="width: 100%; border-collapse: collapse; font-size: 13px;">
											<thead>
												<tr style="border-bottom: 2px solid #d1d5db;">
													${tableHeaders}
												</tr>
											</thead>
											<tbody>
												${tableRows}
											</tbody>
										</table>
									</div>
								`;

								marker.bindPopup(popupContent, {
									maxWidth: ((markerData.type === 'azs') ? 500 : 300),
									minWidth: ((markerData.type === 'azs') ? 320 : 220),
									className: 'custom-popup'
								});

								$result.push({
									marker: marker,
									type: markerData.type,
									statusColor: markerData.statusColor,
									statusCode: markerData.statusCode,
									priceStatus: markerData.priceStatus,
									status: markerData.status,
									moName: markerData.moName,
									moPerIncident: markerData.moPerIncident,
									moPerRisk: markerData.moPerRisk,
									azsInMO: markerData.azsInMO,
									azsIncidentInMO: markerData.azsIncidentInMO,
									azsRiskInMO: markerData.azsRiskInMO,
									fuels: {
										'92': markerData.ost_92,
										'95': markerData.ost_95,
										'98': markerData.ost_98,
										'dt_l': markerData.ost_dt_l,
										'dt_z': markerData.ost_dt_z,
										'dt_a': markerData.ost_dt_a,
										'dt_m': markerData.ost_dt_m
									},
									fuelsPrice: {  // Добавляем объект с ценами
										'92': markerData.price_92,
										'95': markerData.price_95,
										'98': markerData.price_98,
										'dt_l': markerData.price_dt_l,
										'dt_z': markerData.price_dt_z,
										'dt_a': markerData.price_dt_a,
										'dt_m': markerData.price_dt_m
									},
									moPrices: {
										'92': markerData.price_MO_92,
										'95': markerData.price_MO_95,
										'98': markerData.price_MO_98,
										'dt_l': markerData.price_MO_dt_l,
										'dt_z': markerData.price_MO_dt_z,
										'dt_a': markerData.price_MO_dt_a,
										'dt_m': markerData.price_MO_dt_m
									}
								});

								// Собираем данные по МО с учетом статусов АЗС
								const moName = markerData.moName || 'Неизвестный МО';
								if (!self.moDataMap[moName]) {
									self.moDataMap[moName] = {
										moPerIncident: markerData.moPerIncident || 0,
										moPerRisk: markerData.moPerRisk || 0,
										azsInMO: markerData.azsInMO || 0,
										azsIncidentInMO: markerData.azsIncidentInMO || 0,
										azsRiskInMO: markerData.azsRiskInMO || 0
									};
									self.moStatusMap[moName] = {
										hasIncident: false,
										hasRisk: false,
										hasPlanned: false,
										hasNoData: false,
										hasNoWork: false
									};
								}

								// Отслеживаем статусы АЗС в МО
								if (markerData.status === 'Инцидент') self.moStatusMap[moName].hasIncident = true;
								else if (markerData.status === 'Риск') self.moStatusMap[moName].hasRisk = true;
								else if (markerData.status === 'Планово') self.moStatusMap[moName].hasPlanned = true;
								else if (markerData.status === 'Нет данных') self.moStatusMap[moName].hasNoData = true;
								else self.moStatusMap[moName].hasNoWork = true;
							});
						}

						return $result;
					},
					getMOColor: (moPerIncident, moPerRisk, hasOnlyNoData) => {
						// Если в МО только АЗС со статусом 'Нет данных' - окрашиваем в серый
						if (hasOnlyNoData) {
							return {
								fill: 'rgba(128, 128, 128, 0.4)',
								border: '#7b8794',
								type: 'nodata',
								label: 'Нет данных'
							};
						}

						if (moPerIncident !== null && moPerIncident !== undefined && moPerIncident > 0) {
							return {
								fill: `rgba(255, 0, 0, ${Math.min(0.3 + moPerIncident / 100 * 0.6, 0.9)})`,
								border: '#ff0000',
								type: 'incident',
								label: 'Инцидент'
							};
						} else if (moPerRisk !== null && moPerRisk !== undefined && moPerRisk > 0) {
							return {
								fill: `rgba(255, 200, 0, ${Math.min(0.3 + moPerRisk / 100 * 0.5, 0.8)})`,
								border: '#e59708',
								type: 'risk',
								label: 'Риск'
							};
						} else {
							return {
								fill: 'rgba(0, 200, 0, 0.4)',
								border: '#14ae5c',
								type: 'planned',
								label: 'Планово'
							};
						}
					},
					getMoInfoBase: (self, moName = null) => {
						return (self.$mapMarkers.reduce((res, m) => {
							if (m.type === 'azs' && (moName === null || (moName !== null && m.moName === moName))) {
								res.totalAzs++;

								if (m.status === 'Инцидент') res.incidentCount++;
								else if (m.status === 'Риск') res.riskCount++;
								else if (m.status === 'Планово') res.planovoCount++;
								else if (m.status === 'Нет данных') res.noDataCount++;
								else res.noWorkCount++;

								Object.keys(m.fuels).forEach(fuelKey => {
									if (!res.fuels[fuelKey]) {
										res.fuels[fuelKey] = { total: 0, count: 0, totalPrice: 0 };
									}
									const val = parseFloat(m.fuels[fuelKey]);
									if (!isNaN(val) && val > 0) {
										res.fuels[fuelKey].total += val;
										res.fuels[fuelKey].count++;
									}
								});

								if (m.moPrices && Object.keys(res.moPrices).length === 0) {
									res.moPrices = m.moPrices;
								}
							}

							return res;
						}, {
							name: ((moName !== null) ? moName : 'Общая информация'),
							incidentCount: 0,
							riskCount: 0,
							planovoCount: 0,
							noDataCount: 0,
							noWorkCount: 0,
							totalAzs: 0,
							fuels: {},
							moPrices: {}
						}));
					},
					getPriceBadgeColor: (priceStatus) => {
						if (priceStatus === null || priceStatus === undefined || priceStatus === '') {
							return '#7b8794';
						} else if (priceStatus === 'Риск') {
							return '#dc3545';
						} else if (priceStatus === 'Нет риска') {
							return '#28a745';
						} else {
							return '#7b8794';
						}
					},
					getStatusColor: (status) => {
						if (status === 'Планово') return '#14ae5c';
						else if (status === 'Риск') return '#e59708';
						else if (status === 'Инцидент') return '#ce3434';
						else if (status === 'Нет данных') return '#7b8794';
						else return '#2a72de';
					},
					getStatusCode: (status) => {
						if (status === 'Планово') return 'planned';
						else if (status === 'Риск') return 'risk';
						else if (status === 'Инцидент') return 'incident';
						else if (status === 'Нет данных') return 'nodata';
						else return 'nowork';
					},
					getTopMO: (self, type) => {
						const moData = {};

						self.$mapMarkers.forEach(m => {
							const moName = m.moName || 'Неизвестный МО';

							if (!moData[moName]) {
								moData[moName] = {
									moPerIncident: m.moPerIncident || 0,
									moPerRisk: m.moPerRisk || 0,
									azsInMO: m.azsInMO || 0,
									azsIncidentInMO: m.azsIncidentInMO || 0,
									azsRiskInMO: m.azsRiskInMO || 0
								};
							}
						});

						const sorted = Object.keys(moData).map(name => ({
							name: name,
							value: type === 'incident' ? moData[name].moPerIncident : moData[name].moPerRisk,
							azsCount: moData[name].azsInMO,
							incidentCount: moData[name].azsIncidentInMO,
							riskCount: moData[name].azsRiskInMO
						})).filter(item => item.value > 0);

						sorted.sort((a, b) => b.value - a.value);
						return sorted.slice(0, 5);
					},
					handleMOClick: (self, moName) => {
						if (self.mapMode.moName !== moName) {
							self.mapMode.current = ((self.mapMode.current.split('Mo').length == 1)
								? `${self.mapMode.current}Mo`
								: self.mapMode.current);
							self.mapMode.moName = moName;

							self.changeMapMode(self);
						}
					},
					renderLayerAzs: (self) => {
						self.$mapMarkers.forEach(m => {
							if (!m.marker._map) {
								m.marker.addTo(self.map);
							}
						});
					},
					renderLayerHeatmap: (self) => {
						if (!(self.hasOwnProperty('geoJSON') && self.geoJSON.data.hasOwnProperty('moBorder'))) {
							console.error('GeoJSON границ МО не загружен');
							return;
						}

						if (self.mapMode.current === 'heatMap') {
							self.renderPanelInfoHeatmap(self);
						}

						// Создаем слой тепловой карты для всех МО
						self.mapLayers.heatmap = L.geoJSON(self.geoJSON.data['moBorder'], {
							style: function(feature) {
								const name = feature.properties.NAME || feature.properties.name || '';
								const moData = self.moDataMap[name];
								const moStatus = self.moStatusMap[name];

								if (moData && moStatus) {
									// Проверяем, есть ли только АЗС со статусом 'Нет данных'
									const hasOnlyNoData = (
										moStatus.hasNoData && 
										!moStatus.hasIncident && 
										!moStatus.hasRisk && 
										!moStatus.hasPlanned
									);

									const colors = self.getMOColor(moData.moPerIncident, moData.moPerRisk, hasOnlyNoData);

									feature.colors = colors;
									feature.hasOnlyNoData = hasOnlyNoData;

									return {
										fillColor: colors.fill,
										fillOpacity: 0.8,
										color: colors.border,
										weight: 2,
										opacity: 0.9,
										dashArray: moData.moPerIncident === 0 && moData.moPerRisk === 0 && !hasOnlyNoData ? '5, 5' : null
									};
								} else {
									return {
										fillColor: 'rgba(0, 128, 0, 0.05)',
										fillOpacity: 0.3,
										color: '#14ae5c',
										weight: 1,
										opacity: 0.5,
										dashArray: '5, 5'
									};
								}
							},
							onEachFeature: function(feature, layer) {
								const name = feature.properties.NAME || feature.properties.name || 'Неизвестный МО';
								const moData = self.moDataMap[name];
								const moStatus = self.moStatusMap[name];

								layer.bindTooltip(function() {
									let tooltipText = `<strong>${name}</strong><br>`;

									if (moData && moStatus) {
										const hasOnlyNoData = (
											moStatus.hasNoData && 
											!moStatus.hasIncident && 
											!moStatus.hasRisk && 
											!moStatus.hasPlanned
										);

										if (hasOnlyNoData) {
											tooltipText += `
												Статус: <span style="color: #7b8794; font-weight: bold;">Нет данных</span><br>
												Всего АЗС: ${moData.azsInMO}
											`;
										} else {
											const colors = self.getMOColor(moData.moPerIncident, moData.moPerRisk, false);
											const incidentText = `${document.lib.useFormat(document.lib.replaceNull(moData.moPerIncident), {style: 'unit'})} (${moData.azsIncidentInMO} из ${moData.azsInMO})`;
											const riskText = `${document.lib.useFormat(document.lib.replaceNull(moData.moPerRisk), {style: 'unit'})} (${moData.azsRiskInMO} из ${moData.azsInMO})`;

											tooltipText += `
												Статус: <span style="color: ${colors.border}; font-weight: bold;">${colors.label}</span><br>
												Инциденты: ${incidentText}<br>
												Риски: ${riskText}
											`;
										}
									} else {
										tooltipText += 'Нет данных по АЗС';
									}

									return tooltipText;
								}, {
									permanent: false,
									direction: 'top',
									className: 'heatmap-tooltip'
								});

								layer.on('click', function(e) {
									const moName = feature.properties.NAME || feature.properties.name || 'Неизвестный МО';
									self.handleMOClick(self, moName);
								});
							}
						});
						self.mapLayers.heatmap.addTo(self.map);

						if (self.mapMode.current === 'heatMapMo' && self.mapMode.moName !== '') {
							self.handleMOClick(self, self.mapMode.moName);
						}
					},
					renderMoInfoBase: (self, moName = null) => {
						let moInfo = {
							data: self.getMoInfoBase(self, moName),
							rows: [],
							content: ''
						};
						let fuelLabels = {
							'92': 'АИ-92',
							'95': 'АИ-95',
							'98': 'АИ-98',
							'dt_l': 'ДТ-Л',
							'dt_z': 'ДТ-З',
							'dt_a': 'ДТ-А',
							'dt_m': 'ДТ-М'
						};
						let fuelKeys = Object.keys(moInfo.data.fuels);

						if (fuelKeys.length > 0) {
							fuelKeys.forEach(key => {
								let data = moInfo.data.fuels[key];
								// Берем среднюю цену из moInfo.data.moPrices
								let avgPrice = moInfo.data.moPrices && moInfo.data.moPrices[key] !== null && moInfo.data.moPrices[key] !== undefined && moInfo.data.moPrices[key] !== '' 
									? moInfo.data.moPrices[key] 
									: '—';

								moInfo.rows.push(`
									<tr>
										<td>${fuelLabels[key] || key}</td>
										<td>${document.lib.useFormat(document.lib.replaceNull(data.total))}</td>
										<td>${document.lib.useFormat(document.lib.replaceNull(avgPrice))}</td>
									</tr>
								`);
							});
						} else {
							moInfo.rows.push(`
								<tr>
									<td colspan="3">Нет данных по топливу</td>
								</tr>
							`);
						}

						moInfo.content = `
							<div class="panel-head">
								<div class="panel-head__collapse">
									<button class="btn btn-icon btn-secondary" data-action="collapse" data-panel="info">
										<i data-state="expanded" class="fa fa-chevron-down"></i>
										<i data-state="collapsed" class="fa fa-info"></i>
									</button>
								</div>
								<div class="panel-head__info">
									<div class="h3 mb-0">
										<strong>${moInfo.data.name}</strong>
									</div>
								</div>
								${((moName !== null) ? `
									<div class="panel-head__close">
										<button class="btn-close btn--small" id="close-mo-info"></button>
									</div>
								` : '')}
							</div>

							<div class="panel-body">
								<!-- Плашки в 3 ряда по 2 штуки -->
								<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 16px;">
									<div class="info-container info-container--all" data-filter="status" data-status="all">
										<div class="text-uppercase">Всего АЗС</div>
										<div class="h3 mt-1 mb-0">
											<strong>${moInfo.data.totalAzs}</strong>
										</div>
									</div>
									<div class="info-container info-container--planned${((self.mapMode.filters.status.includes('planned')) ? ' active' : '')}" data-filter="status" data-status="planned">
										<div class="text-uppercase">Планово</div>
										<div class="h3 mt-1 mb-0">
											<strong>${moInfo.data.planovoCount}</strong>
										</div>
									</div>
									<div class="info-container info-container--incident${((self.mapMode.filters.status.includes('incident')) ? ' active' : '')}" data-filter="status" data-status="incident">
										<div class="text-uppercase">Инциденты</div>
										<div class="h3 mt-1 mb-0">
											<strong>${moInfo.data.incidentCount}</strong>
										</div>
									</div>
									<div class="info-container info-container--risk${((self.mapMode.filters.status.includes('risk')) ? ' active' : '')}" data-filter="status" data-status="risk">
										<div class="text-uppercase">Риски</div>
										<div class="h3 mt-1 mb-0">
											<strong>${moInfo.data.riskCount}</strong>
										</div>
									</div>
									<div class="info-container info-container--nowork${((self.mapMode.filters.status.includes('v')) ? ' active' : '')}" data-filter="status" data-status="nowork">
										<div class="text-uppercase">На рем. / не раб.</div>
										<div class="h3 mt-1 mb-0">
											<strong>${moInfo.data.noWorkCount}</strong>
										</div>
									</div>
									<div class="info-container info-container--nodata${((self.mapMode.filters.status.includes('nodata')) ? ' active' : '')}" data-filter="status" data-status="nodata">
										<div class="text-uppercase">Нет данных</div>
										<div class="h3 mt-1 mb-0">
											<strong>${moInfo.data.noDataCount}</strong>
										</div>
									</div>
								</div>

								<div class="mt-2">
									<div class="mb-2 text-large">
										<strong>Остатки топлива</strong>
									</div>
									<table>
										<thead>
											<tr>
												<th>Топливо</th>
												<th>Литры</th>
												<th>Ср. цена</th>
											</tr>
										</thead>
										<tbody>
											${moInfo.rows.join('')}
										</tbody>
									</table>
								</div>
							</div>
						`;

						return moInfo;
					},
					renderPanelInfoGeneral: (self) => {
						let baseInfo = self.renderMoInfoBase(self, null);

						self.$el.panelInfoGeneral.html(baseInfo.content);
						self.$el.panelInfoGeneral.css('display', 'block');
					},
					renderPanelInfoHeatmap: (self) => {
						let topInfo = {
							data: {
								incident: self.getTopMO(self, 'incident'),
								risk: self.getTopMO(self, 'risk')
							},
							list: {},
							content: ''
						};

						Object.keys(topInfo.data).forEach(key => {
							if (topInfo.data[`${key}`].length > 0) {
								topInfo.list[`${key}`] = topInfo.data[`${key}`].map((item, index) => 
									`<tr>
										<td>${index + 1}.</td>
										<td>${item.name}</td>
										<td style="color: ${((key === 'incident') ? '#ce3434' : '#e59708')}; white-space: nowrap;">
											<strong>${document.lib.useFormat(document.lib.replaceNull(item.value), {style: 'unit'})} (${item[`${key}Count`]} из ${item.azsCount})</strong>
										</td>
									</tr>`
								).join('');
							} else {
								topInfo.list[`${key}`] = `
									<tr>
										<td colspan="3" style="color: var(--dashboard-color-other-grey-300);">Нет данных</td>
									</tr>`;
							}
						});

						topInfo.content = `
							<div class="panel-head">
								<div class="panel-head__collapse">
									<button class="btn btn-icon btn-secondary" data-action="collapse" data-panel="heatmap">
										<i data-state="expanded" class="fa fa-chevron-down"></i>
										<i data-state="collapsed" class="fa fa-thermometer-3"></i>
									</button>
								</div>
								<div class="panel-head__info">
									<div class="h3 mb-0">
										<strong>Тепловая карта</strong>
									</div>
									<div class="gradient-container">
										<div class="gradient-line"></div>
									</div>
								</div>
							</div>

							<div class="panel-body">
								<div class="gradient-container">
									<div class="gradient-line"></div>
									<div class="gradient-label">
										<span class="label label--start">0 %</span>
										<span class="label label--end">100 %</span>
										<span class="label label--full">Насыщенность = процент инцидентов в муниципалитете</span>
									</div>
								</div>

								<div class="mt-2">
									<div class="mb-2 text-large">
										<strong style="color: #ce3434;">Топ-5 муниципалитетов по инцидентам</strong>
									</div>
									<table class="table--rating">
										<tbody>
											${topInfo.list.incident}
										</tbody>
									</table>
								</div>

								<div class="mt-2">
									<div class="mb-2 text-large">
										<strong style="color: #e59708;">Топ-5 муниципалитетов по рискам</strong>
									</div>
									<table class="table--rating">
										<tbody>
											${topInfo.list.risk}
										</tbody>
									</table>
								</div>
							</div>
						`;

						self.$el.panelInfoHeatmap.html(topInfo.content);
						self.$el.panelInfoHeatmap.css('display', 'block');
					},
					renderPanelFilters: (self) => {
						let filters = {
							base: self.mapMode.filters.widgets.filter(el => (el.hasOwnProperty('type') && el.type === 'base')),
							list: self.mapMode.filters.widgets.filter(el => (!(el.hasOwnProperty('type') && (el.type === 'base' || el.type === 'date')))),
							content: ''
						};	
						let widgetBase = {
							addClass: '',
							data: visApi().getWidgetByGuid(`${filters.base[0].widgetGuid}`).w.data,
							selectedValues: visApi().getSelectedValues(`${filters.base[0].widgetGuid}`),
							showButton: false
						};

						if (filters.base.length) {
							widgetBase.index = widgetBase.data.data.findIndex(row => row.text === 'Нефтебаза');

							if (widgetBase.index !== -1) {
								widgetBase.active = ((typeof widgetBase.selectedValues !== 'undefined' && widgetBase.selectedValues.findIndex(el => el[0] === 'Нефтебаза') !== -1) ? true : false);
								widgetBase.addClass = 'with-base';
								widgetBase.showButton = true;
							}
						}

						filters.content = `
							<div class="panel-head">
								<div class="panel-head__collapse">
									<button class="btn btn-icon btn-secondary" data-action="collapse" data-panel="filters">
										<i data-state="expanded" class="fa fa-chevron-down"></i>
										<i data-state="collapsed" class="fa fa-filter"></i>
									</button>
								</div>
								<div class="panel-head__info">
									<div class="h3 mb-0">
										<strong>Фильтры</strong>
									</div>
								</div>
							</div>

							<div class="panel-body">
								<div class="filter-row">
									${Object.keys(filters.list).map(key => {
										return $('<div/>', {
											class: 'filter-col',
											html: $('<div/>', {
												class: 'filter-placeholder placeholder-glow',
												attr: {
													'data-widget': `${filters.list[`${key}`].widgetGuid}`
												}
											})
										}).get(0).outerHTML;
									}).join('')}
									${((widgetBase.showButton) ? `
										<div class="filter-button">
											<button class="btn btn-icon btn-${((widgetBase.active) ? 'primary' : 'secondary')}" data-action="base" data-bs-container="#panel-filters" data-bs-toggle="tooltip" title="Нефтебазы">
												${self.createMarkerIconWithBadge(self, {
													type: 'baseFilter',
													size: 36
												})}
											</button>
										</div>
									` : '')}
								</div>
							</div>
						`;

						self.$el.panelFilters
							.addClass(widgetBase.addClass)
							.html(filters.content);
						self.$el.panelFilters.css('display', 'block');

						if ((self.mapMode.statePanel.filters.isExpanded ?? false) === true) {
							self.changeMapZIndex(self, self.$el.panelFilters.find('.filter-placeholder[data-widget]'));
						}
					}
				},
				patches: {
					methodExtendConstructor: {
						self: (self) => {
							self.elStyleBase = {
								'animation': 'fadeIn 0.3s ease-in-out',
								'pointer-events': 'none',
								'position': 'absolute',
								'display': 'none',
								'font-weight': 'normal',
								'color': 'black',
								'padding': 'var(--dashboard-margin-base) var(--dashboard-margin-large)',
								'background': 'rgba(255, 255, 255, 0.95)',
								'border': '0px solid transparent',
								'border-radius': 'var(--dashboard-border-radius-large)',
								'box-shadow': '0 4px 12px rgba(0,0,0,0.3)',
								'z-index': '1000'
							};

							self.GLYPHS = {
								azs:  { vb: '0 0 512 512', d: 'M32 64C32 28.7 60.7 0 96 0L256 0c35.3 0 64 28.7 64 64l0 192 8 0c48.6 0 88 39.4 88 88l0 32c0 13.3 10.7 24 24 24s24-10.7 24-24l0-154c-27.6-7.1-48-32.2-48-62l0-64L384 64c-8.8-8.8-8.8-23.2 0-32s23.2-8.8 32 0l77.3 77.3c12 12 18.7 28.3 18.7 45.3l0 13.5 0 24 0 32 0 152c0 39.8-32.2 72-72 72s-72-32.2-72-72l0-32c0-22.1-17.9-40-40-40l-8 0 0 144c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32s14.3-32 32-32L32 64zM96 80l0 96c0 8.8 7.2 16 16 16l128 0c8.8 0 16-7.2 16-16l0-96c0-8.8-7.2-16-16-16L112 64c-8.8 0-16 7.2-16 16z' },
								base: { vb: '0 0 724 622', d: 'M362 86.9656C0 86.9656 0 173.966 0 173.966V534.966C0 534.966 0 621.966 362 621.966C381.722 621.966 400.369 621.707 418 621.219V87.7122C400.369 87.2239 381.722 86.9656 362 86.9656ZM724 173.966V534.966C724 534.966 724 583.963 571 608.417V100.514C724 124.968 724 173.966 724 173.966ZM549 97.3159C518.349 93.2768 482.329 90.1741 440 88.4599V254.966H515V276.966H440V350.966H515V371.966H440V445.966H515V466.966H440V540.966H515V561.966H440V620.471C482.329 618.757 518.349 615.654 549 611.615V97.3159ZM108 89.3643C136.569 82.7481 173.216 76.2706 219 71.6545V6.6214C172.91 11.2808 136.363 17.864 108 24.6439V89.3643ZM351 65.0006C309.569 65.2652 272.677 67.0161 240 69.7271V4.69252C272.554 1.99474 309.421 0.261055 351 0V65.0006ZM373 65.0006C414.432 65.2652 451.324 67.0161 484 69.7271V4.69251C451.446 1.99474 414.58 0.261055 373 0V65.0006ZM616 89.3643C587.431 82.748 550.784 76.2706 505 71.6544V6.62138C551.09 11.2808 587.637 17.864 616 24.6439V89.3643ZM638 94.8837C680.605 106.454 699 116.966 699 116.966C699 116.966 724 103.966 724 85.4656C724 66.9656 699 53.9656 699 53.9656C699 53.9656 681.387 42.643 638 30.3672V94.8837ZM86 94.8837V30.3672C42.613 42.643 25 53.9656 25 53.9656C25 53.9656 0 66.9656 0 85.4656C0 103.966 25 116.966 25 116.966C25 116.966 43.3945 106.454 86 94.8837Z'},
								baseFilter: { vb: '0 0 36 36', d: 'M18 11.1923C7 11.1923 7 13.836 7 13.836V24.8056C7 24.8056 7 27.4492 18 27.4492C18.5993 27.4492 19.1659 27.4414 19.7017 27.4265V11.215C19.1659 11.2002 18.5993 11.1923 18 11.1923ZM29 13.836V24.8056C29 24.8056 29 26.2945 24.3508 27.0375V11.604C29 12.3471 29 13.836 29 13.836ZM23.6823 11.5068C22.7509 11.3841 21.6564 11.2898 20.3702 11.2377V16.2973H22.6492V16.9658H20.3702V19.2144H22.6492V19.8526H20.3702V22.1012H22.6492V22.7393H20.3702V24.9879H22.6492V25.626H20.3702V27.4038C21.6564 27.3517 22.7509 27.2574 23.6823 27.1347V11.5068ZM10.2818 11.2652C11.1499 11.0642 12.2635 10.8673 13.6547 10.7271V8.75092C12.2542 8.89251 11.1436 9.09255 10.2818 9.29857V11.2652ZM17.6657 10.5249C16.4068 10.5329 15.2858 10.5861 14.2928 10.6685V8.69231C15.282 8.61033 16.4023 8.55765 17.6657 8.54972V10.5249ZM18.3343 10.5249C19.5932 10.5329 20.7143 10.5861 21.7072 10.6685V8.69231C20.718 8.61033 19.5977 8.55765 18.3343 8.54972V10.5249ZM25.7182 11.2652C24.8501 11.0642 23.7365 10.8673 22.3453 10.7271V8.75092C23.7458 8.89251 24.8564 9.09255 25.7182 9.29857V11.2652ZM26.3867 11.4329C27.6814 11.7845 28.2403 12.1039 28.2403 12.1039C28.2403 12.1039 29 11.7089 29 11.1467C29 10.5846 28.2403 10.1896 28.2403 10.1896C28.2403 10.1896 27.7051 9.8455 26.3867 9.47248V11.4329ZM9.61326 11.4329V9.47248C8.29487 9.8455 7.75967 10.1896 7.75967 10.1896C7.75967 10.1896 7 10.5846 7 11.1467C7 11.7089 7.75967 12.1039 7.75967 12.1039C7.75967 12.1039 8.31862 11.7845 9.61326 11.4329Z' }
							};

							self.ADDRESS_ICON = {
								vb: '0 0 640 640',
								d: 'M128 252.6C128 148.4 214 64 320 64C426 64 512 148.4 512 252.6C512 371.9 391.8 514.9 341.6 569.4C329.8 582.2 310.1 582.2 298.3 569.4C248.1 514.9 127.9 371.9 127.9 252.6zM320 320C355.3 320 384 291.3 384 256C384 220.7 355.3 192 320 192C284.7 192 256 220.7 256 256C256 291.3 284.7 320 320 320z'
							};

							self.RUBLE_ICON = {
								vb: '0 0 640 640',
								d: 'M208 96C190.3 96 176 110.3 176 128L176 336L136 336C122.7 336 112 346.7 112 360C112 373.3 122.7 384 136 384L176 384L176 432L136 432C122.7 432 112 442.7 112 456C112 469.3 122.7 480 136 480L176 480L176 512C176 529.7 190.3 544 208 544C225.7 544 240 529.7 240 512L240 480L392 480C405.3 480 416 469.3 416 456C416 442.7 405.3 432 392 432L240 432L240 384L352 384C431.5 384 496 319.5 496 240C496 160.5 431.5 96 352 96L208 96zM352 320L240 320L240 160L352 160C396.2 160 432 195.8 432 240C432 284.2 396.2 320 352 320z'
							};

							self.mapMode = {
								current: (self.options.general.mode ?? 'heatMap'),
								moName: (self.options.general.modeMoName ?? 'Неизвестный МО'),
								filters: {
									status: [],
									statusList: ['all', 'incident', 'risk', 'planned', 'nowork', 'nodata'],
									widgets: (self.options.general.filters ?? {})
								},
								statePanel: {
									filters: {
										// isExpanded: (document.storage.get('collapsed') ?? false),
										isExpanded: false,
										panel: ['Filters']
									},
									info: {
										isExpanded: true,
										panel: ['InfoGeneral', 'InfoMO']
									},
									heatmap: {
										isExpanded: true,
										panel: ['InfoHeatmap']
									}
								},
								templates: {
									heatMap: {
										title: 'Скрыть тепловую карту',
										panel: { Filters: true, InfoGeneral: true, InfoHeatmap: true, InfoMO: false },
										marker: { show: false, mo: false }
									},
									heatMapMo: {
										title: 'Вернуться к тепловой карте',
										panel: { Filters: true, InfoGeneral: false, InfoHeatmap: false, InfoMO: true },
										marker: { show: true, mo: true }
									},
									azsMap: {
										title: 'Тепловая карта по инцидентам АЗС',
										panel: { Filters: true, InfoGeneral: true, InfoHeatmap: false, InfoMO: false },
										marker: { show: true, mo: false }
									},
									azsMapMo: {
										title: 'Тепловая карта по инцидентам АЗС',
										panel: { Filters: true, InfoGeneral: false, InfoHeatmap: false, InfoMO: true },
										marker: { show: true, mo: true }
									}
								}
							};

							self.moDataMap = {};
							self.moStatusMap = {}; // Для отслеживания статусов АЗС в МО

							self.mapMode.statePanel.filters.isExpanded = ((Array.isArray(self.mapMode.statePanel.filters.isExpanded) && self.mapMode.statePanel.filters.isExpanded.length === 0)
								? false
								: self.mapMode.statePanel.filters.isExpanded
							);

							self.$el = {
								modeToggler: self.renderPopoverElement({
									class: 'd-none',
									id: 'mode-toggler',
									html: self.mapMode.templates[`${self.mapMode.current}`].title
								}),
								panelInfoGeneral: self.renderPopoverElement({
									class: `panel-info panel-info--end panel-info--down${(((self.mapMode.statePanel.info.isExpanded ?? true) === true) ? ' show' : '')}`,
									id: 'panel-info-general'
								}),
								panelInfoHeatmap: self.renderPopoverElement({
									class: `panel-info panel-info--start panel-info--down${(((self.mapMode.statePanel.heatmap.isExpanded ?? true) === true) ? ' show' : '')}`,
									id: 'panel-info-heatmap'
								}),
								panelInfoMO: self.renderPopoverElement({
									class: `panel-info panel-info--end panel-info--down${(((self.mapMode.statePanel.info.isExpanded ?? true) === true) ? ' show' : '')}`,
									id: 'panel-info-mo'
								}),
								panelFilters: self.renderPopoverElement({
									class: `panel-info panel-info--start panel-info--up${(((self.mapMode.statePanel.filters.isExpanded ?? false) === true) ? ' show' : '')}`,
									id: 'panel-filters',
									style: {
										'height': '60px'
									}
								}),
								tooltipMarker: self.renderPopoverElement({
									id: 'marker-tooltip',
									style: {
										...self.elStyleBase,
										...{
											'max-width': '360px',
											'left': '20px',
											'bottom': '20px',
											'font-size': '14px',
											'line-height': '1.5',
											'color': '#1a1a1a'
										}
									}
								}),
								tooltipMo: self.renderPopoverElement({
									id: 'mo-tooltip',
									style: {
										...self.elStyleBase,
										...{
											'max-width': '460px',
											'left': '20px',
											'bottom': '20px',
											'font-size': '16px'
										}
									}
								})
							};

							Object.keys(self.$el).forEach(elKey => {
								self.$wrapper.find('.custom-elements').append(self.$el[`${elKey}`]);
							});

							self.$el.modeToggler.off('click').on('click', function() {
								self.mapMode.current = ((self.mapMode.current === 'heatMap') 
									? 'azsMap'
									: 'heatMap');
								self.mapMode.moName = '';

								self.changeMapMode(self);
							});
						}
					},
					methodExtendRender: {
						self: (self) => {
							$(document)
								.off('click', `#${self.options.general.renderTo} .panel-info [data-action="collapse"]`)
								.on('click', `#${self.options.general.renderTo} .panel-info [data-action="collapse"]`, (e, source) => {
									let $target = $(e.currentTarget);
									let panel = {
										$el: $target.closest('.panel-info'),
										key: $target.attr('data-panel')
									};

									self.mapMode.statePanel[`${panel.key}`].isExpanded = !self.mapMode.statePanel[`${panel.key}`].isExpanded;

									panel.$el.toggleClass('show');

									if (panel.key === 'filters') {
										if (typeof source === 'undefined') {
											// Change storage filter collapsed state
											document.storage.set(self.mapMode.statePanel[`${panel.key}`].isExpanded, 'collapsed');
										}

										// Change zIndex on map widget
										panel.$widgets = panel.$el.find('.filter-placeholder[data-widget]');
										self.changeMapZIndex(self, panel.$widgets);
									}
								})
								.off('click', `#${self.options.general.renderTo} .panel-info .info-container[data-status]`)
								.on('click', `#${self.options.general.renderTo} .panel-info .info-container[data-status]`, (e) => {
									let $target = $(e.currentTarget);
									let status = $target.attr('data-status');

									if (typeof status !== 'undefined' && self.mapMode.filters.statusList.includes(status)) {
										if (status !== 'all') {
											let idxStatus = $.inArray(`${status}`, self.mapMode.filters.status);

											if (idxStatus !== -1) {
												self.mapMode.filters.status.splice(idxStatus, 1);
												$target.removeClass('active');
											} else {
												self.mapMode.filters.status.push(`${status}`);
												$target.addClass('active');
											}
										} else {
											// Clear filter
											self.mapMode.filters.status = [];
											$target.siblings('.active').removeClass('active');
										}

										// Change visibility to the map elements and map view (by chosen status)
										self.changeElementVisibilityAndMapView(self);
									}
								})
								.off('click', `#${self.options.general.renderTo} .panel-info [data-action="base"]`)
								.on('click', `#${self.options.general.renderTo} .panel-info [data-action="base"]`, (e) => {
									let newValues = [];
									let widgetBase = {
										$button: $(e.currentTarget),
										guid: self.mapMode.filters.widgets.filter(el => (el.hasOwnProperty('type') && el.type === 'base'))[0].widgetGuid
									};

									widgetBase.selectedValues = visApi().getSelectedValues(`${widgetBase.guid}`);
									widgetBase.data = visApi().getWidgetByGuid(`${widgetBase.guid}`).w.data;
									widgetBase.active = ((typeof widgetBase.selectedValues !== 'undefined' && widgetBase.selectedValues.findIndex(el => el[0] === 'Нефтебаза') !== -1) ? true : false);

									if (widgetBase.active) {
										// Hide type "base"
										newValues = widgetBase.data.data.reduce((res, data) => {
											if (data.text !== 'Нефтебаза') {
												res[0].push(`${data.text}`);
											}
											return res;
										}, [[]]);

										visApi().setFilterSelectedValues(widgetBase.guid, newValues, function() {
											widgetBase.$button.removeClass('btn-primary').addClass('btn-secondary');
										});
									} else {
										// Show type "base"
										newValues = widgetBase.data.data.map(data => [`${data.text}`]);

										visApi().setFilterSelectedValues(widgetBase.guid, newValues, function() {
											widgetBase.$button.removeClass('btn-secondary').addClass('btn-primary');
										});
									}
								})
								.off('click', `#${self.options.general.renderTo} #close-mo-info`)
								.on('click', `#${self.options.general.renderTo} #close-mo-info`, () => {
									self.mapMode.current = self.mapMode.current.split('Mo')[0];
									self.mapMode.moName = '';

									self.changeMapMode(self);
								});

							if (self.mapMode.filters.widgets.length) {
								self.mapMode.filters.widgets.forEach(widget => {
									visApi().onSelectedValuesChangedListener({ guid: `mapFilter_${widget.widgetGuid}`, widgetGuid: `${widget.widgetGuid}` }, function() {
										if (self.mapMode.filters.widgets.findIndex(el => (el.widgetGuid === `${widget.widgetGuid}` && (!(el.hasOwnProperty('type') && el.type === 'date')))) !== -1) {
											document.storage.set(true, 'collapsed');
										} else {
											self.$el.panelFilters.find('[data-action="collapse"]').trigger('click', `${widget.widgetGuid}`);
										}
									});
								});
							}
						}
					},
					methodLoadGeoJSON: {
						before: (self, data) => {
							// const widgetDate = self.mapMode.filters.widgets.filter(el => (el.hasOwnProperty('type') && el.type === 'date'));

							// visApi().onSelectedValuesChangedListener({ guid: `dashboard_FilterDate_${visApi().getDashboard().guid}`, widgetGuid: `${widgetDate[0].widgetGuid}` }, function({ widgetGuid, filter, selectedValues }) {
							// 	if (self.$el.panelFilters.hasClass('show')) {
							// 		self.$el.panelFilters.find('[data-action="collapse"]').trigger('click');
							// 	}
							// });
						},
						self: (self, data) => {
							try {
								if (!data['krasnoyarsk'] || !data['moBorder']) {
									console.error('GeoJSON данные не загружены');
									return;
								}

								self.mapLayers.fill = L.geoJSON(data['krasnoyarsk'], {
									style: {
										fillColor: 'var(--dashboard-theme-widget-first)',
										fillOpacity: 0.8,
										color: 'transparent',
										weight: 0,
										opacity: 0
									},
									onEachFeature: function(feature, layer) {
										layer.interactive = false;
									}
								});
								self.mapLayers.fill.addTo(self.map);

								self.mapLayers.border = L.geoJSON(data['moBorder'], {
									style: {
										fillColor: 'rgba(255, 200, 100, 0.1)',
										fillOpacity: 0.5,
										color: 'red',
										weight: 2,
										opacity: 0.9
									},
									onEachFeature: function(feature, layer) {
										const name = feature.properties.NAME || feature.properties.name || 'Красноярский край';

										const defaultStyle = {
											fillColor: 'rgba(255, 200, 100, 0.1)',
											fillOpacity: 0.5,
											color: 'red',
											weight: 2
										};

										const hoverStyle = {
											fillColor: 'rgba(255, 200, 100, 0.3)',
											fillOpacity: 0.7,
											color: '#ff4444',
											weight: 3
										};

										const highlightStyle = {
											fillColor: 'rgba(255, 200, 100, 0.4)',
											fillOpacity: 0.8,
											color: '#ff8800',
											weight: 4
										};

										function shouldHighlight() {
											const currentZoom = self.map.getZoom();
											return currentZoom <= 10;
										}

										function onZoomEnd() {
											if (!shouldHighlight()) {
												self.mapLayers.border.eachLayer(function(l) {
													if (l.feature) {
														l.setStyle(defaultStyle);
													}
												});

												if (self.$el.tooltipMo) {
													self.$el.tooltipMo.css('display', 'none');
												}
											}
										}

										if (!window._zoomHandlerAdded) {
											self.map.on('zoomend', onZoomEnd);
											window._zoomHandlerAdded = true;
										}

										layer.on('click', function(e) {
											const currentZoom = self.map.getZoom();

											if (currentZoom <= 10) {
												const moName = feature.properties.NAME || feature.properties.name || 'Красноярский край';

												self.mapLayers.border.eachLayer(function(l) {
													if (l.feature) {
														l.setStyle(defaultStyle);
													}
												});
												layer.setStyle(highlightStyle);

												self.handleMOClick(self, moName);
											}
										});

										layer.on('mouseover', function(e) {
											const currentZoom = self.map.getZoom();
											if (shouldHighlight()) {
												if (self.$el.tooltipMo) {
													self.$el.tooltipMo.text(name);
													self.$el.tooltipMo.css('display', 'block');
												}
												const isHighlighted = (
													layer.options && layer.options.style && layer.options.style.color === '#ff8800'
												);
												if (!isHighlighted) {
													layer.setStyle(hoverStyle);
												}
											}
										});

										layer.on('mouseout', function(e) {
											if (self.$el.tooltipMo) {
												self.$el.tooltipMo.css('display', 'none');
											}
											const isHighlighted = (
												layer.options && layer.options.style && layer.options.style.color === '#ff8800'
											);
											if (!isHighlighted) {
												layer.setStyle(defaultStyle);
											}
										});
									}
								});
								self.mapLayers.border.addTo(self.map);
							} catch(e) {
								console.error('Ошибка добавления слоев:', e);
							}
						},
						after: (self, data) => {
							self.$mapMarkers = self.getMarkers(self);

							// Render filters
							self.renderPanelFilters(self);

							// Render general info on the all mode
							self.renderPanelInfoGeneral(self);

							switch (self.mapMode.current) {
								case 'heatMap':
								case 'heatMapMo':
									self.renderLayerHeatmap(self);
								break;
								default:
									self.renderLayerAzs(self);
							}

							// Set current mode
							self.changeMapMode(self);

							// Init dashboard tooltips
							self.initTooltips(self);
						}
					}
				}
			};

			document.lib.renderLeaflet({
				options: w,
				extension: extension
			});
		}(jQuery));
	</script>
<? endif; ?>
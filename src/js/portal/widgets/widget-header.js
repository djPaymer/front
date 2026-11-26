class DashboardHeaderCreator {
	#getHeaderContent({ headerSettings = {}, breadcrumb = [], navs = [], sourceGuid = '' }) {
		let headerRows = [];
		let headerRowNavs = [];
		let headerContent = {
			title: '',
			updateInfo: [],
			iconGroup: [],
			breadcrumb: [],
			navs: []
		};

		if (headerSettings.dhrOffcanvasShow == true) {
			headerContent.title = $('<span/>', {
				class: 'dashboard-header__title',
				html: [
					$('<div/>', {
						class: 'header-offcanvas',
						html: $('<button/>', {
							class: 'btn btn-icon btn-secondary btn--small',
							attr: {
								'type': 'button',
								'data-bs-toggle': 'offcanvas',
								'data-bs-target': `#offcanvasHeader-${sourceGuid}`
							},
							html: $('<i/>', { class: 'fa fa-bars' })
						}).get(0).outerHTML
					}),
					$('<div/>', {
						class: 'header-title',
						html: `${headerSettings.dhrHeaderTitle}`
					})
				]
			});
		} else {
			headerContent.title = $('<div/>', {
				class: 'dashboard-header__title',
				html: $('<div/>', {
					class: 'header-title',
					html: `${headerSettings.dhrHeaderTitle}`
				})
			});
		}

		if (headerSettings.dhrUpdateInfoShow == true) {
			if (headerSettings.dhrUpdateInfoDateShow == true) {
				headerContent.updateInfo.push(
					$('<div/>', {
						class: 'update-info__item update-info__item--date',
						attr: { 'data-title': `${headerSettings.dhrUpdateInfoDateTitle}:` },
						html: headerSettings.dhrUpdateInfoDateValue
					})
				);
			}

			if (headerSettings.dhrUpdateInfoPeriodShow == true) {
				headerContent.updateInfo.push(
					$('<div/>', {
						class: 'update-info__item update-info__item--period',
						attr: { 'data-title': `${headerSettings.dhrUpdateInfoPeriodTitle}:` },
						html: headerSettings.dhrUpdateInfoPeriodValue
					})
				);
			}

			if (headerContent.updateInfo.length) {
				headerContent.updateInfo = $('<div/>', { class: 'update-info', html: headerContent.updateInfo });
			}
		}

		if (headerSettings.dhrIconGroupShow == true && (headerSettings.dhrIconDashboardInfoShow == true || headerSettings.dhrIconThemeSwitchShow == true)) {
			if (headerSettings.dhrIconDashboardInfoShow == true) {
				headerContent.iconGroup.push(
					$('<a/>', {
						href: '#',
						class: 'icon-group__item btn btn-icon btn-secondary',
						attr: {
							'data-action': 'dashboard-info',
							'data-target': `modalDashboardInfo-${sourceGuid}`,
							'data-bs-toggle': 'tooltip',
							'data-bs-placement': 'left',
							'data-bs-title': `${headerSettings.dhrIconDashboardInfoTooltip}`
						},
						html: [
							$('<i/>', { class: 'fa fa-book' })
						]
					})
				);
			}

			if (headerSettings.dhrIconThemeSwitchShow == true) {
				headerContent.iconGroup.push(
					$('<a/>', {
						href: '#',
						class: 'icon-group__item btn btn-icon btn-secondary',
						attr: {
							'data-action': 'theme-switch',
							'data-bs-toggle': 'tooltip',
							'data-bs-placement': 'left',
							'data-bs-title': `${headerSettings.dhrTheme[headerSettings.dhrTheme.state].tooltip}`
						},
						html: [
							$('<i/>', { class: `${headerSettings.dhrTheme[headerSettings.dhrTheme.state].icon}` })
						]
					})
				);
			}

			if (headerContent.iconGroup.length) {
				headerContent.iconGroup = $('<div/>', { class: 'header-controls__icons icon-group', html: headerContent.iconGroup });
			}
		}

		headerRows.push(
			$('<div/>', {
				class: 'header-row',
				html: [
					headerContent.title,
					$('<div/>', {
						class: 'header-controls',
						html: [
							headerContent.updateInfo,
							headerContent.iconGroup
						]
					})
				]
			})
		);

		// Generate block: Breadcrumb
		if (breadcrumb.hasOwnProperty('list') && breadcrumb.list.length) {
			let breadcrumbMore = [];
			let listLength = breadcrumb.list.length;
			let activeItem = breadcrumb.list[listLength - 1];

			if (breadcrumb.hasOwnProperty('home')) {
				headerContent.breadcrumb.push(
					$('<li/>', {
						class: 'breadcrumb-item',
						html: $('<a/>', {
							class: 'breadcrumb-link btn btn-icon btn-secondary btn--small',
							attr: { 'data-trigger': `${(breadcrumb.home.trigger ?? 'click')}` },
							href: `${breadcrumb.home.href}`,
							html: $('<i/>', {
								class: 'fa fa-home'
							})
						})
					})
				);
			}

			for (let i = 0; i < listLength - 1; i++) {
				breadcrumbMore.push(
					$('<li/>', {
						html: $('<a/>', {
							class: 'dropdown-item',
							attr: { 'data-trigger': `${(breadcrumb.list[i].trigger ?? 'click')}` },
							href: `${breadcrumb.list[i].href}`,
							html: `${breadcrumb.list[i].title}`
						})
					})
				);
			}

			if (breadcrumbMore.length) {
				headerContent.breadcrumb.push(
					$('<li>', {
						class: 'breadcrumb-item dropdown',
						html: [
							$('<a/>', {
								href: '#',
								class: 'breadcrumb-link btn btn-icon btn-secondary btn--small',
								attr: { 'data-bs-toggle': 'dropdown' },
								html: $('<i/>', { class: 'fa fa-bars' })
							}),
							$('<ul/>', {
								class: 'dropdown-menu',
								html: breadcrumbMore
							})
						]
					})
				);
			}

			headerContent.breadcrumb.push(
				$('<li/>', {
					class: 'breadcrumb-item active',
					attr: {
						'aria-current': 'page'
					},
					html: $('<span/>', {
						class: 'text-truncate',
						attr: {
							'data-bs-toggle': 'tooltip',
							'data-bs-placement': 'bottom',
							'data-bs-title': `${activeItem.title}`
						},
						html: `${activeItem.title}`
					})
				})
			);

			headerContent.breadcrumb = $('<div/>', {
				class: 'header-breadcrumbs',
				html: $('<nav/>', {
					attr: { 'aria-label': 'breadcrumb' },
					html: $('<ol/>', {
						class: 'breadcrumb',
						html: headerContent.breadcrumb
					})
				})
			});

			headerRowNavs.push(headerContent.breadcrumb);
		}

		// Generate block: Navs
		if (navs.length) {
			navs.forEach(function(item) {
				headerContent.navs.push(
					$('<div/>', {
						class: 'header-nav__item',
						html: $('<a/>', {
							class: `header-nav__link btn btn--secondary btn--small${((item.hasOwnProperty('active') && item.active.toString() == "true") ? ' btn--active' : '')}`,
							attr: { 'data-trigger': `${(item.trigger ?? 'click')}` },
							href: `${item.href}`,
							html: `${item.title}`
						})
					})
				);
			});

			if (headerContent.navs.length) {
				headerContent.navs = $('<div/>', {
					class: 'header-nav-wrap',
					html: $('<div/>', {
						class: 'header-nav',
						html: headerContent.navs
					})
				});

				headerRowNavs.push(headerContent.navs);
			}
		}

		if ((headerContent.breadcrumb.hasOwnProperty('list') && headerContent.breadcrumb.list.length) || headerContent.navs.length) {
			headerRows.push(
				$('<div/>', {
					class: 'header-row',
					attr: { 'data-col-count': `${headerRowNavs.length}` },
					html: headerRowNavs
				})
			);
		}

		let $header = $('<div/>', {
			class: 'dashboard-header',
			html: headerRows
		});

		return $header;
	}

	#changeDashboardTheme() {
		if (rmc.hasOwnProperty('theme')) {
			rmc.themeWrap = $('[data-dashboard-theme]');
			rmc.themeSwitch = $('[data-action="theme-switch"]');

			if (rmc.themeWrap.attr('data-dashboard-theme') !== rmc.theme.state) {
				rmc.themeWrap.attr('data-dashboard-theme', rmc.theme.state);
				rmc.themeSwitch.attr('data-bs-title', rmc.theme[rmc.theme.state].tooltip);
			}
		}
	}

	#initSitenav(target) {
		let $sitenavWrap = target.$container.find('.header-nav-wrap');
		let $sitenavList = $sitenavWrap.find('.header-nav');
		let $sitenavItems = $sitenavWrap.find('.header-nav__item:not(.dropdown)');
		let $sitenavMoreWrap = $('\
			<div class="header-nav__item dropdown">\
				<a href="#" class="header-nav__link btn btn-icon btn-secondary btn--small" data-bs-toggle="dropdown">\
					<i class="fa fa-bars"></i>\
				</a>\
			</div>\
		');
		let $sitenavMoreList = $('<div/>', { class: 'dropdown-menu dropdown-menu-end' }).appendTo($sitenavMoreWrap);
		let $sitenavMoreItems, sitenavUpdating = false;

		function sitenavUpdateItems(index) {
			$sitenavMoreItems = $sitenavItems.slice(index);
			$sitenavItems = $sitenavItems.slice(0, index);
			$sitenavMoreItems.appendTo($sitenavMoreList);

			if ( $sitenavMoreItems.children('a').filter('.btn--active').length ) $sitenavMoreWrap.children('[data-bs-toggle="dropdown"]').addClass('btn--active');
		}

		function sitenavUpdate() {
			if (sitenavUpdating) return;
			sitenavUpdating = true;

			// reset everything
			if ($sitenavMoreItems) {
				$sitenavItems = $sitenavItems.add($sitenavMoreItems);
				$sitenavMoreItems.appendTo($sitenavList);
				$sitenavMoreWrap.children('[data-bs-toggle="dropdown"]').removeClass('btn--active');
				$sitenavMoreWrap.detach();
				$sitenavMoreItems = null;
			}

			$sitenavWrap.removeClass('ready has-more').width();
			// end of reset

			setTimeout(function() {
				let sitenavWidthWrap = $sitenavList.outerWidth();
				let sitenavWidthScroll = Array.from($sitenavItems).map((el, idx) => (el.scrollWidth + ((idx !== 0) ? 4 : 0))).reduce((a, b) => {
					return a + b;
				}, 0);

				if ( sitenavWidthScroll > sitenavWidthWrap ) {
					let sitenavItemWidth = 0;

					$sitenavMoreWrap.appendTo($sitenavList);
					$sitenavWrap.addClass('has-more');

					for (let i = 0; i <= $sitenavItems.length - 1; i++) {
						sitenavItemWidth += ($sitenavItems.eq(i)[0].scrollWidth + ((i !== 0) ? 4 : 0));

						if ((sitenavWidthWrap - 32) < sitenavItemWidth) {
							sitenavUpdateItems(i);
							break;
						}
					}
				}
			}, 50);

			$sitenavWrap.addClass('ready');
			sitenavUpdating = false;
		}

		sitenavUpdate();

		if (typeof resizeHandlers !== 'undefined') {
			resizeHandlers.push(sitenavUpdate);
		}
	}

	renderWatermark(target, onCreate = false) {
		if (target.options.headerSettings.dhrWatermarkShow == true && target.options.headerSettings.dhrWatermarkTitle !== '') {
			let $dashboardWatermarkParent = (target.$container.closest('#dashboard-isolation').length) ? $('#dashboard-isolation') : target.$container.closest('.va-widget.va-widget--isolation');
			let dashboardWatermarkParams = {
				'watermarkId': `watermarkHeader-${target.$container.attr('id')}`,
				'watermarkSourceGuid': `${target.$container.attr('id')}`,
				'watermarkTitle': `${target.options.headerSettings.dhrWatermarkTitle}`
			};

			if (onCreate) {
				if ($.fn.isDashboardRenderer($dashboardWatermarkParent)) {
					$dashboardWatermarkParent.DashboardRenderer().createWatermark(dashboardWatermarkParams);
				} else {
					document.DashboardRenderer.onLoadClass.createWatermark.push(dashboardWatermarkParams);
				}
			} else {
				$dashboardWatermarkParent.DashboardRenderer().updateWatermark(dashboardWatermarkParams);
			}
		}
	}

	renderOffcanvas(target, onCreate = false) {
		if (target.options.headerSettings.dhrOffcanvasShow == true) {
			let $dashboardOffcanvasParent = (target.$container.closest('#dashboard-isolation').length) ? $('#dashboard-isolation') : target.$container.closest('.va-widget.va-widget--isolation');
			let dashboardOffcanvasParams = {
				'offcanvasId': `offcanvasHeader-${target.$container.attr('id')}`,
				'offcanvasSourceGuid': `${target.$container.attr('id')}`,
				'offcanvasPosition': `${target.options.headerSettings.dhrOffcanvasPosition}`,
				'offcanvasTitle': `${target.options.headerSettings.dhrOffcanvasTitle}`,
				'offcanvasBody': target.options.offcanvasBody
			};

			if (onCreate) {
				if ($.fn.isDashboardRenderer($dashboardOffcanvasParent)) {
					$dashboardOffcanvasParent.DashboardRenderer().createOffcanvas(dashboardOffcanvasParams);
				} else {
					document.DashboardRenderer.onLoadClass.createOffcanvas.push(dashboardOffcanvasParams);
				}
			} else {
				$dashboardOffcanvasParent.DashboardRenderer().updateOffcanvas(dashboardOffcanvasParams);
			}
		}
	}

	renderModal(target, onCreate = false) {
		if (target.options.headerSettings.dhrIconGroupShow == true && target.options.headerSettings.dhrIconDashboardInfoShow == true) {
			let $dashboardInfo = [];
			let $dashboardInfoParent = (target.$container.closest('#dashboard-isolation').length) ? $('#dashboard-isolation') : target.$container.closest('.va-widget.va-widget--isolation');

			target.options.dashboardInfo.forEach(function(objRow) {
				let $objVal = [];

				$dashboardInfo.push(
					$('<dt/>', { html: `${objRow.name}:` })
				);

				if (Array.isArray(objRow.value)) {
					$objVal = objRow.value.map(function(value, index) {
						let $result = "";

						if (typeof value !== "string") {
							$result = $('<p/>', {
								html: value.map((val, idx) => ((idx !== 0) ? `<br>${val}` : val))
							});
						} else {
							$result = ((index !== 0) ? `<br>${value}` : value);
						}

						return $result;
					});
				} else {
					$objVal.push(objRow.value);
				}

				$dashboardInfo.push(
					$('<dd/>', { html: $objVal })
				);
			});

			let dashboardInfoParams = {
				'modalId': `modalDashboardInfo-${target.$container.attr('id')}`,
				'modalSourceGuid': `${target.$container.attr('id')}`,
				'modalTitle': `${target.options.headerSettings.dhrIconDashboardInfoTitle}`,
				'modalBody': $('<dl/>', {
					class: 'mb-0',
					html: $dashboardInfo
				})
			};

			if (onCreate) {
				if ($.fn.isDashboardRenderer($dashboardInfoParent)) {
					$dashboardInfoParent.DashboardRenderer().createModal(dashboardInfoParams);
				} else {
					document.DashboardRenderer.onLoadClass.createModals.push(dashboardInfoParams);
				}
			} else {
				$dashboardInfoParent.DashboardRenderer().updateModal(dashboardInfoParams);
			}
		}
	}

	render(target) {
		if (target.options.headerSettings.dhrDashboardIsolation == true) {
			$('body').attr({
				'id': 'dashboard-isolation',
				'data-dashboard-theme': target.options.headerSettings.dhrTheme.state
			});
		} else {
			target.$widget.attr({
				'data-dashboard-theme': target.options.headerSettings.dhrTheme.state
			}).addClass('va-widget--isolation');
		}

		if (target.options.headerSettings.dhrDashboardIsolationAlt.light == true || target.options.headerSettings.dhrDashboardIsolationAlt.dark == true) {
			let $targetEl = (target.options.headerSettings.dhrDashboardIsolation == true)
				? $('body')
				: target.$widget;

			if (target.options.headerSettings.dhrDashboardIsolationAlt.light == true) {
				$targetEl.addClass('dashboard-isolation--alt-light');
			}

			if (target.options.headerSettings.dhrDashboardIsolationAlt.dark == true) {
				$targetEl.addClass('dashboard-isolation--alt-dark');
			}
		}

		// Generate header content
		let $header = this.#getHeaderContent({
			headerSettings: target.options.headerSettings,
			breadcrumb: target.options.breadcrumb,
			navs: target.options.navs,
			sourceGuid: target.$container.attr('id')
		});
		target.$container.html($header);

		// Generate watermark content
		this.renderWatermark(target, true);

		// Generate offcanvas content
		this.renderOffcanvas(target, true);

		// Generate dashboard info content
		this.renderModal(target, true);

		// Init header nav script
		if (target.options.navs.length) {
			this.#initSitenav(target);
		}

		// Change theme on dashboard loading
		this.#changeDashboardTheme();
	}
}

class DashboardHeaderRenderer {
	constructor($target, props) {
		props.callbacks = (props.callbacks ?? {});

		this.$container = $target;
		this.$widget = this.$container.closest('.va-widget');
		this.options = {
			headerSettings: {
				dhrDashboardIsolation: (props.headerSettings.dhrDashboardIsolation ?? true),
				dhrDashboardIsolationAlt: {
					light: (props.headerSettings.dhrDashboardIsolationAltLight ?? false),
					dark: (props.headerSettings.dhrDashboardIsolationAltDark ?? false)
				},
				dhrTheme: {
					state: (
						(((props.headerSettings.dhrIconGroupShow ?? true) == true) && ((props.headerSettings.dhrIconThemeSwitchShow ?? true) == true))
							? (localStorage.getItem('rmc_theme_state') || (((props.headerSettings.dhrThemeIsDefaultDark ?? true) == true) ? 'dark' : 'light'))
							: (((props.headerSettings.dhrThemeIsDefaultDark ?? true) == true) ? 'dark' : 'light')
					),
					dark: {
						icon: (props.headerSettings.dhrIconThemeSwitchIconDark ?? 'fa fa-sun-o'),
						tooltip: (props.headerSettings.dhrIconThemeSwitchTooltipDark ?? 'Отображение на светлом фоне')
					},
					light: {
						icon: (props.headerSettings.dhrIconThemeSwitchIconLight ?? 'fa fa-moon-o'),
						tooltip: (props.headerSettings.dhrIconThemeSwitchTooltipLight ?? 'Отображение на темном фоне')
					}
				},
				dhrHeaderTitle: (props.headerSettings.dhrHeaderTitle ?? 'Виджет "Шапка"'),
				dhrOffcanvasShow: (props.headerSettings.dhrOffcanvasShow ?? false),
				dhrOffcanvasTitle: (props.headerSettings.dhrOffcanvasTitle ?? ''),
				dhrOffcanvasPosition: (props.headerSettings.dhrOffcanvasPosition ?? 'left'),
				dhrUpdateInfoShow: (props.headerSettings.dhrUpdateInfoShow ?? true),
				dhrUpdateInfoDateShow: (props.headerSettings.dhrUpdateInfoDateShow ?? true),
				dhrUpdateInfoDateTitle: (props.headerSettings.dhrUpdateInfoDateTitle ?? 'Данные актуальны на'),
				dhrUpdateInfoDateValue: (props.headerSettings.dhrUpdateInfoDateValue ?? '-'),
				dhrUpdateInfoPeriodShow: (props.headerSettings.dhrUpdateInfoPeriodShow ?? true),
				dhrUpdateInfoPeriodTitle: (props.headerSettings.dhrUpdateInfoPeriodTitle ?? 'Период обновления'),
				dhrUpdateInfoPeriodValue: (props.headerSettings.dhrUpdateInfoPeriodValue ?? '-'),
				dhrIconGroupShow: (props.headerSettings.dhrIconGroupShow ?? true),
				dhrIconDashboardInfoShow: (props.headerSettings.dhrIconDashboardInfoShow ?? true),
				dhrIconDashboardInfoTitle: (props.headerSettings.dhrIconDashboardInfoTitle ?? 'Паспорт информационной панели'),
				dhrIconDashboardInfoTooltip: (props.headerSettings.dhrIconDashboardInfoTooltip ?? 'Показать паспорт информационной панели'),
				dhrIconThemeSwitchShow: (props.headerSettings.dhrIconThemeSwitchShow ?? true),
				dhrWatermarkShow: (props.headerSettings.dhrWatermarkShow ?? false),
				dhrWatermarkTitle: (props.headerSettings.dhrWatermarkTitle ?? 'Тестовая версия')
			},
			offcanvasBody: (props.headerSettings.offcanvasBody ?? []),
			dashboardInfo: (props.dashboardInfo ?? []),
			breadcrumb: (props.breadcrumb ?? []),
			navs: (props.navs ?? [])
		};
		this.callbacks = {
			initComplete: (props.callbacks.initComplete ?? null)
		};

		this.render();

		return this;
	}

	render() {
		rmc.theme = {};
		rmc.theme.state = `${this.options.headerSettings.dhrTheme.state}`;
		rmc.theme.dark = {
			"icon": `${this.options.headerSettings.dhrTheme.dark.icon}`,
			"tooltip": `${this.options.headerSettings.dhrTheme.dark.tooltip}`
		};
		rmc.theme.light = {
			"icon": `${this.options.headerSettings.dhrTheme.light.icon}`,
			"tooltip": `${this.options.headerSettings.dhrTheme.light.tooltip}`
		};

		// work with "DashboardHeaderCreator" class
		let creator = new DashboardHeaderCreator();

		creator.render(this);
		creator = null;

		if (this.options.navs.length) {
			$(document)
				.off('click', `#${this.$container.attr('id')} .header-nav a:not([data-trigger="link"]):not([data-bs-toggle="dropdown"])`)
				.on('click', `#${this.$container.attr('id')} .header-nav a:not([data-trigger="link"]):not([data-bs-toggle="dropdown"])`, function(e) {
					e.preventDefault();
					let target = $(e.target).attr('href');

					if ($(target).length) {
						$(target).trigger('click');
					}
				});
		}

		if (this.options.breadcrumb.hasOwnProperty('list') && this.options.breadcrumb.list.length) {
			$(document)
				.off('click', `#${this.$container.attr('id')} .breadcrumb a:not([data-trigger="link"]):not([data-bs-toggle="dropdown"])`)
				.on('click', `#${this.$container.attr('id')} .breadcrumb a:not([data-trigger="link"]):not([data-bs-toggle="dropdown"])`, function(e) {
					e.preventDefault();
					let target = $(e.target).attr('href');

					if ($(target).length) {
						$(target).trigger('click');
					}
				});
		}

		if (this.options.headerSettings.dhrIconGroupShow == true && this.options.headerSettings.dhrIconThemeSwitchShow == true) {
			$(document).off('click', '[data-action="theme-switch"]').on('click', '[data-action="theme-switch"]', function(e) {
				e.preventDefault();
				rmc.theme.state = ((rmc.theme.state == 'dark') ? 'light' : 'dark');

				let state = (
					($('body').is('[data-dashboard-theme]'))
						? (($('body').attr('data-dashboard-theme') == 'dark') ? 'light' : 'dark')
						: rmc.theme.state
				);

				$('[data-dashboard-theme]').attr('data-dashboard-theme', state);
				localStorage.setItem('rmc_theme_state', state);

				let rClass = (state == 'dark') ? rmc.theme.light.icon : rmc.theme.dark.icon;
				let aClass = (state == 'dark') ? rmc.theme.dark.icon : rmc.theme.light.icon;
				let $themeSwitch = $(e.currentTarget);
				let $themeSwitchParent = ($themeSwitch.closest('#dashboard-isolation').length) ? $('#dashboard-isolation') : $themeSwitch.closest('.va-widget.va-widget--isolation');

				$themeSwitch.attr('data-bs-title', rmc.theme[state].tooltip);
				$themeSwitch.find('.fa').removeClass(rClass).addClass(aClass);
				$themeSwitchParent.DashboardRenderer().updateTooltip($themeSwitch);
			});
		}

		if (this.options.headerSettings.dhrIconGroupShow == true && this.options.headerSettings.dhrIconDashboardInfoShow == true) {
			$(document).off('click', '[data-action="dashboard-info"]').on('click', '[data-action="dashboard-info"]', function(e) {
				e.preventDefault();

				let $dashboardInfo = $(e.currentTarget);
				let $dashboardInfoParent = ($dashboardInfo.closest('#dashboard-isolation').length) ? $('#dashboard-isolation') : $dashboardInfo.closest('.va-widget.va-widget--isolation');

				$dashboardInfoParent.DashboardRenderer().showModal($(this).attr('data-target'));
			});
		}

		// jQuery access
		$.fn.DashboardHeaderRenderer = function($target) {
			let $this = (typeof $target !== "undefined") ? $target : this;
			return $this.data('DashboardHeaderRenderer');
		};

		this.$container.data('DashboardHeaderRenderer', this);
		this.$widget.addClass('va-widget--header');

		// Run callbacks
		if (this.callbacks.initComplete !== null && typeof this.callbacks.initComplete === "function") {
			this.callbacks.initComplete(this.$container, this.$widget);
		}
	}

	destroy() {
		if ($('#modalDashboardInfo').length) {
			let $dashboardInfoParent = (this.$container.closest('#dashboard-isolation').length) ? $('#dashboard-isolation') : this.$container.closest('.va-widget.va-widget--isolation');
			$dashboardInfoParent.DashboardRenderer().destroyModal($('#modalDashboardInfo'));
		}

		this.$widget.removeClass('va-widget--header');
		this.$widget = null;
		this.$container.removeData(['DashboardHeaderRenderer']);
		this.$container.html('');
		this.$container = null;
		this.options = null;

		return true;
	}

	update(props) {
		if (typeof props !== "undefined") {
			if (props.hasOwnProperty('headerSettings')) {
				// Change "headerSettings" options
				this.options.headerSettings.dhrDashboardIsolation = (props.headerSettings.dhrDashboardIsolation ?? this.options.headerSettings.dhrDashboardIsolation);
				this.options.headerSettings.dhrTheme.dark.icon = (props.headerSettings.dhrIconThemeSwitchIconDark ?? this.options.headerSettings.dhrTheme.dark.icon);
				this.options.headerSettings.dhrTheme.dark.tooltip = (props.headerSettings.dhrIconThemeSwitchTooltipDark ?? this.options.headerSettings.dhrTheme.dark.tooltip);
				this.options.headerSettings.dhrTheme.light.icon = (props.headerSettings.dhrIconThemeSwitchIconLight ?? this.options.headerSettings.dhrTheme.light.icon);
				this.options.headerSettings.dhrTheme.light.tooltip = (props.headerSettings.dhrIconThemeSwitchTooltipLight ?? this.options.headerSettings.dhrTheme.light.tooltip);
				this.options.headerSettings.dhrHeaderTitle = (props.headerSettings.dhrHeaderTitle ?? this.options.headerSettings.dhrHeaderTitle);
				this.options.headerSettings.dhrOffcanvasShow = (props.headerSettings.dhrOffcanvasShow ?? this.options.headerSettings.dhrOffcanvasShow);
				this.options.headerSettings.dhrOffcanvasTitle = (props.headerSettings.dhrOffcanvasTitle ?? this.options.headerSettings.dhrOffcanvasTitle);
				this.options.headerSettings.dhrOffcanvasPosition = (props.headerSettings.dhrOffcanvasPosition ?? this.options.headerSettings.dhrOffcanvasPosition);
				this.options.headerSettings.dhrUpdateInfoShow = (props.headerSettings.dhrUpdateInfoShow ?? this.options.headerSettings.dhrUpdateInfoShow);
				this.options.headerSettings.dhrUpdateInfoDateShow = (props.headerSettings.dhrUpdateInfoDateShow ?? this.options.headerSettings.dhrUpdateInfoDateShow);
				this.options.headerSettings.dhrUpdateInfoDateTitle = (props.headerSettings.dhrUpdateInfoDateTitle ?? this.options.headerSettings.dhrUpdateInfoDateTitle);
				this.options.headerSettings.dhrUpdateInfoDateValue = (props.headerSettings.dhrUpdateInfoDateValue ?? this.options.headerSettings.dhrUpdateInfoDateValue);
				this.options.headerSettings.dhrUpdateInfoPeriodShow = (props.headerSettings.dhrUpdateInfoPeriodShow ?? this.options.headerSettings.dhrUpdateInfoPeriodShow);
				this.options.headerSettings.dhrUpdateInfoPeriodTitle = (props.headerSettings.dhrUpdateInfoPeriodTitle ?? this.options.headerSettings.dhrUpdateInfoPeriodTitle);
				this.options.headerSettings.dhrUpdateInfoPeriodValue = (props.headerSettings.dhrUpdateInfoPeriodValue ?? this.options.headerSettings.dhrUpdateInfoPeriodValue);
				this.options.headerSettings.dhrIconGroupShow = (props.headerSettings.dhrIconGroupShow ?? this.options.headerSettings.dhrIconGroupShow);
				this.options.headerSettings.dhrIconDashboardInfoShow = (props.headerSettings.dhrIconDashboardInfoShow ?? this.options.headerSettings.dhrIconDashboardInfoShow);
				this.options.headerSettings.dhrIconDashboardInfoTitle = (props.headerSettings.dhrIconDashboardInfoTitle ?? this.options.headerSettings.dhrIconDashboardInfoTitle);
				this.options.headerSettings.dhrIconDashboardInfoTooltip = (props.headerSettings.dhrIconDashboardInfoTooltip ?? this.options.headerSettings.dhrIconDashboardInfoTooltip);
				this.options.headerSettings.dhrIconThemeSwitchShow = (props.headerSettings.dhrIconThemeSwitchShow ?? this.options.headerSettings.dhrIconThemeSwitchShow);
				this.options.headerSettings.dhrWatermarkShow = (props.headerSettings.dhrWatermarkShow ?? this.options.headerSettings.dhrWatermarkShow);
				this.options.headerSettings.dhrWatermarkTitle = (props.headerSettings.dhrWatermarkTitle ?? this.options.headerSettings.dhrWatermarkTitle);
			}

			// Change other options
			this.options.offcanvasBody = (props.offcanvasBody ?? this.options.offcanvasBody);
			this.options.dashboardInfo = (props.dashboardInfo ?? this.options.dashboardInfo);
			this.options.breadcrumb = (props.breadcrumb ?? this.options.breadcrumb);
			this.options.callbacks = (props.callbacks ?? this.options.callbacks);
			this.options.navs = (props.navs ?? this.options.navs);

			// Update "modalDashboardInfo"
			if (props.hasOwnProperty('dashboardInfo')) {
				// work with "DashboardHeaderCreator" class
				let creator = new DashboardHeaderCreator();

				creator.renderModal(this);
				creator = null;
			}

			// Destroy header
			this.$widget.removeClass('va-widget--header');
			this.$container.removeData(['DashboardHeaderRenderer']);
			this.$container.html('');

			// Create header by new options
			this.render();
		}
	}
}

(function($){
	$.fn.isDashboardHeaderRenderer = function($target) {
		return ((typeof $target !== "undefined") ? (typeof $target.data('DashboardHeaderRenderer') !== "undefined") : false);
	};

	$.fn.dashboardHeaderRender = function(action, props) {
		let headerId = "";
		let selector = (typeof this.selector !== "undefined") ? this.selector : this;

		if (typeof props !== "undefined" && props.hasOwnProperty('general') && props.general.hasOwnProperty('renderTo')) {
			headerId += props.general.renderTo;
		} else {
			headerId += this.attr('id');
		}

		if ($.fn.isDashboardHeaderRenderer($(`#${headerId}`))) {
			let el = $(selector).DashboardHeaderRenderer();

			if (action === "update") el.update(props);
			if (action === "destroy") el.destroy();
			if (action === "create") {
				el.destroy();
				new DashboardHeaderRenderer($(selector), props);
			}
		} else if (!action || action === "create") {
			new DashboardHeaderRenderer($(selector), props);
		}

		return;
	}
}(jQuery));
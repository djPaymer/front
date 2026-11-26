class DashboardTabBase {
	renderTabContent(tab = null) {
		let self = this;

		if (typeof tab.content === 'object') {
			if (Array.isArray(tab.content) && tab.content.length) {
				tab.content.forEach((el, idx) => {
					if (typeof el === 'object') {
						if (el.hasOwnProperty('contentId') && $(`#${el.contentId}`).length) {
							tab.content[idx] = $(`#${el.contentId}`).detach();
						}

						if (el.hasOwnProperty('widgetId') && $(`#${el.widgetId}`).length) {
							let renderTo = {
								widgetId: `${el.widgetId}`,
								targetId: `content-${tab.tabId}-widget-${el.widgetId}-${idx}`,
								css: {
									'width': `${((el.hasOwnProperty('widgetWidth')) ? el.widgetWidth : '100%')}`
								}
							};

							if (el.hasOwnProperty('widgetHeight')) {
								renderTo.css['height'] = el.widgetHeight;
							}

							tab.content[idx] = $('<div/>', { id: `${renderTo.targetId}`, css: renderTo.css });
							self.#renderWidgetInTab(renderTo);
						}
					}
				});
			} else {
				if (tab.content.hasOwnProperty('contentId') && $(`#${tab.content.contentId}`).length) {
					tab.content = $(`#${tab.content.contentId}`).detach();
				}

				if (tab.content.hasOwnProperty('widgetId') && $(`#${tab.content.widgetId}`).length) {
					let renderTo = {
						widgetId: `${tab.content.widgetId}`,
						targetId: `content-${tab.tabId}-widget-${tab.content.widgetId}`,
						css: {
							width: `${((tab.content.hasOwnProperty('widgetWidth')) ? '100%' : tab.content.widgetWidth)}`
						}
					};

					if (tab.content.hasOwnProperty('widgetHeight')) {
						renderTo.css.height = tab.content.widgetHeight;
					}

					tab.content = $('<div/>', { id: `${renderTo.targetId}`, css: renderTo.css });
					self.#renderWidgetInTab(renderTo);
				}
			}
		}

		return tab.content;
	}

	async #renderWidgetInTab(renderTo) {
		if (typeof visApi === "function") {
			while ($(`#${renderTo.widgetId}`).children().length === 0 || $(`#${renderTo.targetId}`).length === 0) {
				await new Promise(resolve => setTimeout(resolve, 20));
			}

			const wholeWidget = visApi().getWidgetByGuid(renderTo.widgetId);

			let w = wholeWidget.w;
			eval("w.general.renderTo =" + `"${renderTo.targetId}"` + ";\n" + wholeWidget.widgetCode);
		}
	}
}

class DashboardTabRenderer extends DashboardTabBase {
	constructor(props = {}) {
		super();

		let self = this;

		self.options = {
			general: {
				renderTo: ((props.hasOwnProperty('general')) ? (props.general.renderTo ?? '') : ''),
				renderType: ((props.hasOwnProperty('general')) ? (props.general.renderType ?? 'html') : 'html'),
				navSize: ((props.hasOwnProperty('general')) ? (props.general.navSize ?? 'base') : 'base'),
				navType: ((props.hasOwnProperty('general')) ? (props.general.navType ?? 'tabs') : 'tabs'),
				navPosition: ((props.hasOwnProperty('general')) ? (props.general.navPosition ?? 'top') : 'top'),
				containerHeight: ((props.hasOwnProperty('general')) ? (props.general.containerHeight ?? 'auto') : 'auto')
			},
			activeTab: {
				type: ((props.hasOwnProperty('activeTab') && props.activeTab.hasOwnProperty('type')) ? (props.activeTab.type ?? 'index') : 'index'),
				value: ((props.hasOwnProperty('activeTab') && props.activeTab.hasOwnProperty('value')) ? (props.activeTab.value ?? 0) : 0)
			}
		};

		self.tabs = (props.hasOwnProperty('tabs') && Array.isArray(props.tabs) && props.tabs.length) 
			? props.tabs 
			: null;

		$.fn.updateTabMore = function() {
			if (!($(this).hasClass('tab-container'))) return;
			self.#updateTabMore($(this));
		};

		if (self.#widgetContains(self) && typeof visApi === "function") {
			visApi().onAllWidgetsLoadedListener({ guid: 'dashboard-tabs-l8srnrmuttdgen8n' }, function() {
				return self.#renderTab(self);
			});
		} else {
			return self.#renderTab(self);
		}
	}

	#widgetContains(self) {
		let $contains = false;

		if (self.tabs !== null) {
			for (const tab of self.tabs) {
				if (typeof tab === 'object' && typeof tab.content === 'object') {
					if (Array.isArray(tab.content) && tab.content.length) {
						for (const el of tab.content) {
							if (typeof el === 'object' && el.hasOwnProperty('widgetId') && $(`#${el.widgetId}`).length) {
								$contains = true;
								break;
							}
						}
					} else if (tab.content.hasOwnProperty('widgetId') && $(`#${tab.content.widgetId}`).length) {
						$contains = true;
						break;
					}
				}
			}
		}

		return $contains;
	}

	#renderTab(self) {
		if (self.tabs !== null) {
			let widget = {
				activeTab: self.options.activeTab,
				class: {
					wrap: 'tab-container',
					navContent: 'nav-content',
					navs: 'nav'
				},
				css: {},
				id: `tab-container-${document.lib.getRandomHash(32)}`,
				navs: [],
				tabs: [],
				blocks: []
			};

			self.tabs.forEach((tab, idx) => {
				if (typeof tab === 'object') {
					let tabHash = document.lib.getRandomHash(32);
					let tabPane = {
						nav: tab.nav,
						navId: (tab.hasOwnProperty('navId') && tab.navId !== '') ? tab.navId : `nav-link-${tabHash}`,
						tabId: (tab.hasOwnProperty('tabId') && tab.tabId !== '') ? tab.tabId : `tab-pane-${tabHash}`,
						content: tab.content
					};

					if (tab.nav.hasOwnProperty('type')) {
						switch (tab.nav.type) {
							case 'icon':
								tabPane.title = ((tab.nav.hasOwnProperty('icon') && tab.nav.icon !== '')) 
									? `<i class="fa fa-fw fa-${tab.nav.icon}"></i>` 
									: tab.nav.title;
							break;
							case 'combine':
								tabPane.title = ((tab.nav.hasOwnProperty('icon') && tab.nav.icon !== '')) 
									? `<i class="fa fa-fw fa-${tab.nav.icon} me-2"></i>` 
									: '';
								tabPane.title += tab.nav.title;
							break;
							default:
								tabPane.title = tab.nav.title;
						}
					} else {
						tabPane.title = tab.nav.title;
					}

					tabPane.navAttr = {
						'data-bs-toggle': 'tab',
						'data-bs-target': `#${tabPane.tabId}`,
						'type': 'button',
						'role': 'tab'
					};

					if (tab.hasOwnProperty('disabled') && tab.disabled) {
						tabPane.navAttr['disabled'] = true;
					}

					switch (widget.activeTab.type) {
						case 'id': tabPane.active = ((tabPane.tabId === widget.activeTab.value) ? true : false); break;
						case 'title': tabPane.active = ((tabPane.nav.title === widget.activeTab.value) ? true : false); break;
						default: tabPane.active = ((idx === 0) ? true : false);
					}

					widget.navs.push(
						(
							(self.options.general.navPosition === 'sidebar') 
								? $('<div/>', {
									class: 'nav-item',
									html: [
										$('<button/>', {
											attr: tabPane.navAttr,
											class: `nav-link${((tabPane.active) ? ' active' : '')}`,
											id: `${tabPane.navId}`,
											html: [
												$('<div/>', {
													class: 'text text-truncate',
													html: `${tabPane.title}`
												})
											]
										})
									]
								})
								: $('<li/>', {
									class: 'nav-item',
									html: [
										$('<button/>', {
											attr: tabPane.navAttr,
											class: `nav-link${((tabPane.active) ? ' active' : '')}`,
											id: `${tabPane.navId}`,
											html: `${tabPane.title}`
										})
									]
								})
						)
					);

					widget.tabs.push(
						$('<div/>', {
							attr: {
								'role': 'tabpanel',
								'tabindex': '0'
							},
							class: `tab-pane fade${((tabPane.active) ? ' show active' : '')}`,
							data: {
								'tab': tabPane
							},
							id: `${tabPane.tabId}`,
							html: ((tabPane.active) ? self.#showTabContent(self, tabPane) : [])
						})
					);
				}
			});

			if (self.options.general.containerHeight !== 'auto') {
				widget.class.wrap += ' tab-container--height-limit';
				widget.css['height'] = self.options.general.containerHeight;
			}

			switch (self.options.general.navSize) {
				case 'large':
					widget.class.wrap += ' tab-container--nav-size-lg';
				break;
				case 'small':
					widget.class.wrap += ' tab-container--nav-size-sm';
				break;
			}

			switch (self.options.general.navType) {
				case 'pills':
					widget.class.navContent += ' nav-content--pills';
					widget.class.navs += ' nav-pills';
				break;
				case 'hide':
					widget.class.navContent += ' d-none';
				break;
				default:
					widget.class.navContent += ' nav-content--tabs';
					widget.class.navs += ' nav-tabs';
			}

			if (self.options.general.navPosition === 'sidebar') {
				widget.class.wrap += ' tab-container--column';
			}

			widget.blocks.push(
				$('<div/>', {
					class: `${widget.class.navContent}`,
					html: [
						$(`${((self.options.general.navPosition === 'sidebar') ? '<div/>' : '<ul/>')}`, {
							attr: { 'role': 'tablist' },
							class: `${widget.class.navs}`,
							html: widget.navs
						})
					]
				})
			);

			widget.blocks.push(
				$('<div/>', {
					class: 'tab-content',
					html: widget.tabs
				})
			);

			widget.blocks.push(
				$('<script/>', { type: 'text/javascript', text: `
					$(document)
						.off('click', '#${widget.id} [data-bs-toggle="tab-nav"][data-bs-target]')
						.on('click', '#${widget.id} [data-bs-toggle="tab-nav"][data-bs-target]', function(e) {
							document.lib.showTab(e);
						});
					$('#${widget.id}').updateTabMore();
				` }).get(0).outerHTML
			);

			widget.blocks.push(
				$('<script/>', { type: 'text/javascript', text: `
					$(document)
						.off('shown.bs.tab', '#${widget.id} [data-bs-toggle="tab"]')
						.on('shown.bs.tab', '#${widget.id} [data-bs-toggle="tab"]', function(e) {
							let $navItem = $(e.currentTarget);
							let $target = $($navItem.attr('data-bs-target'));

							if ($('#${widget.id}').hasClass('has-more')) {
								if ( $.contains($('#${widget.id} .nav .nav-item.dropdown').get(0), $navItem.get(0)) ) {
									$('#${widget.id} .nav .nav-item.dropdown').addClass('active');
								} else {
									$('#${widget.id} .nav .nav-item.dropdown').removeClass('active');
								}
							}

							if (typeof $target !== 'undefined' && $target.children().length === 0) {
								let tabData = $target.data('tab');
								
								$('#' + tabData.tabId).html(
									document.lib.renderTabContent(tabData)
								);
							}
						});
				` }).get(0).outerHTML
			);

			self.$tab = $('<div/>', {
				class: `${widget.class.wrap}`,
				css: widget.css,
				id: `${widget.id}`,
				html: widget.blocks
			});
		}

		if (self.$tab !== null) {
			if (self.options.general.renderTo !== '' && $(`#${self.options.general.renderTo}`).length) {
				switch (self.options.general.renderType) {
					case 'prepend': $(`#${self.options.general.renderTo}`).prepend(self.$tab); break;
					case 'append': $(`#${self.options.general.renderTo}`).append(self.$tab); break;
					default: $(`#${self.options.general.renderTo}`).html(self.$tab);
				}
			}

			return {
				return: (self.options.general.renderTo !== '' && $(`#${self.options.general.renderTo}`).length) ? false : self.$tab.get(0).outerHTML
			};
		}

		return { return: false };
	}

	#updateTabMore($target = null) {
		let $nav = {
			wrap: $target,
			isColumn: (($target.hasClass('tab-container--column')) ? true : false),
			list: $target.find('.nav'),
			items: $target.find('.nav-item:not(.dropdown)'),
			itemsGap: 4,
			moreItems: null,
			updating: false
		};

		$nav.moreWrap = $('<div/>', {
			class: `nav-item dropdown${(($nav.isColumn) ? ' dropend' : '')}`,
			html: [
				$('<button/>', {
					attr: {
						'type': 'button',
						'data-bs-toggle': 'dropdown'
					},
					class: 'nav-link',
					html: [
						$('<i/>', { class: 'fa fa-fw fa-bars' })
					]
				})
			]
		});
		$nav.moreWrapSize = (($nav.isColumn) ? $nav.items.eq(0)[0].scrollHeight : 53);
		$nav.moreList = $('<div/>', { class: 'dropdown-menu dropdown-menu-end' }).appendTo($nav.moreWrap);

		function navUpdateItems(index) {
			$nav.moreItems = $nav.items.slice(index);
			$nav.items = $nav.items.slice(0, index);
			$nav.moreItems.appendTo($nav.moreList);

			if ($nav.moreItems.children('.nav-link').filter('.active').length) $nav.moreWrap.addClass('active');
		}

		function navUpdate() {
			if ($nav.updating) return;
			$nav.updating = true;

			// reset everything
			if ($nav.moreItems) {
				$nav.items = $nav.items.add($nav.moreItems);
				$nav.moreItems.appendTo($nav.list);
				$nav.moreWrap.removeClass('active');
				$nav.moreWrap.detach();
				$nav.moreItems = null;
			}

			$nav.wrap.removeClass('ready has-more');

			if ($nav.isColumn) {
				$nav.wrap.height();
			} else {
				$nav.wrap.width();
			}
			// end of reset

			setTimeout(function() {
				$nav.sizeWrap = (($nav.isColumn) ? $nav.list.outerHeight() : $nav.list.outerWidth());
				$nav.sizeScroll = Array.from($nav.items).map((el, idx) => ((($nav.isColumn) ? el.scrollHeight : el.scrollWidth) + ((idx !== 0) ? 4 : 0))).reduce((a, b) => {
					return a + b;
				}, 0);

				if ($nav.sizeScroll > $nav.sizeWrap) {
					$nav.itemSize = 0;

					$nav.moreWrap.appendTo($nav.list);
					$nav.wrap.addClass('has-more');

					for (let i = 0; i <= $nav.items.length - 1; i++) {
						$nav.itemSize += ((($nav.isColumn) ? $nav.items.eq(i)[0].scrollHeight : $nav.items.eq(i)[0].scrollWidth) + ((i !== 0) ? $nav.itemsGap : 0));

						if (($nav.sizeWrap - $nav.moreWrapSize) < $nav.itemSize) {
							navUpdateItems(i);
							break;
						}
					}
				}

				$nav.wrap.addClass('ready');
				$nav.updating = false;
			}, 50);
		}

		navUpdate();

		if (typeof resizeHandlers !== 'undefined') {
			resizeHandlers.push(navUpdate);
		}
	}

	#showTabContent(self, tab) {
		return self.renderTabContent(tab);
	}
}

rmc.dashboardTab = function(options) {
	return (new DashboardTabRenderer(options));
}

rmc.dashboardTabContent = function(tabData) {
	return (new DashboardTabBase()).renderTabContent(tabData);
}
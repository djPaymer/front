class DashboardKpiRenderer {
	constructor(props = {}) {
		this.options = {
			general: {
				renderTo: ((props.hasOwnProperty('general')) ? (props.general.renderTo ?? '') : ''),
				type: ((props.hasOwnProperty('general')) ? (props.general.type ?? 'widget') : 'widget'),
				trend: ((props.hasOwnProperty('general')) ? (props.general.trend ?? null) : null)
			},
			trend: {
				emptyColored: ((props.hasOwnProperty('trend')) ? (props.trend.emptyColored ?? true) : true),
				useBackground: ((props.hasOwnProperty('trend')) ? (props.trend.useBackground ?? true) : true),
				formatOptions: ((props.hasOwnProperty('trend')) ? (props.trend.formatOptions ?? {}) : {}),
				unit: ((props.hasOwnProperty('trend')) ? (props.trend.unit ?? '') : ''),
				invert: {
					color: ((props.hasOwnProperty('trend') && props.trend.hasOwnProperty('invert')) ? (props.trend.invert.color ?? false) : false),
					icon: ((props.hasOwnProperty('trend') && props.trend.hasOwnProperty('invert')) ? (props.trend.invert.icon ?? false) : false)
				},
				tooltip: {
					use: ((props.hasOwnProperty('trend') && props.trend.hasOwnProperty('tooltip')) ? (props.trend.tooltip.use ?? false) : false),
					text: ((props.hasOwnProperty('trend') && props.trend.hasOwnProperty('tooltip')) ? (props.trend.tooltip.text ?? '') : '')
				},
				onclick: {
					funcName: ((props.hasOwnProperty('trend') && props.trend.hasOwnProperty('onclick')) ? (props.trend.onclick.funcName ?? '') : ''),
					funcArgs: ((props.hasOwnProperty('trend') && props.trend.hasOwnProperty('onclick')) ? (props.trend.onclick.funcArgs ?? []) : [])
				}
			}
		};
		this.hash = `${(this.options.general.renderTo !== '') ? this.options.general.renderTo : document.lib.getRandomHash(32)}`;
		this.$kpi = null;

		switch (props.general.type) {
			case 'widget':
				this.options.general.number = ((props.hasOwnProperty('general')) ? (props.general.number ?? null) : null);
				this.options.colors = {
					label: ((props.hasOwnProperty('colors')) ? (props.colors.label ?? null) : null),
					number: ((props.hasOwnProperty('colors')) ? (props.colors.number ?? null) : null),
					directionTrend: ((props.hasOwnProperty('colors')) ? (props.colors.directionTrend ?? null) : null),
					trend: ((props.hasOwnProperty('colors')) ? (props.colors.trend ?? null) : null)
				};
				this.options.number = {
					valSize: ((props.hasOwnProperty('number')) ? (props.number.valSize ?? 'base') : 'base'),
					posLabel: ((props.hasOwnProperty('number')) ? (props.number.posLabel ?? 'top') : 'top'),
					textLabel: ((props.hasOwnProperty('number')) ? (props.number.textLabel ?? '') : '')
				};
				this.options.trend.isVertical = ((props.hasOwnProperty('trend')) ? (props.trend.isVertical ?? false) : false);
				this.options.addit = {
					type: ((props.hasOwnProperty('addit')) ? (props.addit.type ?? 'none') : 'none'),
					icon: ((props.hasOwnProperty('addit')) ? (props.addit.icon ?? 'fa fa-line-chart') : 'fa fa-line-chart'),
					status: {
						state: ((props.hasOwnProperty('addit') && props.addit.hasOwnProperty('status')) ? (props.addit.status.state ?? 'none') : 'none')
					},
					badge: {
						state: ((props.hasOwnProperty('addit') && props.addit.hasOwnProperty('badge')) ? (props.addit.badge.state ?? 'none') : 'none'),
						text: ((props.hasOwnProperty('addit') && props.addit.hasOwnProperty('badge')) ? (props.addit.badge.text ?? '') : '')
					},
					tooltip: {
						use: ((props.hasOwnProperty('addit') && props.addit.hasOwnProperty('tooltip')) ? (props.addit.tooltip.use ?? false) : false),
						text: ((props.hasOwnProperty('addit') && props.addit.hasOwnProperty('tooltip')) ? (props.addit.tooltip.text ?? '') : '')
					},
					onclick: {
						funcName: ((props.hasOwnProperty('addit') && props.addit.hasOwnProperty('onclick')) ? (props.addit.onclick.funcName ?? '') : ''),
						funcArgs: ((props.hasOwnProperty('addit') && props.addit.hasOwnProperty('onclick')) ? (props.addit.onclick.funcArgs ?? []) : [])
					}
				};

				this.$kpi = this.#renderKpiWidget(this);
			break;
			default:
				this.options.colors = {
					directionTrend: ((props.hasOwnProperty('colors')) ? (props.colors.directionTrend ?? null) : null),
					trend: ((props.hasOwnProperty('colors')) ? (props.colors.trend ?? null) : null)
				};

				this.$kpi = this.#renderKpiTrend(this);
		}

		if (this.$kpi !== null) {
			if (this.options.general.renderTo !== '' && $(`#${this.options.general.renderTo}`).length) {
				$(`#${this.options.general.renderTo}`).html(this.$kpi);
			}

			return {
				return: (this.options.general.renderTo !== '' && $(`#${this.options.general.renderTo}`).length) ? false : this.$kpi.get(0).outerHTML
			};
		}

		return { return: false };
	}

	#renderKpiWidget(self) {
		if (self.options.general.number !== null) {
			let widget = {
				class: 'widget-kpi',
				trend: self.#renderKpiTrend(self),
				numberSize: '',
				blocks: []
			};

			switch (self.options.number.valSize) {
				case 'large': widget.numberSize = ' size-lg'; break;
				case 'small': widget.numberSize = ' size-sm'; break;
				case 'extra-small': widget.numberSize = ' size-xs'; break;
			}

			// Add "number" block
			widget.blocks.push(
				$('<div/>', {
					class: `widget-kpi-number${((self.options.trend.isVertical) ? ' direction-column' : '')}`,
					html: [
						$('<span/>', { class: `widget-kpi-number__val${widget.numberSize}`, text: `${self.options.general.number}` }),
						$('<div/>', { class: 'widget-kpi-number__trend', html: self.#renderKpiTrend(self) })
					]
				})
			);

			if (self.options.colors.number !== null) {
				widget.blocks[0].css({
					'color': `${self.options.colors.number}`
				});
			}

			if (self.options.number.posLabel !== 'none') {
				// Add "label" block
				let $kpiLabelContent = [
					$('<div/>', { class: 'widget-kpi-label__val', html: `${self.options.number.textLabel}` })
				];

				if (self.options.colors.label !== null) {
					$kpiLabelContent[0].css({
						'color': `${self.options.colors.label}`
					});
				}

				if (self.options.addit.type !== 'none') {
					// Add "addit" block
					let addit = {
						attr: {
							id: `addit-${self.hash}`
						},
						class: `widget-kpi-addit widget-kpi-addit--${self.options.addit.type}`,
						content: []
					};

					switch (self.options.addit.type) {
						case 'icon':
							addit.content.push(
								$('<i/>', { class: `${self.options.addit.icon}` })
							);
						break;
						case 'status':
							addit.class += ` state-${self.options.addit.status.state}`;

							if (self.options.trend.emptyColored && self.options.addit.status.state === 'none') {
								addit.class += ' colored-empty';
							}
						break;
						case 'badge':
							if (self.options.addit.badge.text !== '') {
								addit.class += ` state-${self.options.addit.badge.state}`;

								if (self.options.trend.emptyColored && self.options.addit.badge.state === 'none') {
									addit.class += ' colored-empty';
								}

								addit.content.push(
									$('<span/>', { text: `${self.options.addit.badge.text}` })
								);
							} else {
								addit.class += ' widget-kpi-addit--badge-empty';
							}
						break;
					}

					if (self.options.addit.tooltip.use) {
						addit.attr['data-bs-toggle'] = 'tooltip';
						addit.attr['data-bs-html'] = true;
						addit.attr['data-bs-sanitize'] = false;
						addit.attr['data-bs-title'] = `${self.options.addit.tooltip.text}`;

						addit.content.push(
							$('<script/>', { type: 'text/javascript', text: `
								setTimeout(function() {
									let $elTooltip = $('#${addit.attr.id}');
									let tooltipParams = {
										html: ((typeof $elTooltip.attr('data-bs-html') !== "undefined") ? (($elTooltip.attr('data-bs-html').toString() === "true") ? true : false) : false),
										placement: ($elTooltip.attr('data-bs-placement') ?? 'top'),
										sanitize: ((typeof $elTooltip.attr('data-bs-sanitize') !== "undefined") ? (($elTooltip.attr('data-bs-sanitize').toString() === "true") ? true : false) : true),
										title: ($elTooltip.attr('data-bs-title') ?? '')
									};
									$elTooltip.tooltip('dispose').tooltip(tooltipParams);
								}, 250);
							` }).get(0).outerHTML
						);
					}

					if (self.options.addit.onclick.funcName !== '' && typeof window[`${self.options.addit.onclick.funcName}`] === "function") {
						let funcApply = (self.options.addit.onclick.funcArgs.length) 
							? `${self.options.addit.onclick.funcName}.apply(e, ${JSON.stringify(self.options.addit.onclick.funcArgs)});`
							: `${self.options.addit.onclick.funcName}.apply(e, []);`;

						addit.class += ' widget-kpi-addit--action';
						addit.content.push(
							$('<script/>', { type: 'text/javascript', text: `
								$(document).off('click', '#${addit.attr['id']}').on('click', '#${addit.attr['id']}', function(e) {
									${funcApply}
								});
							` }).get(0).outerHTML
						);
					}

					$kpiLabelContent.push(
						$('<div/>', {
							attr: addit.attr,
							class: `${addit.class}`,
							html: addit.content
						})
					);
				}

				let $kpiLabel = $('<div/>', {
					class: 'widget-kpi-label',
					html: $kpiLabelContent
				});

				if (self.options.number.posLabel === 'bottom') {
					widget.class += ' direction-reverse';
				}

				widget.blocks.unshift($kpiLabel);
			}

			let $result = $('<div/>', {
				class: `${widget.class}`,
				html: widget.blocks
			});

			return $result;
		}
	}

	#renderKpiTrend(self) {
		if (self.options.general.trend !== null) {
			let trend = {
				attr: {
					id: `trend-${self.hash}`
				},
				valueHtml: [],
				value: self.options.general.trend,
				options: self.options.trend.formatOptions,
				unit: self.options.trend.unit,
				tooltip: '',
				onclick: ''
			};

			trend.state = (trend.value !== 0) 
				? (self.options.trend.invert.color) 
					? (trend.value > 0) ? 'trend-down' : 'trend-up'
					: (trend.value > 0) ? 'trend-up' : 'trend-down'
				: 'trend-none';
			trend.icon = (trend.state !== 'trend-none') 
				? (self.options.trend.invert.icon) 
					? (trend.state == 'trend-up') ? 'fa-sort-down' : 'fa-sort-up'
					: (trend.state == 'trend-up') ? 'fa-sort-up' : 'fa-sort-down'
				: 'fa-sort';

			trend.class = `trend ${trend.state}`;

			if (self.options.trend.emptyColored && trend.value === 0) {
				trend.class += ' colored-empty';
			}

			if (self.options.trend.useBackground) {
				trend.class += ' colored-bg';
			}

			if (self.options.trend.tooltip.use) {
				trend.attr['data-bs-toggle'] = 'tooltip';
				trend.attr['data-bs-html'] = true;
				trend.attr['data-bs-sanitize'] = false;
				trend.attr['data-bs-title'] = `${self.options.trend.tooltip.text}`;

				trend.tooltip = $('<script/>', { type: 'text/javascript', text: `
					setTimeout(function() {
						let $elTooltip = $('#${trend.attr.id}');
						let tooltipParams = {
							html: ((typeof $elTooltip.attr('data-bs-html') !== "undefined") ? (($elTooltip.attr('data-bs-html').toString() === "true") ? true : false) : false),
							placement: ($elTooltip.attr('data-bs-placement') ?? 'top'),
							sanitize: ((typeof $elTooltip.attr('data-bs-sanitize') !== "undefined") ? (($elTooltip.attr('data-bs-sanitize').toString() === "true") ? true : false) : true),
							title: ($elTooltip.attr('data-bs-title') ?? '')
						};
						$elTooltip.tooltip('dispose').tooltip(tooltipParams);
					}, 250);
				` }).get(0).outerHTML;
			}

			if (self.options.trend.onclick.funcName !== '' && typeof window[`${self.options.trend.onclick.funcName}`] === "function") {
				let funcApply = (self.options.trend.onclick.funcArgs.length) 
					? `${self.options.trend.onclick.funcName}.apply(e, ${JSON.stringify(self.options.trend.onclick.funcArgs)});`
					: `${self.options.trend.onclick.funcName}.apply(e, []);`;

				trend.class += ' trend--action';
				trend.onclick = $('<script/>', { type: 'text/javascript', text: `
					$(document).off('click', '#${trend.attr['id']}').on('click', '#${trend.attr['id']}', function(e) {
						${funcApply}
					});
				` }).get(0).outerHTML;
			}

			trend.valueHtml.push(
				$('<i/>', { class: `fa ${trend.icon}` })
			);

			trend.valueHtml.push(
				$('<span>', { html: [
					`${document.lib.useFormat(Math.abs(trend.value), trend.options)}${((trend.unit !== '') ? ' ' + trend.unit : '')}`
				] })
			);

			if (self.options.colors.directionTrend !== null) {
				trend.valueHtml[0].css({
					'color': `${self.options.colors.directionTrend}`
				});
			}

			if (self.options.colors.trend !== null) {
				trend.valueHtml[1].css({
					'color': `${self.options.colors.trend}`
				});
			}

			let $result = $('<div/>', {
				attr: trend.attr,
				class: `${trend.class}`,
				html: [
					`${trend.valueHtml[0].get(0).outerHTML}`,
					`${trend.valueHtml[1].get(0).outerHTML}`,
					`${trend.tooltip}`,
					`${trend.onclick}`
				]
			});

			return $result;
		}
	}
}

rmc.dashboardKpi = function(options) {
	return (new DashboardKpiRenderer(options));
}
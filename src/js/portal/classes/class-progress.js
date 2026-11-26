class DashboardProgressRenderer {
	constructor(props = {}) {
		this.colors = {};
		this.data = {
			value: ((props.hasOwnProperty('general')) ? (props.general.value ?? 0) : 0),
			valueMax: ((props.hasOwnProperty('general')) ? (props.general.valueMax ?? 100) : 100)
		};
		this.data.progress = (this.data.value <= this.data.valueMax)
			? ((this.data.value * 100) / this.data.valueMax)
			: 100;

		this.options = {
			general: {
				renderTo: ((props.hasOwnProperty('general')) ? (props.general.renderTo ?? '') : ''),
				renderType: ((props.hasOwnProperty('general')) ? (props.general.renderType ?? 'append') : 'append'),
				textLabel: ((props.hasOwnProperty('general')) ? (props.general.textLabel ?? '') : ''),
				striped: ((props.hasOwnProperty('general')) ? (props.general.striped ?? false) : false),
				fractionDigits: ((props.hasOwnProperty('general')) ? (props.general.fractionDigits ?? 2) : 2)
			},
			colors: {
				progress: (
					(props.hasOwnProperty('colors') && props.colors.hasOwnProperty('progress') && typeof props.colors.progress === 'function')
						? function(data) { return props.colors.progress.apply(this, [data]); }
						: {
							type: ((props.hasOwnProperty('colors') && props.colors.hasOwnProperty('progress')) ? (props.colors.progress.type ?? 'palette') : 'palette'),
							changed: ((props.hasOwnProperty('colors') && props.colors.hasOwnProperty('progress')) ? (props.colors.progress.changed ?? false) : false)
						}
				)
			},
			bar: {
				text: (
					(props.hasOwnProperty('bar') && props.bar.hasOwnProperty('text') && typeof props.bar.text === 'function')
						? function(data) { return props.bar.text.apply(this, [data]); }
						: {
							hide: ((props.hasOwnProperty('bar') && props.bar.hasOwnProperty('text')) ? (props.bar.text.hide ?? false) : false)
						}
				)
			}
		};

		if (props.hasOwnProperty('colors') && props.colors.hasOwnProperty('progress') && typeof props.colors.progress === 'function') {
			this.colors.bg = this.options.colors.progress(this.data);
		} else {
			if (this.options.colors.progress.changed) {
				this.colors.bg = ((props.hasOwnProperty('colors') && props.colors.hasOwnProperty('progress')) ? (props.colors.progress.bg ?? '') : '');
			} else {
				switch (this.options.colors.progress.type) {
					case 'palette':
						this.options.colors.progress.bg = ((props.hasOwnProperty('colors') && props.colors.hasOwnProperty('progress')) ? (props.colors.progress.bg ?? '') : '');
					break;
					case 'gradient':
						this.options.colors.progress.bg = {
							min: '#ce3434',
							avg: '#e59708',
							max: '#14ae5c'
						};
					break;
				}
			}
		}

		this.$progress = this.#renderProgress(this);

		if (this.$progress !== null) {
			if (this.options.general.renderTo !== '' && $(`#${this.options.general.renderTo}`).length) {
				switch (this.options.general.renderType) {
					case 'prepend': $(`#${this.options.general.renderTo}`).prepend(this.$progress); break;
					case 'html': $(`#${this.options.general.renderTo}`).html(this.$progress); break;
					default: $(`#${this.options.general.renderTo}`).append(this.$progress);
				}
			}

			return {
				return: (this.options.general.renderTo !== '' && $(`#${this.options.general.renderTo}`).length) ? false : this.$progress.get(0).outerHTML
			};
		}

		return { return: false };
	}

	#renderProgress(self) {
		if (self.data.value !== null && self.data.progress !== null) {
			let widget = {
				class: 'progress-container',
				blocks: [],
				progress: {
					class: 'progress',
					attr: {
						'role': 'progressbar',
						'aria-valuenow': `${parseInt(self.data.progress)}`,
						'aria-valuemin': '0',
						'aria-valuemax': '100'
					},
					vars: {}
				},
				bar: {
					class: 'progress-bar overflow-visible',
					text: `${document.lib.useFormat((self.data.progress * 0.01), { style: 'percent', maximumFractionDigits: self.options.general.fractionDigits })}`,
					style: {
						'width': `${parseInt(self.data.progress)}%`
					}
				}
			};

			if (self.options.general.striped) {
				widget.progress.class += ' progress-striped';
			}

			if (typeof self.options.colors.progress !== 'function') {
				switch (self.options.colors.progress.type) {
					case 'palette':
						if (self.options.colors.progress.changed === true) {
							// changed progress
							if (self.colors.bg !== '') {
								widget.progress.vars['--bs-bg-color-rgb'] = document.lib.colorHexToRgb(self.colors.bg);
								widget.bar.style['background-color'] = self.colors.bg;
								widget.bar.style['color'] = document.lib.getTextColor(self.colors.bg);
							}
						} else {
							// default progress
							if (self.options.colors.progress.bg !== '') {
								widget.progress.class += ` progress-${self.options.colors.progress.bg}`;
							}
						}
					break;
					case 'gradient':
						let stoplights = (self.options.colors.progress.changed === true) 
							? Object.values(self.colors.bg)
							: Object.values(self.options.colors.progress.bg);
						let bgColor = document.lib.colorMix((self.data.progress * 0.01), ...stoplights);

						widget.progress.class += ' progress-gradient';
						widget.progress.vars['--bs-bg-color-rgb'] = document.lib.colorHexToRgb(bgColor);
						widget.bar.style['background-color'] = bgColor;
						widget.bar.style['color'] = document.lib.getTextColor(bgColor);
					break;
				}
			} else {
				let bgColor = (self.colors.bg ?? '');

				if (bgColor !== '') {
					widget.progress.vars['--bs-bg-color-rgb'] = document.lib.colorHexToRgb(bgColor);
					widget.bar.style['background-color'] = bgColor;
					widget.bar.style['color'] = document.lib.getTextColor(bgColor);
				}
			}

			if (self.options.hasOwnProperty('bar') && self.options.bar.hasOwnProperty('text') && typeof self.options.bar.text === 'function') {
				widget.bar.text = self.options.bar.text(self.data);
			} else {
				if (self.options.bar.text.hasOwnProperty('hide') && self.options.bar.text.hide) {
					widget.bar.text = '';
				}
			}

			if (self.options.general.textLabel !== '') {
				// Add "label" block
				widget.blocks.unshift(
					$('<div/>', { class: 'widget-progress-label__val', html: `${self.options.general.textLabel}` })
				);
			}

			let $elProgress = $('<div/>', {
				attr: widget.progress.attr,
				class: `${widget.progress.class}`,
				html: [
					$('<div/>', {
						class: `${widget.bar.class}`,
						html: `${widget.bar.text}`,
						css: widget.bar.style
					})
				]
			});

			if (widget.progress.vars.hasOwnProperty('--bs-bg-color-rgb')) {
				$elProgress[0].style.setProperty('--bs-bg-color-rgb', widget.progress.vars['--bs-bg-color-rgb']);
			}

			widget.blocks.push($elProgress);

			let $result = $('<div/>', {
				class: `${widget.class}`,
				html: widget.blocks
			});

			return $result;
		}
	}
}

rmc.dashboardProgress = function(options) {
	return (new DashboardProgressRenderer(options));
}
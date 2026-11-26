class DashboardAlertRenderer {
	constructor(props = {}) {
		this.alertTypes = {
			'primary': 'info',
			'secondary': 'info',
			'success': 'check',
			'danger': 'exclamation',
			'warning': 'exclamation',
			'info': 'info',
			'light': 'info',
			'dark': 'info'
		};

		this.options = {
			general: {
				renderTo: ((props.hasOwnProperty('general')) ? (props.general.renderTo ?? '') : ''),
				renderType: ((props.hasOwnProperty('general')) ? (props.general.renderType ?? 'append') : 'append'),
				alertType: ((props.hasOwnProperty('general')) ? (props.general.alertType ?? '') : ''),
				content: ((props.hasOwnProperty('general')) ? (props.general.content ?? null) : null)
			},
			icon: {
				show: ((props.hasOwnProperty('icon')) ? (props.icon.show ?? false) : false),
				class: ((props.hasOwnProperty('icon')) ? (props.icon.class ?? null) : null)
			},
			close: {
				show: ((props.hasOwnProperty('close')) ? (props.close.show ?? false) : false)
			}
		};

		this.content = (this.options.general.content !== null)
			? (
				(typeof this.options.general.content === 'string' && this.options.general.content !== '') || 
				(typeof this.options.general.content === 'object' && document.lib.isHTMLElement(this.options.general.content))
			)
				? [this.options.general.content]
				: (Array.isArray(this.options.general.content) && this.options.general.content.length)
					? this.options.general.content
					: null
			: null;

		if (this.options.icon.class === null && this.options.icon.show) {
			this.options.icon.class = `${((this.options.general.alertType !== '' && Object.keys(this.alertTypes).includes(`${this.options.general.alertType}`)) 
				? this.alertTypes[this.options.general.alertType] 
				: this.alertTypes[Object.keys(this.alertTypes)[0]])}`;
		}

		this.$alert = this.#renderAlert(this);

		if (this.$alert !== null) {
			if (this.options.general.renderTo !== '' && $(`#${this.options.general.renderTo}`).length) {
				switch (this.options.general.renderType) {
					case 'prepend': $(`#${this.options.general.renderTo}`).prepend(this.$alert); break;
					case 'html': $(`#${this.options.general.renderTo}`).html(this.$alert); break;
					default: $(`#${this.options.general.renderTo}`).append(this.$alert);
				}
			}

			return {
				return: (this.options.general.renderTo !== '' && $(`#${this.options.general.renderTo}`).length) ? false : this.$alert.get(0).outerHTML
			};
		}

		return { return: false };
	}

	#renderAlert(self) {
		if (self.content !== null) {
			let widget = {
				class: 'alert alert-',
				blocks: [],
				attr: {
					role: 'alert'
				},
				content: {
					class: 'alert-message'
				}
			};

			widget.class += `${((self.options.general.alertType !== '' && Object.keys(self.alertTypes).includes(`${self.options.general.alertType}`)) 
				? self.options.general.alertType 
				: Object.keys(self.alertTypes)[0])}`;

			if (self.options.icon.show) {
				widget.blocks.push(
					$('<div/>', {
						class: 'alert-icon',
						html: [
							$('<i/>', { class: `fa fa-2x fa-${self.options.icon.class}` })
						]
					})
				);
			}

			if (self.options.close.show) {
				self.content.unshift(
					$('<button/>', {
						attr: {
							'type': 'button',
							'data-bs-dismiss': 'alert',
							'aria-label': 'Закрыть'
						},
						class: 'alert-btn-close'
					})
				);

				widget.class += ' alert-dismissible';
			}

			let $elContent = $('<div/>', {
				class: `${widget.content.class}`,
				html: self.content
			});

			widget.blocks.push($elContent);

			let $result = $('<div/>', {
				attr: widget.attr,
				class: `${widget.class}`,
				html: widget.blocks
			});

			return $result;
		}
	}
}

rmc.dashboardAlert = function(options) {
	return (new DashboardAlertRenderer(options));
}
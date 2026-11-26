class DashboardBase {
	getObjectContainer($object) {
		return (($object.closest('#dashboard-isolation').length) ? $object.closest('.va-content') : $object.closest('.va-widget.va-widget--isolation'));
	}

	getObjectKey($arrObjects, object) {
		let key = null;

		if (typeof Object.entries($arrObjects).find((el) => $(el[1]).get(0) == $(object).get(0)) !== "undefined") {
			key = Object.entries($arrObjects).find((el) => $(el[1]).get(0) == $(object).get(0))[0];
		}

		return key;
	}
}

class DashboardCreator extends DashboardBase {
	#modals = {
		'container': '.va-sheet-container',
		'template': `
			<div class="modal fade" id="__MODAL_ID__" data-bs-backdrop="static" data-bs-keyboard="false" tabindex="-1" aria-hidden="true"__MODAL_SOURCE_GUID__>
				<div class="modal-dialog modal-dialog-centered modal-dialog-scrollable__MODAL_DIALOG__">
					<div class="modal-content__MODAL_CONTENT__">
						<div class="modal-header">
							<div class="modal-title" id="__MODAL_ID__-title"></div>
							<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Закрыть"></button>
						</div>
						<div class="modal-body" id="__MODAL_ID__-body"></div>
						<div class="modal-footer" id="__MODAL_ID__-footer"></div>
					</div>
				</div>
			</div>`
	};
	#offcanvas = {
		'container': '.va-sheet-container'
	};
	#watermark = {
		'container': '.va-sheet-container'
	};

	constructor() {
		super();
	}

	getWatermarkContainer() {
		return $(this.#watermark.container);
	}

	getWatermarkTemplate({ wmId = '', wmSourceGuid = '', wmTitle = '' }) {
		let watermarkAttrs = {};

		if (wmSourceGuid !== '') {
			watermarkAttrs['data-source-guid'] = wmSourceGuid;
		}

		return $('<div/>', {
			id: `${wmId}`,
			class: 'watermark-container',
			attr: watermarkAttrs,
			html: $('<div/>', {
				class: 'watermark-container__text',
				html: `${wmTitle}`
			})
		});
	}

	getOffcanvasContainer() {
		return $(this.#offcanvas.container);
	}

	getOffcanvasTemplate({ ocId = '', ocSourceGuid = '', ocPosition = '', ocTitle = '', ocBody = '' }) {
		let offcanvasAttrs = {
			'data-bs-backdrop': 'false',
			'data-bs-keyboard': 'false',
			'aria-labelledby': `${ocId}Label`,
			'tabindex': '-1'
		};

		ocPosition = ((ocPosition == 'top' || ocPosition == 'up')
			? 'top'
			: ((ocPosition == 'bottom' || ocPosition == 'down')
				? 'bottom'
				: ((ocPosition == 'right' || ocPosition == 'end') ? 'end' : 'start')
			)
		);

		if (ocSourceGuid !== '') {
			offcanvasAttrs['data-source-guid'] = ocSourceGuid;
		}

		let $offcanvas = $('<div/>', {
			id: `${ocId}`,
			class: `offcanvas offcanvas-${ocPosition}`,
			attr: offcanvasAttrs,
			html: [
				$('<div/>', {
					class: 'offcanvas-header',
					html: [
						$('<div/>', {
							id: `${ocId}-title`,
							class: 'offcanvas-title text-truncate',
							html: ocTitle
						}),
						$('<button/>', {
							class: 'btn-close',
							attr: {
								'type': 'button',
								'data-bs-dismiss': 'offcanvas',
								'aria-label': 'Закрыть'
							}
						})
					]
				}),
				$('<div/>', {
					id: `${ocId}-body`,
					class: 'offcanvas-body',
					html: ocBody
				})
			]
		});

		return $offcanvas;
	}

	getModalContainer() {
		return $(this.#modals.container);
	}

	getModalTemplate({ mId = '', mSourceGuid = '', mDialog = { 'sm': '', 'lg': '' }, mContent = { 'full': '' }, mTitle = '', mBody = '', mFooter = '' }) {
		let modalDialog = ((mDialog.hasOwnProperty('sm') && mDialog.sm === true) ? ' modal-sm' : (mDialog.hasOwnProperty('lg') && mDialog.lg === true) ? ' modal-lg' : '');
		let modalContent = ((mContent.hasOwnProperty('full') && mContent.full === true) ? ' modal-content--full' : '');
		let $modal = $(document.lib.strMatchReplaceByObj(
			this.#modals.template, {
				'__MODAL_ID__': mId,
				'__MODAL_SOURCE_GUID__': ((mSourceGuid !== '') ? ` data-source-guid="${mSourceGuid}"` : ''),
				'__MODAL_DIALOG__': modalDialog,
				'__MODAL_CONTENT__': modalContent
			}
		));

		$modal.find('.modal-title').html(mTitle);
		$modal.find('.modal-body').html(mBody);
		$modal.find('.modal-footer').html(mFooter);

		return $modal;
	}

	initTooltips(target) {
		let drThat = this;
		let $tooltips = [];

		if (typeof $.fn.tooltip.Constructor.prototype.getPosition == "function") {
			$.fn.tooltip.Constructor.prototype.getPosition = function($element) {
				$element = $element || this.$element;

				let el = $element[0];
				let isBody = el.tagName == 'BODY';

				let elRect = el.getBoundingClientRect();
				if (elRect.width == null) {
					// width and height are missing in IE8, so compute them manually; see https://github.com/twbs/bootstrap/issues/14093
					elRect = $.extend({}, elRect, { width: elRect.right - elRect.left, height: elRect.bottom - elRect.top });
				}
				let elOffset = isBody ? { top: 0, left: 0 } : $element.offset();

				let scroll = { scroll: isBody ? document.documentElement.scrollTop || document.body.scrollTop : $element.scrollTop() };
				let outerDims = isBody ? { width: $(window).width(), height: $(window).height() } : null;

				return $.extend({}, elRect, scroll, outerDims, elOffset);
			}
		}

		target.$container.find('[data-bs-toggle="tooltip"]').each(function() {
			let $elTooltip = $(this);
			let tooltipParent = drThat.getObjectContainer($elTooltip);
			let tooltipParams = {
				container: ($elTooltip.attr('data-bs-container') ?? tooltipParent),
				html: ((typeof $elTooltip.attr('data-bs-html') !== "undefined") ? (($elTooltip.attr('data-bs-html').toString() === "true") ? true : false) : false),
				placement: ($elTooltip.attr('data-bs-placement') ?? 'top'),
				sanitize: ((typeof $elTooltip.attr('data-bs-sanitize') !== "undefined") ? (($elTooltip.attr('data-bs-sanitize').toString() === "true") ? true : false) : true),
				title: ($elTooltip.attr('data-bs-title') ?? ''),
				trigger: ($elTooltip.attr('data-bs-trigger') ?? 'hover focus')
			};

			$tooltips.push(this);
			$elTooltip.tooltip(tooltipParams);
		});

		target.$tooltips = $tooltips;
	}

	inits(target) {
		this.initTooltips(target);
	}
}

class DashboardRenderer extends DashboardBase {
	constructor($target) {
		super();

		this.$container = $target;
		this.$modals = [];
		this.$offcanvas = [];
		this.$tooltips = [];
		this.$watermark = [];

		let _that = this;

		// initModals
		if (document.DashboardRenderer.onLoadClass.createModals.length) {
			document.DashboardRenderer.onLoadClass.createModals.forEach(function(modalParams) {
				_that.createModal(modalParams);
			});
		}

		// initOffcanvas
		if (document.DashboardRenderer.onLoadClass.createOffcanvas.length) {
			document.DashboardRenderer.onLoadClass.createOffcanvas.forEach(function(offcanvasParams) {
				_that.createOffcanvas(offcanvasParams);
			});
		}

		// initWatermark
		if (document.DashboardRenderer.onLoadClass.createWatermark.length) {
			document.DashboardRenderer.onLoadClass.createWatermark.forEach(function(watermarkParams) {
				_that.createWatermark(watermarkParams);
			});
		}

		// work with "DashboardCreator" class
		let creator = new DashboardCreator();

		creator.inits(this);
		creator = null;

		// jQuery access
		$.fn.DashboardRenderer = function($target) {
			let $this = (typeof $target !== "undefined") ? $target : this;
			return $this.data('DashboardRenderer');
		};

		$.fn.isDashboardRenderer = function($target) {
			let $this = (typeof $target !== "undefined") ? $target : this;
			return (typeof $this.data('DashboardRenderer') !== "undefined");
		};

		this.$container.data('DashboardRenderer', this);

		return this;
	}

	initTooltips() {
		// work with "DashboardCreator" class
		let creator = new DashboardCreator();

		creator.initTooltips(this);
		creator = null;
	}

	createWatermark({ watermarkId = '', watermarkSourceGuid = '', watermarkTitle = '' }) {
		if (!(watermarkId !== '' && $(`#${watermarkId}`).length)) {
			// Create watermark
			let creator = new DashboardCreator();
			let $wmContainer = creator.getWatermarkContainer();
			let $wmTemplate = creator.getWatermarkTemplate({
				'wmId': watermarkId,
				'wmSourceGuid': watermarkSourceGuid,
				'wmTitle': watermarkTitle
			});

			creator = null;

			$wmContainer.prepend($wmTemplate);

			// Update array watermark
			this.$watermark.push($wmTemplate[0]);
		}
	}

	updateWatermark({ watermarkId = '', watermarkSourceGuid = '', watermarkTitle }) {
		if (watermarkId !== '' && $(`#${watermarkId}`).length) {
			let $watermark = $(`#${watermarkId}`);

			if (watermarkSourceGuid !== '') {
				$watermark.attr('data-source-guid', `${watermarkSourceGuid}`);
			}

			if (typeof watermarkTitle !== "undefined") {
				$watermark.find('.watermark-container__text').html(watermarkTitle);
			}
		} else {
			this.createWatermark({ watermarkId, watermarkSourceGuid, watermarkTitle });
		}
	}

	destroyWatermark(watermark) {
		let key = this.getObjectKey(this.$watermark, watermark);

		if (key !== null) {
			let watermarkId = $(this.$watermark[key]).attr('id');

			// Update array createWatermark in onLoadClass
			document.DashboardRenderer.onLoadClass.createOffcanvas = document.DashboardRenderer.onLoadClass.createWatermark.filter((el) => el.watermarkId !== `${watermarkId}`);

			// Destroy watermark
			$(this.$watermark[key]).remove();

			// Update array watermark
			this.$watermark = this.$watermark.filter((el) => $(el).get(0) !== $(watermark).get(0));
		}
	}

	createOffcanvas({ offcanvasId = '', offcanvasSourceGuid = '', offcanvasPosition = 'left', offcanvasTitle = '', offcanvasBody = '' }) {
		if (!(offcanvasId !== '' && $(`#${offcanvasId}`).length)) {
			// Create offcanvas
			let creator = new DashboardCreator();
			let $ocContainer = creator.getOffcanvasContainer();
			let $ocTemplate = creator.getOffcanvasTemplate({
				'ocId': offcanvasId,
				'ocSourceGuid': offcanvasSourceGuid,
				'ocPosition': offcanvasPosition,
				'ocTitle': offcanvasTitle,
				'ocBody': offcanvasBody
			});

			creator = null;

			$ocContainer.append($ocTemplate);

			if (!($ocTemplate.closest('#dashboard-isolation').length) && !$ocTemplate.hasClass('offcanvas--isolation')) {
				if ($ocTemplate.closest('.va-dashboard-container:not(.va-dashboard-container--isolation)').length) {
					$ocTemplate.closest('.va-dashboard-container').addClass('va-dashboard-container--isolation');
				}

				if (typeof this.$container.attr('data-dashboard-theme') !== "undefined") {
					$ocTemplate.attr('data-dashboard-theme', this.$container.attr('data-dashboard-theme'));
				}

				$ocTemplate.addClass('offcanvas--isolation');
			}

			// Update array offcanvas
			this.$offcanvas.push($ocTemplate[0]);
		}
	}

	updateOffcanvas({ offcanvasId = '', offcanvasSourceGuid = '', offcanvasPosition = null, offcanvasTitle, offcanvasBody }) {
		if (offcanvasId !== '' && $(`#${offcanvasId}`).length) {
			let $offcanvas = $(`#${offcanvasId}`);

			if (offcanvasSourceGuid !== '') {
				$offcanvas.attr('data-source-guid', `${offcanvasSourceGuid}`);
			}

			if (offcanvasPosition !== null) {
				offcanvasPosition = ((offcanvasPosition == 'top' || offcanvasPosition == 'up')
					? 'top'
					: ((offcanvasPosition == 'bottom' || offcanvasPosition == 'down')
						? 'bottom'
						: ((offcanvasPosition == 'right' || offcanvasPosition == 'end') ? 'end' : 'start')
					)
				);

				$offcanvas
					.removeClass(['start', 'end', 'top', 'bottom'].filter(el => el !== offcanvasPosition).map(el => `offcanvas-${el}`).join(' '))
					.addClass(`offcanvas-${offcanvasPosition}`);
			}

			if (typeof offcanvasTitle !== "undefined") {
				$offcanvas.find('.offcanvas-title').html(offcanvasTitle);
			}

			if (typeof offcanvasBody !== "undefined") {
				$offcanvas.find('.offcanvas-body').html(offcanvasBody);
			}
		} else {
			this.createOffcanvas({ offcanvasId, offcanvasSourceGuid, offcanvasPosition, offcanvasTitle, offcanvasBody });
		}
	}

	destroyOffcanvas(offcanvas) {
		let key = this.getObjectKey(this.$offcanvas, offcanvas);

		if (key !== null) {
			let offcanvasId = $(this.$offcanvas[key]).attr('id');

			// Update array createOffcanvas in onLoadClass
			document.DashboardRenderer.onLoadClass.createOffcanvas = document.DashboardRenderer.onLoadClass.createOffcanvas.filter((el) => el.offcanvasId !== `${offcanvasId}`);

			// Destroy offcanvas
			$(this.$offcanvas[key]).remove();

			// Update array offcanvas
			this.$offcanvas = this.$offcanvas.filter((el) => $(el).get(0) !== $(offcanvas).get(0));
		}
	}

	showOffcanvas(offcanvasId = '') {
		if (offcanvasId !== '' && $(`#${offcanvasId}`).length) {
			$(`#${offcanvasId}`).offcanvas('show');
		}
	}

	hideOffcanvas(offcanvasId = '') {
		if (offcanvasId !== '' && $(`#${offcanvasId}`).length) {
			$(`#${offcanvasId}`).offcanvas('hide');
		}
	}

	createModal({ modalId = '', modalSourceGuid = '', modalDialogSmall = '', modalDialogLarge = '', modalContentFull = '', modalTitle = '', modalBody = '', modalFooter = '' }) {
		if (!(modalId !== '' && $(`#${modalId}`).length)) {
			// Create modal
			let creator = new DashboardCreator();
			let $mContainer = creator.getModalContainer();
			let $mTemplate = creator.getModalTemplate({
				'mId': modalId,
				'mSourceGuid': modalSourceGuid,
				'mDialog': {
					'sm': modalDialogSmall,
					'lg': modalDialogLarge
				},
				'mContent': {
					'full': modalContentFull
				},
				'mTitle': modalTitle,
				'mBody': modalBody,
				'mFooter': modalFooter
			});

			creator = null;

			$mContainer.append($mTemplate);

			if (!($mTemplate.closest('#dashboard-isolation').length) && !$mTemplate.hasClass('modal--isolation')) {
				if ($mTemplate.closest('.va-dashboard-container:not(.va-dashboard-container--isolation)').length) {
					$mTemplate.closest('.va-dashboard-container').addClass('va-dashboard-container--isolation');
				}

				if (typeof this.$container.attr('data-dashboard-theme') !== "undefined") {
					$mTemplate.attr('data-dashboard-theme', this.$container.attr('data-dashboard-theme'));
				}

				$mTemplate.addClass('modal--isolation');
			}

			// Update array modal
			this.$modals.push($mTemplate[0]);
		}
	}

	updateModal({ modalId = '', modalSourceGuid = '', modalDialogSmall = null, modalDialogLarge = null, modalContentFull = null, modalTitle, modalBody, modalFooter }) {
		if (modalId !== '' && $(`#${modalId}`).length) {
			let $modal = $(`#${modalId}`);

			if (modalSourceGuid !== '') {
				$modal.attr('data-source-guid', `${modalSourceGuid}`);
			}

			if (modalDialogSmall !== null || modalDialogLarge !== null) {
				let modalDialog = ((modalDialogSmall === true) ? ' modal-sm' : (modalDialogLarge === true) ? ' modal-lg' : '');
				$modal.find('.modal-dialog').removeClass('modal-lg modal-sm').addClass(modalDialog);
			}

			if (modalContentFull !== null) {
				let modalContent = ((modalContentFull === true) ? ' modal-content--full' : '');
				$modal.find('.modal-content').removeClass('modal-content--full').addClass(modalContent);
			}

			if (typeof modalTitle !== "undefined") {
				$modal.find('.modal-title').html(modalTitle);
			}

			if (typeof modalBody !== "undefined") {
				$modal.find('.modal-body').html(modalBody);
			}

			if (typeof modalFooter !== "undefined") {
				$modal.find('.modal-footer').html(modalFooter);
			}
		} else {
			this.createModal({ modalId, modalSourceGuid, modalDialogSmall, modalDialogLarge, modalContentFull, modalTitle, modalBody, modalFooter });
		}
	}

	destroyModal(modal) {
		let key = this.getObjectKey(this.$modals, modal);

		if (key !== null) {
			let modalId = $(this.$modals[key]).attr('id');

			// Update array createModals in onLoadClass
			document.DashboardRenderer.onLoadClass.createModals = document.DashboardRenderer.onLoadClass.createModals.filter((el) => el.modalId !== `${modalId}`);

			// Destroy modal
			$(this.$modals[key]).modal('hide').remove();

			// Update array modal
			this.$modals = this.$modals.filter((el) => $(el).get(0) !== $(modal).get(0));
		}
	}

	showModal(modalId = '') {
		if (modalId !== '' && $(`#${modalId}`).length) {
			$(`#${modalId}`).modal('show');
		}
	}

	hideModal(modalId = '') {
		if (modalId !== '' && $(`#${modalId}`).length) {
			$(`#${modalId}`).modal('hide');
		}
	}

	createTooltip(tooltip) {
		let key = this.getObjectKey(this.$tooltips, tooltip);
		let tooltipParent = this.getObjectContainer($(tooltip));

		if (key !== null) {
			// Update tooltip
			let $elTooltip = $(this.$tooltips[key]);
			let tooltipParams = {
				container: ($elTooltip.attr('data-bs-container') ?? tooltipParent),
				html: ((typeof $elTooltip.attr('data-bs-html') !== "undefined") ? (($elTooltip.attr('data-bs-html').toString() === "true") ? true : false) : false),
				placement: ($elTooltip.attr('data-bs-placement') ?? 'top'),
				sanitize: ((typeof $elTooltip.attr('data-bs-sanitize') !== "undefined") ? (($elTooltip.attr('data-bs-sanitize').toString() === "true") ? true : false) : true),
				title: ($elTooltip.attr('data-bs-title') ?? ''),
				trigger: ($elTooltip.attr('data-bs-trigger') ?? 'hover focus')
			};

			$elTooltip.tooltip('dispose').tooltip(tooltipParams);
		} else {
			// Create tooltip
			let $elTooltip = $(tooltip);
			let tooltipParams = {
				container: ($elTooltip.attr('data-bs-container') ?? tooltipParent),
				html: ((typeof $elTooltip.attr('data-bs-html') !== "undefined") ? (($elTooltip.attr('data-bs-html').toString() === "true") ? true : false) : false),
				placement: ($elTooltip.attr('data-bs-placement') ?? 'top'),
				sanitize: ((typeof $elTooltip.attr('data-bs-sanitize') !== "undefined") ? (($elTooltip.attr('data-bs-sanitize').toString() === "true") ? true : false) : true),
				title: ($elTooltip.attr('data-bs-title') ?? ''),
				trigger: ($elTooltip.attr('data-bs-trigger') ?? 'hover focus')
			};

			$elTooltip.tooltip(tooltipParams);

			// Update array tooltip
			this.$tooltips.push($(tooltip));
		}
	}

	updateTooltip(tooltip) {
		let key = this.getObjectKey(this.$tooltips, tooltip);
		let tooltipParent = this.getObjectContainer($(tooltip));

		if (key !== null) {
			// Update tooltip
			let $elTooltip = $(this.$tooltips[key]);
			let tooltipParams = {
				container: ($elTooltip.attr('data-bs-container') ?? tooltipParent),
				html: ((typeof $elTooltip.attr('data-bs-html') !== "undefined") ? (($elTooltip.attr('data-bs-html').toString() === "true") ? true : false) : false),
				placement: ($elTooltip.attr('data-bs-placement') ?? 'top'),
				sanitize: ((typeof $elTooltip.attr('data-bs-sanitize') !== "undefined") ? (($elTooltip.attr('data-bs-sanitize').toString() === "true") ? true : false) : true),
				title: ($elTooltip.attr('data-bs-title') ?? ''),
				trigger: ($elTooltip.attr('data-bs-trigger') ?? 'hover focus')
			};

			$elTooltip.tooltip('dispose').tooltip(tooltipParams);
		}
	}

	destroyTooltip(tooltip) {
		let key = this.getObjectKey(this.$tooltips, tooltip);

		if (key !== null) {
			// Destroy tooltip
			$(this.$tooltips[key]).tooltip('dispose');

			// Update array tooltip
			this.$tooltips = this.$tooltips.filter((el) => $(el).get(0) !== $(tooltip).get(0));
		}
	}

	list() {
		return {
			'modal': {
				'createModal': {
					'object': {
						'modalId': 'Id создаваемой модальной формы',
						'modalSourceGuid': 'Guid виджета к которому относится модальная форма (используется для очистки html от мусора)',
						'modalDialogSmall': 'Уменьшенная ширина модального окна (true | false)',
						'modalDialogLarge': 'Увеливенная ширина модального окна (true | false)',
						'modalTitle': 'Заголовок создаваемой модальной формы',
						'modalBody': 'Контент создаваемой модальной формы (строка или массив с объектами jquery)',
						'modalFooter': 'Подвал создаваемой модальной формы (строка или массив с объектами jquery)'
					}
				},
				'updateModal': {
					'object': {
						'modalId': 'Id обновляемой модальной формы',
						'modalSourceGuid': 'Guid виджета к которому относится модальная форма (используется для очистки html от мусора)',
						'modalDialogSmall': 'Уменьшенная ширина модального окна (true | false)',
						'modalDialogLarge': 'Увеливенная ширина модального окна (true | false)',
						'modalTitle': 'Заголовок обновляемой модальной формы',
						'modalBody': 'Контент обновляемой модальной формы (строка или массив с объектами jquery)',
						'modalFooter': 'Подвал обновляемой модальной формы (строка или массив с объектами jquery)'
					}
				},
				'destroyModal': {
					'variables': {
						'modal': 'Объект модальной формы'
					}
				},
				'showModal': {
					'variables': {
						'modalId': 'Id модальной формы'
					}
				},
				'hideModal': {
					'variables': {
						'modalId': 'Id модальной формы'
					}
				}
			},
			'offcanvas': {
				'createOffcanvas': {
					'object': {
						'offcanvasId': 'Id создаваемой боковой панели',
						'offcanvasSourceGuid': 'Guid виджета к которому относится боковая панель (используется для очистки html от мусора)',
						'offcanvasPosition': 'Расположение боковой панели (left | start, top | up, right | end, bottom | down)',
						'offcanvasTitle': 'Заголовок создаваемой боковой панели',
						'offcanvasBody': 'Контент создаваемой боковой панели (строка или массив с объектами jquery)'
					}
				},
				'updateOffcanvas': {
					'object': {
						'offcanvasId': 'Id обновляемой боковой панели',
						'offcanvasSourceGuid': 'Guid виджета к которому относится боковая панель (используется для очистки html от мусора)',
						'offcanvasPosition': 'Расположение боковой панели (left | start, top | up, right | end, bottom | down)',
						'offcanvasTitle': 'Заголовок обновляемой боковой панели',
						'offcanvasBody': 'Контент обновляемой боковой панели (строка или массив с объектами jquery)'
					}
				},
				'destroyOffcanvas': {
					'variables': {
						'offcanvas': 'Объект боковой панели'
					}
				},
				'showOffcanvas': {
					'variables': {
						'offcanvasId': 'Id боковой панели'
					}
				},
				'hideOffcanvas': {
					'variables': {
						'offcanvasId': 'Id боковой панели'
					}
				}
			},
			'tooltips': {
				'createTooltip': {
					'variables': {
						'tooltip': 'Объект, на котором используется тултип'
					}
				},
				'updateTooltip': {
					'variables': {
						'tooltip': 'Объект, на котором используется тултип'
					}
				},
				'destroyTooltip': {
					'variables': {
						'tooltip': 'Объект, на котором используется тултип'
					}
				}
			},
			'watermark': {
				'createWatermark': {
					'object': {
						'watermarkId': 'Id создаваемого водяного знака',
						'watermarkSourceGuid': 'Guid виджета к которому относится водяной знак (используется для очистки html от мусора)',
						'watermarkTitle': 'Текст создаваемого водяного знака'
					}
				},
				'updateWatermark': {
					'object': {
						'watermarkId': 'Id обновляемого водяного знака',
						'watermarkSourceGuid': 'Guid виджета к которому относится водяной знак (используется для очистки html от мусора)',
						'watermarkTitle': 'Текст обновляемого водяного знака'
					}
				},
				'destroyWatermark': {
					'variables': {
						'watermark': 'Объект водяного знака'
					}
				}
			}
		};
	}
}

(function($){
	$.fn.isDashboardRenderer = function($target) {
		return ((typeof $target !== "undefined") ? (typeof $target.data('DashboardRenderer') !== "undefined") : false);
	};

	function initWidgetsContextMenu() {
		$('.modal-container[id^="context-menu-"]').each(function() {
			let arButtonHide = [
				'menu-item-expand', // "Развернуть"
				'menu-item-personalize', // "Персонализировать"
				'menu-item-show-data-table' // "Показать данные в таблице"
			];
			let $items = {
				hide: $(this).find(`${arButtonHide.map(el => `.menu-item[id^="${el}-"]`).join(', ')}`),
				other: $(this).find(`.menu-item${arButtonHide.map(el => `:not([id^="${el}-"])`).join('')}`)
			};

			if ($items.hide.length) {
				$items.hide.addClass('hide');
			}

			if ($items.other.length) {
				let otherLength = 0;

				$items.other.each((idx, el) => (otherLength += (($(el).css('display') !== 'none') ? 1 : 0)));

				if (otherLength) {
					let widgetGuid = $(this).attr('id').split('context-menu-')[1];
					$(`#widget-action-${widgetGuid}`).addClass('ready');
				}
			}
		});
	}

	function initDashboardRenderer() {
		let $targets = ($('#dashboard-isolation').length) ? $('#dashboard-isolation') : $('.va-widget.va-widget--isolation');

		$targets.each(function() {
			new DashboardRenderer($(this));
		});
	}

	jQuery(document).ready(function() {
		if (typeof visApi === "function") {
			visApi().onAllWidgetsLoadedListener({ guid: 'dashboard-scripts-l8srnrmuttdgen8n' }, function() {
				async function dashboardLoadedListener() {
					await new Promise(function(resolve, reject) {
						rmc.dashboardClear();
						resolve(200);
					});

					// Use scripts after clear
					initWidgetsContextMenu();

					if ($('#dashboard-isolation, .va-widget.va-widget--isolation').length) {
						initDashboardRenderer();
					}
				}

				dashboardLoadedListener();
			});
		} else {
			initWidgetsContextMenu();

			if ($('#dashboard-isolation, .va-widget.va-widget--isolation').length) {
				initDashboardRenderer();
			}
		}
	});
}(jQuery));
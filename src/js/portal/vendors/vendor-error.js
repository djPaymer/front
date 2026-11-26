class DashboardErrorRenderer {
	constructor() {
		this.errorTypes = {
			codeError: 'Синтаксическая ошибка в редакторе кода',
			emptyData: 'По Вашему запросу нет информации',
			emptySource: 'Необходимо настроить данные'
		};

		setInterval(this.#watchErrors, 200, this);
	}

	#getErrorType(widgetGuid) {
		let $result = 'undefined';
		let widget = visApi().getWidgetByGuid(`${widgetGuid}`);

		if (!widget._canLoadWithCurrentColumns()) {
			$result = 'emptySource';
		} else if (!widget.buildWithoutData()) {
			if ($(`#va-widget-error-${widgetGuid} #va-details-button__id__${widgetGuid}`).length) {
				$result = 'codeError';
			} else if (widget._widgetDataIsEmpty() && widget._hasWidgetDataSettings()) {
				$result = 'emptyData';
			}
		}

		return $result;
	}

	#watchErrors(self) {
		$('.va-widget-error').each(function() {
			let widgetGuid = $(this).closest('.va-widget-body').attr('id');
			let errorType = self.#getErrorType(widgetGuid);
			let errorObj = (typeof document.DashboardRenderer.onLoadClass.changeErrors.find(el => el.widgetGuid === widgetGuid) !== "undefined")
				? document.DashboardRenderer.onLoadClass.changeErrors.find(el => el.widgetGuid === widgetGuid)
				: undefined;
			let errorText = (typeof errorObj !== "undefined" && errorObj.hasOwnProperty('errorTypes'))
				? errorObj.errorTypes[errorType]
				: self.errorTypes[errorType];
			let errorCallback = (typeof errorObj !== "undefined" && errorObj.hasOwnProperty('callback'))
				? errorObj.callback
				: null;

			$(`#va-widget-error-${widgetGuid} .va-widget-error-message-text`).html(errorText);
			$(`#va-widget-error-${widgetGuid}`).addClass('va-widget-error--loaded');

			if (errorCallback !== null && typeof errorCallback === "function") {
				errorCallback();
			}
		});
	}
}

(function($){
	new DashboardErrorRenderer();
}(jQuery));
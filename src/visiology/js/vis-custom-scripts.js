class VisiologyCustom {
	constructor() {
		const selt = this;

		// Кастомный функционал: кнопка "Переключить цветовую схему"
		selt.themeSwitchCheck(selt);
	}

	themeSwitchCheck(selt) {
		const existExpendButton = document.querySelector('.sidebar-container .lower-part-of-sidebar visiology-designer-sidebar-expend-button');
		const existThemeSwitch = document.querySelector('.sidebar-container .lower-part-of-sidebar visiology-designer-sidebar-theme-switch');

		if (existExpendButton && !existThemeSwitch) {
			selt.themeSwitchRender(existExpendButton);
		}

		setTimeout(() => {
			selt.themeSwitchCheck(selt);
		}, 500);
	}

	themeSwitchRender(existExpendButton) {
		try {
			const _btnClone = existExpendButton.cloneNode(true);

			// Создаём новый элемент нужного тега
			const newTag = document.createElement('visiology-designer-sidebar-theme-switch');

			// Копируем все атрибуты
			for (const attr of _btnClone.attributes) {
				newTag.setAttribute(attr.name, attr.value);
			}

			// Переносим всех детей
			while (_btnClone.firstChild) {
				newTag.appendChild(_btnClone.firstChild);
			}

			// Меняем содержимое элемента
			newTag.classList.remove('expend-button');
			newTag.classList.add('theme-switch');

			newTag.querySelector('.element-and-text-wrapper').classList.remove('sidebar-closed-state');
			newTag.querySelector('ui-sidebar-element').id = 'theme__switch';
			newTag.querySelector('.content-text').innerHTML = 'Переключить цветовую схему';
			newTag.querySelector('.icons-container').innerHTML = `
				<svg-icon>
					<svg width="30" height="30" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
						<path d="M19.07 3.5L20.5 4.93L4.93 20.5L3.5 19.07L19.07 3.5Z" fill="#6C757D" />
						<path d="M7.5 2C5.71 3.15 4.5 5.18 4.5 7.5C4.5 9.82 5.71 11.85 7.53 13C4.46 13 2 10.54 2 7.5C2 6.04131 2.57946 4.64236 3.61091 3.61091C4.64236 2.57946 6.04131 2 7.5 2Z" fill="#5583BA" />
						<path d="M9.59 9.54L8.43 8.81L7.31 9.59L7.65 8.27L6.56 7.44L7.92 7.35L8.37 6.06L8.88 7.33L10.24 7.36L9.19 8.23L9.59 9.54Z" fill="#5583BA" />
						<path d="M12.89 5.93L11.41 5L9.97 6L10.39 4.3L9 3.24L10.75 3.12L11.33 1.47L12 3.1L13.73 3.13L12.38 4.26L12.89 5.93Z" fill="#5583BA" />
						<path d="M19 13.5C19 14.9587 18.4205 16.3576 17.3891 17.3891C16.3576 18.4205 14.9587 19 13.5 19C12.28 19 11.15 18.6 10.24 17.93L17.93 10.24C18.6 11.15 19 12.28 19 13.5Z" fill="#E6C17E" />
						<path d="M9.63 18.93L12.4 20.08L9.87 22.27L9.63 18.93Z" fill="#E6C17E" />
						<path d="M14.6 20.08L17.37 18.93L17.13 22.28L14.6 20.08Z" fill="#E6C17E" />
						<path d="M18.93 17.38L20.08 14.61L22.28 17.15L18.93 17.38Z" fill="#E6C17E" />
						<path d="M20.08 12.42L18.94 9.64L22.28 9.88L20.08 12.42Z" fill="#E6C17E" />
					</svg>
				</svg-icon>`;

			// Назначаем события элемента
			newTag.addEventListener('click', (event) => {
				const iframe = document.getElementById('viewer-frame');

				if (iframe !== null) {
					const iframeDoc = iframe.contentDocument;

					if (iframeDoc.body && iframeDoc.body.id === 'dashboard-isolation' && iframeDoc.body.hasAttribute('data-dashboard-theme')) {
						const rmcTheme = iframeDoc.defaultView.rmc.theme;

						if (typeof rmcTheme !== 'undefined') {
							const iframeJq = iframe.contentWindow.jQuery;

							let state = ((iframeDoc.body.getAttribute('data-dashboard-theme') == 'dark') ? 'light' : 'dark');
							let themeSwitch = iframeDoc.body.querySelector('.va-widget--header [data-action="theme-switch"]');

							iframeDoc.body.setAttribute('data-dashboard-theme', state);
							localStorage.setItem('rmc_theme_state', state);

							if (themeSwitch !== null && typeof iframeJq === 'function') {
								let rClass = (state == 'dark') ? rmcTheme.light.icon : rmcTheme.dark.icon;
								let aClass = (state == 'dark') ? rmcTheme.dark.icon : rmcTheme.light.icon;
								let themeSwitchParent = iframeDoc.body;

								iframeJq(themeSwitch).attr('data-bs-title', rmcTheme[state].tooltip);
								iframeJq(themeSwitch).find('.fa').removeClass(rClass).addClass(aClass);
								iframeJq(themeSwitchParent).DashboardRenderer().updateTooltip(iframeJq(themeSwitch));
							}
						} else {
							alert('Данный дашборд не поддерживает изменение цветовой схемы из панели Visiology.');
						}
					} else {
						alert('Данный дашборд не поддерживает изменение цветовой схемы из панели Visiology.');
					}
				} else {
					alert('Цветовая схема дашборда не может быть изменена не с страницы дашборда.');
				}
			});

			// Выводим элемент в интерфейс Visiology
			existExpendButton.after(newTag);
		} catch (error) {
			console.error('Ошибка выполнения функции "themeSwitchRender": ', error);
		}
	}
}

const visCustom = new VisiologyCustom();

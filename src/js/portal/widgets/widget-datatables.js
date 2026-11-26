class DataTableRenderer {
	constructor($target, props) {
		this.$target = $target;
		this.options = {
			complexCols: (props.complexCols ?? []),
			dataSource: props.data,
			widgetId: `${props.general.renderTo}`,
			tableSettings: {
				dtThemeIsDefaultDatatable: (props.tableSettings.dtThemeIsDefaultDatatable ?? false),
				dtThemeIsDefaultDark: (props.tableSettings.dtThemeIsDefaultDark ?? true),
				dtLayoutCollapseMargin: (props.tableSettings.dtLayoutCollapseMargin ?? false),
				dtLayoutTopStartTitleUse: (props.tableSettings.dtLayoutTopStartTitleUse ?? false),
				dtLayoutTopStartTitleText: (props.tableSettings.dtLayoutTopStartTitleText ?? ''),
				dtLayoutUseCustom: (props.tableSettings.dtLayoutUseCustom ?? false),
				dtLayoutButtonsShow: (props.tableSettings.dtLayoutButtonsShow ?? false),
				dtLayoutButtonsExportVisible: (props.tableSettings.dtLayoutButtonsExportVisible ?? true),
				dtLayoutButtonsCopy: (props.tableSettings.dtLayoutButtonsCopy ?? true),
				dtLayoutButtonsCsv: (props.tableSettings.dtLayoutButtonsCsv ?? false),
				dtLayoutButtonsExcel: (props.tableSettings.dtLayoutButtonsExcel ?? true),
				dtLayoutButtonsPdf: (props.tableSettings.dtLayoutButtonsPdf ?? false),
				dtLayoutButtonsPrint: (props.tableSettings.dtLayoutButtonsPrint ?? true),
				dtLayoutButtonsGroupUse: (props.tableSettings.dtLayoutButtonsGroupUse ?? false),
				dtLayoutButtonsGroupText: (props.tableSettings.dtLayoutButtonsGroupText ?? 'Экспорт'),
				dtLayoutButtonsColvis: (props.tableSettings.dtLayoutButtonsColvis ?? false),
				dtLayoutButtonsColvisRestore: (props.tableSettings.dtLayoutButtonsColvisRestore ?? true),
				dtLayoutButtonsClearFilters: (props.tableSettings.dtLayoutButtonsClearFilters ?? false),
				dtLayoutButtonsClearFiltersPrimary: (props.tableSettings.dtLayoutButtonsClearFiltersPrimary ?? true),
				dtLayoutButtonsClearFiltersText: (props.tableSettings.dtLayoutButtonsClearFiltersText ?? 'Очистить фильтры'),
				dtLayoutPageLengthShow: (props.tableSettings.dtLayoutPageLengthShow ?? false),
				dtLayoutPageLengthMenuAll: (props.tableSettings.dtLayoutPageLengthMenuAll ?? true),
				dtLayoutPageLengthMenu: (props.tableSettings.dtLayoutPageLengthMenu ?? '10,25,50,100'),
				dtLayoutSearchShow: (props.tableSettings.dtLayoutSearchShow ?? true),
				dtLayoutInfoShow: (props.tableSettings.dtLayoutInfoShow ?? true),
				dtLayoutPagingShow: (props.tableSettings.dtLayoutPagingShow ?? true),
				dtLayoutPagingBoundaryNumbers: (props.tableSettings.dtLayoutPagingBoundaryNumbers ?? true),
				dtLayoutPagingButtons: (props.tableSettings.dtLayoutPagingButtons ?? 3),
				dtLayoutPagingFirstLast: (props.tableSettings.dtLayoutPagingFirstLast ?? true),
				dtLayoutPagingNumbers: (props.tableSettings.dtLayoutPagingNumbers ?? true),
				dtLayoutPagingPreviousNext: (props.tableSettings.dtLayoutPagingPreviousNext ?? true),
				dtTableOrdering: (props.tableSettings.dtTableOrdering ?? true),
				dtTableSearchList: (props.tableSettings.dtTableSearchList ?? true),
				dtTableCellBorder: (props.tableSettings.dtTableCellBorder ?? false),
				dtTableStripe: (props.tableSettings.dtTableStripe ?? false),
				dtTableSelect: (props.tableSettings.dtTableSelect ?? false),
				dtTableColReorder: (props.tableSettings.dtTableColReorder ?? false),
				dtTableColReorderColumns: (props.tableSettings.dtTableColReorderColumns ?? ':not(:first-child)'),
				dtTableStateSave: (props.tableSettings.dtTableStateSave ?? false),
				dtTableScrollX: (props.tableSettings.dtTableScrollX ?? false),
				dtTableScrollY: (props.tableSettings.dtTableScrollY ?? false),
				dtTableScrollYAuto: (props.tableSettings.dtTableScrollYAuto ?? false),
				dtTableScrollYValue: (props.tableSettings.dtTableScrollYValue ?? 300),
				dtTableScrollCollapse: (props.tableSettings.dtTableScrollCollapse ?? false),
				dtTableFixedColumns: (props.tableSettings.dtTableFixedColumns ?? false),
				dtTableFixedColumnsStart: (props.tableSettings.dtTableFixedColumnsStart ?? 1),
				dtTableFixedColumnsEnd: (props.tableSettings.dtTableFixedColumnsEnd ?? 0),
				dtTableRowGroup: (props.tableSettings.dtTableRowGroup ?? false),
				dtTableRowGroupDataSrc: (props.tableSettings.dtTableRowGroupDataSrc ?? 0),
				dtTableRowGroupSortAsc: (props.tableSettings.dtTableRowGroupSortAsc ?? true),
				dtTableRowGroupCollapsed: (props.tableSettings.dtTableRowGroupCollapsed ?? false),
				dtTableRowGroupSticky: (props.tableSettings.dtTableRowGroupSticky ?? false)
			},
			tableSettingsExtendJson: {
				callbacks: {
					rowCallback: (props.tableSettings.rowCallback ?? null),
					preDrawCallback: (props.tableSettings.preDrawCallback ?? null),
					drawCallback: (props.tableSettings.drawCallback ?? null),
					initComplete: (props.tableSettings.initComplete ?? null),
					createdRow: (props.tableSettings.createdRow ?? null),
					btnClearFiltersClick: (props.tableSettings.btnClearFiltersClick ?? null)
				},
				columns: (props.tableSettings.columns ?? []),
				columnDefs: (props.tableSettings.columnDefs ?? []),
				columnControl: (props.tableSettings.columnControl ?? null),
				layout: (props.tableSettings.layout ?? ''),
				order: (props.tableSettings.order ?? [[0, 'asc']]),
				rowGroup: (props.tableSettings.rowGroup ?? {}),
				rowsGroup: (props.tableSettings.rowsGroup ?? []),
				layoutProps: {
					lengthMenu: (props.tableSettings.lengthMenu ?? null),
					paging: (props.tableSettings.paging ?? null),
					pageLength: (props.tableSettings.pageLength ?? null)
				}
			}
		};
		this.tableOptions = {};

		this.tableId = `table-${props.general.renderTo}`;

		this.render();

		return this;
	}

	generateTableHead(dataCols, dataComplex) {
		if (dataComplex.length) {
			// Functionality for joining cells in table headers (rowspan and colspan)
			dataComplex.forEach((rowComplex) => {
				let $tableHeadRow = $('<tr></tr>');

				rowComplex.forEach((colComplex) => {
					let colAttrs = "";
					let colName = (
						(colComplex.hasOwnProperty('name') && colComplex.name != "") 
							? colComplex.name 
							: ((colComplex.target !== null) 
								? ((typeof dataCols[colComplex.target] === "object") 
									? dataCols[colComplex.target].displayName 
									: dataCols[colComplex.target]
								) : ""
							)
					);

					if (colComplex.hasOwnProperty('rowspan')) {
						colAttrs += ` rowspan="${colComplex.rowspan.toString()}"`;
					}

					if (colComplex.hasOwnProperty('colspan')) {
						colAttrs += ` colspan="${colComplex.colspan.toString()}"`;
					}

					$tableHeadRow.append(`<th${colAttrs}>${colName}</th>`);
				});

				this.$tableHead.append($tableHeadRow);
			});
		} else {
			// Table headers
			let $tableHeadRow = $('<tr></tr>');

			dataCols.forEach((col) => {
				let colName = (typeof col === "object") ? col.displayName : col;

				$tableHeadRow.append(`<th>${colName}</th>`);
			});

			this.$tableHead.append($tableHeadRow);
		}
	}

	generateTableBody(dataRows) {
		let jsonData = {
			data: [],
			columns: []
		};

		jsonData.data = dataRows.map((row, idx) => {
			let rowObj = [];

			let rowDisplay = (row.hasOwnProperty('formattedValues')) ? row.formattedValues : row.values;
			let rowOrder = row.values;

			rowDisplay.map((cell, i) => {
				if (this.options.tableSettings.dtTableRowGroup && parseInt(this.options.tableSettings.dtTableRowGroupDataSrc) == i) {
					rowObj.push(`${(cell === null ? '-' : cell)}`);
				} else {
					rowObj.push({
						'display': `${(cell === null ? '-' : cell)}`,
						'@data-order': `${rowOrder[i]}`
					});
				}

				if (idx == 0) {
					jsonData.columns.push({
						data: function(row, type) {
							let $result = row[i];

							if (typeof row[i] === 'object') {
								switch (type) {
									case 'display':
									case 'filter':
										$result = row[i]['display'];
									break;
									case 'sort':
									case 'type':
										$result = row[i]['@data-order'];
									break;
									default:
										$result = row[i]['display'];
								}
							}

							return $result;
						}
					});
				}
			});

			return rowObj;
		});

		return jsonData;
	}

	generateTable() {
		let $arTableClasses = [];
		let obSourceResult = {
			data: [],
			columns: []
		};

		if (this.options.tableSettings.dtTableCellBorder) {
			$arTableClasses.push('cell-border');
		}

		if (this.options.tableSettings.dtTableStripe) {
			$arTableClasses.push('stripe');
		}

		let $strTableClasses = (($arTableClasses.length) ? ` class="${$arTableClasses.join(' ')}"` : '');

		this.$target.addClass('va-widget-body--datatable');
		this.$table = `
			<table id="${this.tableId}" style="width: 100%;"${$strTableClasses}>
				<thead></thead>
				<tbody></tbody>
			</table>`;
		this.$processing = `
			<div class="dt-processing--outside" id="${this.tableId}_processing_outside">
				<div class="dt-processing">
					Подождите...
					<div>
						<div></div>
						<div></div>
						<div></div>
						<div></div>
					</div>
				</div>
			</div>`;
		this.$target.html([
			this.$table,
			this.$processing
		]);

		if (this.options.dataSource.length) {
			let dataCols = ((this.options.dataSource[0].hasOwnProperty('metadata')) ? this.options.dataSource[0].metadata : this.options.dataSource[0].cols);

			this.$tableHead = this.$target.find(`#${this.tableId} thead`);
			this.$tableBody = this.$target.find(`#${this.tableId} tbody`);

			this.generateTableHead(dataCols, this.options.complexCols);
			obSourceResult = this.generateTableBody(this.options.dataSource);
		}

		return obSourceResult;
	}

	defaultCallbackDrawCallback(settings) {
		let customCallbackDrawCallback = ($(`#${settings.sTableId}`).data('customCallbackDrawCallback') ?? null);

		if (customCallbackDrawCallback !== null && typeof customCallbackDrawCallback === "function") {
			// Use "w.props.drawCallback"
			customCallbackDrawCallback.apply(this, [settings]);
		} else {
			// Use custom drawCallback
			let pageScrollPos = (settings.oInstance.data('pageScrollPos') ?? null);

			if (pageScrollPos !== null) {
				setTimeout(function() {
					$(settings.nScrollBody).scrollTop(pageScrollPos);
					settings.oInstance.removeData(['pageScrollPos']);
				}, 0);
			}
		}

		let scrollYAuto = ($(settings.nTable).data('scrollYAuto') ?? null);

		if (scrollYAuto !== null && typeof scrollYAuto === "boolean" && scrollYAuto === true) {
			let $widgetBody = $(settings.nTableWrapper).closest('.va-widget-body--datatable');
			let $layoutRows = $(settings.nTableWrapper).children('.dt-layout-row');

			if ($layoutRows.length) {
				let height = 0;

				$layoutRows.each((idx, el) => {
					if ($(el).hasClass('dt-layout-table')) {
						height += $(settings.nScrollHead).outerHeight();
						height += $(settings.nScrollFoot).outerHeight();
					} else {
						height += $(el).outerHeight();
					}

					// Calculate margin between rows
					if (idx === 0) {
						height += parseInt($(el).css('margin-top'));
					} else {
						let mBefore = {
							cur: parseInt($($layoutRows[idx]).css('margin-top')),
							prev: parseInt($($layoutRows[idx - 1]).css('margin-bottom'))
						};

						mBefore.calc = (mBefore.prev > mBefore.cur) ? mBefore.prev : mBefore.cur;

						height += mBefore.calc;

						if (idx === $layoutRows.length - 1) {
							height += parseInt($(el).css('margin-bottom'));
						}
					}
				});

				if (height > 0) {
					$(settings.nScrollBody).css({
						'height': ($widgetBody.outerHeight() - height),
						'max-height': ($widgetBody.outerHeight() - height)
					});
				}
			}
		}
	}

	defaultCallbackInitComplete(settings, json) {
		// Hide processing
		$(settings.nTableWrapper).closest('.va-widget-body--datatable').addClass('dt-container--initialized');

		let customCallbackInitComplete = ($(`#${settings.sTableId}`).data('customCallbackInitComplete') ?? null);

		if (customCallbackInitComplete !== null && typeof customCallbackInitComplete === "function") {
			// Use "w.props.initComplete"
			return customCallbackInitComplete.apply(this, [settings, json]);
		}
	}

	defaultStartRowGroupRender(rows, group, level) {
		let rowsNodes = rows.nodes();
		let tableId = `#${rows.table().settings()[0].sTableId}`;
		let collapsedGroups = ($(tableId).data('collapsedGroups') ?? {});

		group = `${((typeof group === 'object' && group.hasOwnProperty('display')) ? group.display : group)}`;
		group = {
			name: `${group}`,
			collapsed: !!collapsedGroups[group],
			lengthColVisible: $(this.s.dt.header()).find('th, td').length
		};
		group.toggleIcon = `<i class="${(group.collapsed ? 'fa fa-chevron-down' : 'fa fa-chevron-right')}"></i>`;

		rowsNodes.each(function(row) {
			row.style.display = 'none';
			if (group.collapsed) {
				row.style.display = '';
			}
		});

		let customStartRowGroupRender = ($(tableId).data('customStartRowGroupRender') ?? null);

		if (customStartRowGroupRender !== null && typeof customStartRowGroupRender === "function") {
			// Use "w.props.rowGroup.startRender"
			return customStartRowGroupRender.apply(this, [rows, group, level]);
		} else {
			let rowGroupSticky = ($(tableId).data('rowGroupSticky') ?? false);
			let $result = $('<tr/>')
					.append(`<td colspan="${group.lengthColVisible}">${group.toggleIcon}&nbsp;${group.name}</td>`)
					.attr('data-name', group.name)
					.toggleClass('collapsed', group.collapsed);

			if (rowGroupSticky) {
				$result.css({
					'position': 'sticky',
					'top': '0'
				});
			}

			return $result;
		}
	}

	onRowGroupCollapse(e, table) {
		let tableId = `#${table.context[0].sTableId}`;
		let collapsedGroups = ($(tableId).data('collapsedGroups') ?? {});
		let name = $(e.currentTarget).data('name');

		collapsedGroups[name] = !collapsedGroups[name];
		table.draw(false);

		$(tableId).data('collapsedGroups', collapsedGroups);
	}

	render() {
		let tableSource = this.generateTable();
		let tableSettingBase = {
				destroy: true,
				autoWidth: false,
				ordering: {
					indicators: false,
					handler: false
				}
			};
		let tableSettingProps = {
			language: {
				url: '/admin/portal/assets/config/widget-datatables/i18n-ru.json'
			},
			layout: {
				topStart: [],
				topEnd: [],
				bottomStart: [],
				bottomEnd: []
			},
			lengthMenu: [-1],
			orderFixed: [],
			paging: false
		};

		if (this.options.tableSettings.dtLayoutUseCustom && (this.options.tableSettingsExtendJson.layout !== "")) {
			// Using the custom layout "layout"
			tableSettingProps.layout = this.options.tableSettingsExtendJson.layout;

			if (this.options.tableSettingsExtendJson.layoutProps.lengthMenu !== null) {
				tableSettingProps.lengthMenu = this.options.tableSettingsExtendJson.layoutProps.lengthMenu;
			}

			if (this.options.tableSettingsExtendJson.layoutProps.paging !== null) {
				tableSettingProps.paging = this.options.tableSettingsExtendJson.layoutProps.paging;
			}

			if (this.options.tableSettingsExtendJson.layoutProps.pageLength !== null) {
				tableSettingProps.pageLength = this.options.tableSettingsExtendJson.layoutProps.pageLength;
			}
		} else {
			// The button block "buttons"
			if (this.options.tableSettings.dtLayoutButtonsShow) {
				let arButtons = [];
				let objButtonsSetting = {
					'copy': this.options.tableSettings.dtLayoutButtonsCopy,
					'csv': this.options.tableSettings.dtLayoutButtonsCsv,
					'excel': this.options.tableSettings.dtLayoutButtonsExcel,
					'pdf': this.options.tableSettings.dtLayoutButtonsPdf,
					'print': this.options.tableSettings.dtLayoutButtonsPrint
				};

				for (let keyButton of Object.keys(objButtonsSetting)) {
					if (objButtonsSetting[keyButton]) {
						if (this.options.tableSettings.dtLayoutButtonsExportVisible || this.options.tableSettings.dtLayoutButtonsColvis) {
							arButtons.push({
								extend: `${keyButton}`,
								exportOptions: {
									columns: ':visible'
								}
							});
						} else {
							arButtons.push(`${keyButton}`);
						}
					}
				}

				if (this.options.tableSettings.dtLayoutButtonsGroupUse && (this.options.tableSettings.dtLayoutButtonsGroupText !== '')) {
					arButtons = [{
						extend: 'collection',
						text: `${this.options.tableSettings.dtLayoutButtonsGroupText}`,
						buttons: arButtons
					}];
				}

				if (this.options.tableSettings.dtLayoutButtonsColvis) {
					if (this.options.tableSettings.dtLayoutButtonsColvisRestore) {
						arButtons.push({
							extend: 'colvis',
							columns: 'th:not(.colvis-hidden)',
							postfixButtons: ['colvisRestore']
						});
					} else {
						arButtons.push({
							extend: 'colvis',
							columns: 'th:not(.colvis-hidden)'
						});
					}
				}

				if (this.options.tableSettings.dtLayoutButtonsClearFilters) {
					arButtons.push({
						text: `${this.options.tableSettings.dtLayoutButtonsClearFiltersText}`,
						className: `buttons-clear-filters btn--${((this.options.tableSettings.dtLayoutButtonsClearFiltersPrimary) ? 'primary' : 'secondary')}`,
						action: function(e) {
							let $table = (typeof e === "object" && e.hasOwnProperty('currentTarget') && Array.isArray(e.currentTarget.ariaControlsElements))
								? $(e.currentTarget.ariaControlsElements)
								: $(`#table-${w.general.renderTo}`);

							if ($table.length && $.fn.DataTable.isDataTable($table)) {
								let tableRenderer = $(`#${$table.attr('id').split('table-')[1]}`).data('DataTableRenderer') ?? {};
								let callbacks = tableRenderer.options.tableSettingsExtendJson.callbacks;

								/*
								 * Добавляем обработчик КЛИКа по кнопке очистки фильтров таблицы.
								 * МОЖНО ЗАМЕНИТЬ НА w.props.btnClearFiltersClick()
								 */
								if (callbacks.btnClearFiltersClick !== null && typeof callbacks.btnClearFiltersClick === "function") {
									callbacks.btnClearFiltersClick();
								}

								$table.DataTable().destroy();
								$table.DataTable(tableRenderer.tableOptions);
							}
						}
					});
				}

				tableSettingProps.layout.topStart.push({
					buttons: arButtons
				});
			}

			// Settings of the "pageLength" record selection and "paging" page navigation blocks
			if (this.options.tableSettings.dtLayoutPageLengthShow || this.options.tableSettings.dtLayoutPagingShow) {
				if (!this.options.tableSettings.dtLayoutPageLengthMenuAll && this.options.tableSettings.dtLayoutPageLengthMenu != "") {
					tableSettingProps.lengthMenu = this.options.tableSettings.dtLayoutPageLengthMenu.split(',').map(str => { return parseInt(str); });
					tableSettingProps.paging = true;
					tableSettingProps.pageLength = tableSettingProps.lengthMenu[0];
				}
			}

			// The block for selecting the number of "pageLength" records
			if (this.options.tableSettings.dtLayoutPageLengthShow) {
				tableSettingProps.layout.topStart.push('pageLength');
			}

			// The search block "search"
			if (this.options.tableSettings.dtLayoutSearchShow) {
				tableSettingProps.layout.topEnd.push('search');
			}

			// The block of information on the displayed data "info"
			if (this.options.tableSettings.dtLayoutInfoShow) {
				tableSettingProps.layout.bottomStart.push('info');
			}

			if (this.options.tableSettings.dtLayoutCollapseMargin) {
				this.$target.addClass('va-widget-body--datatable-layout-collapse-margin');
			}

			if (this.options.tableSettings.dtLayoutTopStartTitleUse && this.options.tableSettings.dtLayoutTopStartTitleText !== '') {
				tableSettingProps.layout.topStart.unshift({
					div: {
						className: 'dt-layout-start-title',
						text: `${this.options.tableSettings.dtLayoutTopStartTitleText}`
					}
				});
			}

			// The page navigation block "paging"
			if (this.options.tableSettings.dtLayoutPagingShow) {
				tableSettingProps.layout.bottomEnd.push({
					paging: {
						boundaryNumbers: this.options.tableSettings.dtLayoutPagingBoundaryNumbers,
						buttons: this.options.tableSettings.dtLayoutPagingButtons,
						firstLast: this.options.tableSettings.dtLayoutPagingFirstLast,
						numbers: this.options.tableSettings.dtLayoutPagingNumbers,
						previousNext: this.options.tableSettings.dtLayoutPagingPreviousNext,
					}
				});
			}
		}

		// Table block
		if (this.options.tableSettingsExtendJson.columnControl !== null) {
			tableSettingProps.columnControl = this.options.tableSettingsExtendJson.columnControl;
		} else {
			if (this.options.tableSettings.dtTableOrdering) {
				if (this.options.complexCols.length) {
					if (this.options.tableSettings.dtTableSearchList) {
						tableSettingProps.columnControl = {
							target: (this.options.complexCols.length - 1),
							content: ['order', ['searchList']]
						};
					} else {
						tableSettingProps.columnControl = {
							target: (this.options.complexCols.length - 1),
							content: ['order']
						};
					}
				} else {
					if (this.options.tableSettings.dtTableSearchList) {
						tableSettingProps.columnControl = ['order', ['searchList']];
					} else {
						tableSettingProps.columnControl = ['order'];
					}
				}
			}
		}

		if (this.options.tableSettings.dtTableSelect) {
			tableSettingProps.select = true;
		}

		if (this.options.tableSettings.dtTableColReorder) {
			if (this.options.tableSettings.dtTableColReorderColumns !== '') {
				tableSettingProps.colReorder = {
					columns: `${this.options.tableSettings.dtTableColReorderColumns}`
				};
			} else {
				tableSettingProps.colReorder = true;
			}
		}

		if (this.options.tableSettings.dtTableStateSave) {
			tableSettingProps.stateSave = true;
		}

		if (this.options.tableSettings.dtTableScrollX) {
			tableSettingProps.scrollX = true;
		}

		if (this.options.tableSettings.dtTableScrollY) {
			tableSettingProps.scrollY = parseInt(this.options.tableSettings.dtTableScrollYValue);

			if (this.options.tableSettings.dtTableScrollYAuto) {
				$(`#${this.tableId}`).data('scrollYAuto', true);
			}
		}

		if (this.options.tableSettings.dtTableScrollCollapse) {
			tableSettingProps.scrollCollapse = true;
		}

		if (this.options.tableSettings.dtTableFixedColumns) {
			tableSettingProps.fixedColumns = {
				start: parseInt(this.options.tableSettings.dtTableFixedColumnsStart),
				end: parseInt(this.options.tableSettings.dtTableFixedColumnsEnd)
			};
		}

		if (this.options.tableSettings.dtTableRowGroup) {
			tableSettingProps.orderFixed.push([
				parseInt(this.options.tableSettings.dtTableRowGroupDataSrc),
				`${((this.options.tableSettings.dtTableRowGroupSortAsc) ? 'asc' : 'desc')}`
			]);

			tableSettingProps.rowGroup = {
				startRender: null,
				endRender: null,
				dataSrc: parseInt(this.options.tableSettings.dtTableRowGroupDataSrc)
			};

			if (this.options.tableSettings.dtTableRowGroupCollapsed) {
				let _that = this;

				$(`#${this.tableId}`).data('collapsedGroups', {});
				$(`#${this.tableId}`).data('rowGroupSticky', this.options.tableSettings.dtTableRowGroupSticky);

				tableSettingProps.rowGroup.startRender = this.defaultStartRowGroupRender;

				$(`#${this.tableId} tbody`).off('click', 'tr.dtrg-start').on('click', 'tr.dtrg-start', function(e) {
					if (typeof _that.onRowGroupCollapse === "function") _that.onRowGroupCollapse(e, table);
				});

				tableSettingProps.preDrawCallback = function(settings) {
					settings.oInstance.data('pageScrollPos', $(settings.nScrollBody).scrollTop());
				};

				tableSettingProps.drawCallback = function(settings) {
					let pageScrollPos = (settings.oInstance.data('pageScrollPos') ?? null);

					if (pageScrollPos !== null) {
						setTimeout(function() {
							$(settings.nScrollBody).scrollTop(pageScrollPos);
							settings.oInstance.removeData(['pageScrollPos']);
						}, 0);
					}
				};
			}

			if (Object.keys(this.options.tableSettingsExtendJson.rowGroup).length) {
				if (this.options.tableSettingsExtendJson.rowGroup.hasOwnProperty('startRender')) {
					if (this.options.tableSettings.dtTableRowGroupCollapsed) {
						$(`#${this.tableId}`).data('customStartRowGroupRender', this.options.tableSettingsExtendJson.rowGroup.startRender);
					} else {
						tableSettingProps.rowGroup.startRender = this.options.tableSettingsExtendJson.rowGroup.startRender;
					}
				}

				if (this.options.tableSettingsExtendJson.rowGroup.hasOwnProperty('endRender')) {
					tableSettingProps.rowGroup.endRender = this.options.tableSettingsExtendJson.rowGroup.endRender;
				}
			}
		}

		if (this.options.tableSettingsExtendJson.columns.length) {
			this.options.tableSettingsExtendJson.columns.forEach((col, idx) => {
				if (typeof col === "object") {
					Object.keys(col).forEach(key => {
						if (key !== 'data' && key !== 'mData') {
							tableSource.columns[idx][`${key}`] = col[`${key}`];
						}
					});
				}
			});
		}

		if (this.options.tableSettingsExtendJson.columnDefs.length) {
			tableSettingProps.columnDefs = this.options.tableSettingsExtendJson.columnDefs;
		}

		if (this.options.tableSettingsExtendJson.order.length) {
			tableSettingProps.order = this.options.tableSettingsExtendJson.order;
		}

		if (this.options.tableSettingsExtendJson.rowsGroup.length) {
			tableSettingProps.rowsGroup = this.options.tableSettingsExtendJson.rowsGroup;
		}

		if (this.options.tableSettings.dtThemeIsDefaultDatatable) {
			$(this.$target).closest('.va-widget').attr('data-widget-theme', 'custom');
		} else {
			$(this.$target).closest('.va-widget').attr('data-widget-theme', ((this.options.tableSettings.dtThemeIsDefaultDark) ? 'dark' : 'light'));
		}

		if (this.options.tableSettingsExtendJson.callbacks.rowCallback !== null && typeof this.options.tableSettingsExtendJson.callbacks.rowCallback === "function") {
			tableSettingProps.rowCallback = this.options.tableSettingsExtendJson.callbacks.rowCallback;
		}

		if (this.options.tableSettingsExtendJson.callbacks.preDrawCallback !== null && typeof this.options.tableSettingsExtendJson.callbacks.preDrawCallback === "function") {
			tableSettingProps.preDrawCallback = this.options.tableSettingsExtendJson.callbacks.preDrawCallback;
		}

		if (this.options.tableSettingsExtendJson.callbacks.drawCallback !== null && typeof this.options.tableSettingsExtendJson.callbacks.drawCallback === "function") {
			$(`#${this.tableId}`).data('customCallbackDrawCallback', this.options.tableSettingsExtendJson.callbacks.drawCallback);
		}

		if (this.options.tableSettingsExtendJson.callbacks.initComplete !== null && typeof this.options.tableSettingsExtendJson.callbacks.initComplete === "function") {
			$(`#${this.tableId}`).data('customCallbackInitComplete', this.options.tableSettingsExtendJson.callbacks.initComplete);
		}

		if (this.options.tableSettingsExtendJson.callbacks.createdRow !== null && typeof this.options.tableSettingsExtendJson.callbacks.createdRow === "function") {
			tableSettingProps.createdRow = this.options.tableSettingsExtendJson.callbacks.createdRow;
		}

		// Define the necessary callbacks
		tableSettingProps.drawCallback = this.defaultCallbackDrawCallback;
		tableSettingProps.initComplete = this.defaultCallbackInitComplete;

		this.tableOptions = {
			...tableSource,
			...tableSettingBase,
			...tableSettingProps
		};

		let table = $(`#${this.tableId}`).DataTable(this.tableOptions);
	}

	destroy() {
		$(`#${this.tableId}`).DataTable().destroy();
	}

	update() {
		$(`#${this.tableId}`).DataTable().draw(false);
	}
}

(function($){
	$.fn.dataTableRender = function(action, props) {
		if (typeof $.fn.dataTable === "function") {
			let tableId = "table-";

			if (typeof props !== "undefined" && props.hasOwnProperty('general') && props.general.hasOwnProperty('general')) {
				tableId += props.general.renderTo;
			} else {
				tableId += this.attr('id');
			}

			if ($.fn.DataTable.isDataTable(`#${tableId}`)) {
				let el = $(this).data('DataTableRenderer');

				if (action === "update") el.update();
				if (action === "destroy") {
					el.destroy();
					$(this).removeData(['DataTableRenderer', 'ExtendedJson']);
				}
			} else if (!action || action === "create") {
				let elNew = new DataTableRenderer($(this), props);

				$(this).data({
					'DataTableRenderer': elNew,
					'ExtendedJson': (props.widgetExtendedJson ?? {})
				});
			}
		}

		return;
	}

	$(document).off('mouseup', '.dt-container [aria-haspopup="dialog"]').on('mouseup', '.dt-container [aria-haspopup="dialog"]', function() {
		if ($(this).attr('aria-expanded') !== 'true') {
			let _that = $(this);

			_that.closest('div.dt-container').prepend('<div class="dt-backdrop" />');

			setTimeout(function() {
				let $dialog = _that.closest('div.dt-container').find('[role="dialog"]');

				if ($dialog.length) {
					$dialog.each(function() {
						let dialogHeight = $(this).get(0).offsetHeight;
						let buttonHeight = _that.get(0).offsetHeight;

						if ((parseInt($(this).offset().top) + dialogHeight + 20) > parseInt($('.va-sheet-container').get(0).offsetHeight)) {
							$(this).css({
								'top': (parseInt($(this).css('top')) - (dialogHeight + buttonHeight + 10)) + 'px'
							});
						}
					});
				}
			}, 0);
		}
	}).off('click', '.dt-container .dt-backdrop').on('click', '.dt-container .dt-backdrop', function() {
		$(this).remove();
	});
}(jQuery));
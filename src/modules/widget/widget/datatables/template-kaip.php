<?
	$modulePath = "widget/widget/datatables";
	include "modules/includes.php";
?>
<? if (isset($widgetData_kaip) && count($widgetData_kaip) > 0): ?>
	<script type="text/javascript">
		(function($){
			let w = <?= json_encode($widgetData_kaip[0]->w); ?>;
			let arData = <?= json_encode($widgetData_kaip[0]->data); ?>;

			w.data.complexCols = <?= json_encode($widgetData_kaip[0]->complexCols); ?>;
			w.props = <?= json_encode($widgetData_kaip[0]->tableSettings); ?>;
			w.props.dtTableCellBorder = true;
			w.props.dtTableStripe = true;
			w.props.columns = [
				{ footer: 'Государственная программа' }, { footer: 'Наименование' }, { footer: null }, { footer: null }, 
				{ footer: null }, { footer: null }, { footer: null }, { footer: null }, { footer: null },
				{ footer: null }, { footer: null }, { footer: null }, { footer: null }, { footer: null }, 
				{ footer: null }, { footer: null }, { footer: null }, { footer: null }, { footer: null }, 
				{ footer: null }, { footer: null }, { footer: null }, { footer: null }, { footer: null }, 
				{ footer: null }, { footer: null }, { footer: null }, { footer: null }, { footer: null }, 
				{ footer: null }, { footer: null }, { footer: null }, { footer: null }, { footer: null }, 
				{ footer: null }, { footer: null }, { footer: null }, { footer: null }, { footer: null }, 
				{ footer: null }, { footer: null }, { footer: null }, { footer: null }, { footer: null }, 
				{ footer: null }, { footer: null }, { footer: null }, { footer: null }, { footer: null }
			];

			w.props.initComplete = function(settings, json) {
				console.log('- w.props.initComplete {} =', {
					this: this,
					settings: settings,
					json: json
				});
			};

			w.props.btnClearFiltersClick = function() {
				console.log('-- btnClearFiltersClick --');
			}

			$(`#${w.general.renderTo}`).dataTableRender(
				'create', {
					complexCols: (w.data.complexCols ?? []),
					data: arData,
					general: w.general,
					tableSettings: w.props,
					widgetExtendedJson: (w.props.widgetExtendedJson ?? {})
				}
			);
		}(jQuery));
	</script>
<? endif; ?>

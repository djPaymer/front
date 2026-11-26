<?
	$modulePath = "widget/widget/leaflet";
	include "modules/includes.php";
?>
<? if (isset($widgetLeafletData) && count($widgetLeafletData) > 0): ?>
	<script type="text/javascript">
		(function($){
			let w = <?= json_encode($widgetLeafletData["w"][0]); ?>;

			w.general.renderTo = '7ng0xtewjlvv73dme0fxwfz90xwzqpvq';
			w.data.primaryData.items = <?= json_encode($widgetLeafletData["data"]); ?>;
			w.data.primaryData.items.lastItem = w.data.primaryData.items[w.data.primaryData.items.length - 1];

			w.props = {
				view: {
					lat: 65.6,
					lon: 93.6,
					zoom: 4.48
				},
				zoom: {
					min: 4.48,
					max: 15
				},
				markers: {
					showMarker: true,
					showPopup: true,
					columnIndex: { lat: 0, lon: 1, },
					popupContent: (row) => {
						return `
							<p><strong>${row.values[2]}</strong></p>
							${(((row.values[9] ?? '') !== '') ? `<span>${row.values[9]}</span>` : '')}
						`;
					}
				}
			};

			w.geoJSON = {
				urls: {
					krasnoyarsk: {
						path: '/admin/portal/assets/config/geojson/GEOJSON_Kras.geojson',
						style: {
							fillColor: 'var(--dashboard-theme-widget-first)',
							fillOpacity: 0.8,
							color: 'transparent',
							weight: 0,
							opacity: 0
						}
					},
					moBorder: '/admin/portal/assets/config/geojson/GEOJSON_MO_border.geojson'
				}
			};

			document.lib.renderLeaflet({
				options: w
			});
		}(jQuery));
	</script>
<? endif; ?>
<? if (isset($widgetData)): ?>
	<?
		$strWidgetAttr = "";
		$strBodyAttr = "";
		$strWidgetStyle = "";
		$strBodyStyle = "";

		if (!empty($widgetData["widgetAttr"]) || !empty($widgetData["bodyAttr"])) {
			if (!function_exists('convertAttrs')) {
				function convertAttrs($arr) {
					return "data-" . $arr[0] . "=\"" . ((is_array($arr[1])) ? htmlspecialchars(json_encode($arr[1])) : $arr[1]) . "\"";
				}
			}

			$strWidgetAttr = ((!empty($widgetData["widgetAttr"])) ? (" " . implode(" ", array_map("convertAttrs", $widgetData["widgetAttr"]))) : "");
			$strBodyAttr = ((!empty($widgetData["bodyAttr"])) ? (" " . implode(" ", array_map("convertAttrs", $widgetData["bodyAttr"]))) : "");
		}

		if (!empty($widgetData["widgetStyle"]) || !empty($widgetData["bodyStyle"])) {
			if (!function_exists('convertStyles')) {
				function convertStyles($arr) {
					return "" . $arr[0] . ": " . ((is_array($arr[1])) ? htmlspecialchars(json_encode($arr[1])) : $arr[1]) . ";";
				}
			}

			$strWidgetStyle = ((!empty($widgetData["widgetStyle"])) ? " style=\"" . (" " . implode(" ", array_map("convertStyles", $widgetData["widgetStyle"]))) : "") . "\"";
			$strBodyStyle = ((!empty($widgetData["bodyStyle"])) ? " style=\"" . (" " . implode(" ", array_map("convertStyles", $widgetData["bodyStyle"]))) : "") . "\"";
		}
	?>
	<div class="va-widget va-widget--isolation<?= ((!empty($widgetData["widgetClass"])) ? " {$widgetData["widgetClass"]}" : ""); ?>"<?= ((!empty($widgetData["widgetId"])) ? " id=\"{$widgetData["widgetId"]}\"" : ""); ?> data-dashboard-theme="light"<?= $strWidgetAttr; ?><?= $strWidgetStyle; ?>>
		<div class="va-widget-header-container"<?= (($widgetData["headerContainer"]["visible"] !== true) ? " style=\"display: none;\"" : ""); ?>>
			<a class="va-widget-header" target="_parent"><?= $widgetData["headerContainer"]["title"]; ?></a>
		</div>
		<div class="va-widget-body-container"<?= ((!empty($widgetData["bodyContainer"]["zIndex"])) ? " style=\"z-index: " . $widgetData["bodyContainer"]["zIndex"] . "\"" : ""); ?>>
			<div class="va-widget-body<?= ((!empty($widgetData["bodyClass"])) ? " {$widgetData["bodyClass"]}" : ""); ?>"<?= ((!empty($widgetData["bodyId"])) ? " id=\"{$widgetData["bodyId"]}\"" : ""); ?><?= $strBodyAttr; ?><?= $strBodyStyle; ?>>
				<? if (!empty($widgetData["bodyContainer"]["includePath"])) {
					include $widgetData["bodyContainer"]["includePath"];
				} ?>
			</div>
		</div>
	</div>
<? endif; ?>

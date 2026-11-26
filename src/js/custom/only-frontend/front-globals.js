"use strict";

var isWindowLoaded = false, isDocumentReady = false,
	resizeHandlers = [], resizeTimeout;

function resizeDelay() {
	if (resizeHandlers.length === 0) return;
	clearTimeout(resizeTimeout);
	resizeTimeout = setTimeout(function() {
		for (var i = 0; i < resizeHandlers.length; i++) {
			if (typeof resizeHandlers[i] === "function") {
				resizeHandlers[i].call();
			}
		}
	}, 150);
}

$(window).on('resize', resizeDelay)
.on('load', function() {
	isWindowLoaded = true;
});

$(document).ready(function() {
	isDocumentReady = true;
});
<?
	$modulePath = "widget/class";
	include "modules/includes.php";
?>
<? if (isset($widgetsProgressData) && count($widgetsProgressData) > 0): ?>
	<nav class="nav flex-column">
		<? foreach ($widgetsProgressData as $itemWidget): ?>
			<? if (array_key_exists("disabled", $itemWidget) && $itemWidget["disabled"] == true): ?>
				<a class="nav-link disabled" href="#">
					<?= $itemWidget["name"]; ?>
				</a>
			<? else: ?>
				<a class="nav-link" href="#class-<?= $itemWidget["code"]; ?>">
					<?= $itemWidget["name"]; ?>
				</a>
			<? endif; ?>
		<? endforeach; ?>
	</nav>

	<script type="text/javascript">
		function updateSidenavOffset() {
			$('.va-widget.va-widget--sidenav').css({
				'top': ($('.va-widget.va-widget--header').get(0).offsetHeight + 20) + 'px'
			});
		};

		document.addEventListener("DOMContentLoaded", () => {
			$(document).on('click', '.va-widget.va-widget--sidenav a[href^="#"]', function(e) {
				e.preventDefault();

				var $dashboardHeader = $('.va-widget.va-widget--header'),
					targetOffsetTop = $($(e.currentTarget).attr('href')).offset().top;

				window.scrollTo({
					top: (targetOffsetTop - ($dashboardHeader.get(0).offsetHeight + 20)),
					behavior: "smooth"
				});
			});

			updateSidenavOffset();
			resizeHandlers.push(updateSidenavOffset);
		});
	</script>
<? endif; ?>

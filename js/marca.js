// Comportamento mínimo do demo (substitui o custom.js do template, que dependia
// de plugins que esta página não usa).
(function ($) {
	"use strict";

	function marcarScroll() {
		if ($(window).scrollTop() > 80) {
			$(".wsmainfull").addClass("scroll");
		} else {
			$(".wsmainfull").removeClass("scroll");
		}
	}
	$(window).on("scroll", marcarScroll);
	marcarScroll();

	// Rolagem suave para as âncoras internas, descontando o menu fixo.
	$('a[href^="#"]').on("click", function (e) {
		var alvo = $(this.getAttribute("href"));
		if (!alvo.length) return;
		e.preventDefault();
		$("html, body").stop().animate({ scrollTop: alvo.offset().top - 70 }, 600);
		// Fecha o menu no celular depois de escolher uma seção.
		if ($("body").hasClass("wsactive")) {
			$("#wsnavtoggle").trigger("click");
		}
	});
})(jQuery);

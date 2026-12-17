/* O Menu de Natal — Interacção mínima e leve (<1.5 KB) */
(function () {
  "use strict";

  // 1. Acordeão FAQ: mantém apenas uma pergunta aberta de cada vez para leitura limpa
  var faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item && other.open) {
          other.open = false;
        }
      });
    });
  });

  // 2. Barra fixa discreta no telemóvel: surge após passar o Hero e oculta-se junto ao CTA final
  var stickyBar = document.getElementById("mobile-sticky-cta");
  var heroSection = document.getElementById("inicio");
  var finalCta = document.getElementById("cta-final");

  if (stickyBar && heroSection && "IntersectionObserver" in window) {
    var heroVisible = true;
    var finalVisible = false;

    var updateBar = function () {
      if (!heroVisible && !finalVisible) {
        stickyBar.classList.add("is-visible");
        stickyBar.setAttribute("aria-hidden", "false");
      } else {
        stickyBar.classList.remove("is-visible");
        stickyBar.setAttribute("aria-hidden", "true");
      }
    };

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.target === heroSection) {
            heroVisible = entry.isIntersecting;
          } else if (entry.target === finalCta) {
            finalVisible = entry.isIntersecting;
          }
        });
        updateBar();
      },
      { threshold: 0.12 }
    );

    observer.observe(heroSection);
    if (finalCta) observer.observe(finalCta);
  } else if (stickyBar) {
    // Fallback simples para navegadores muito antigos
    stickyBar.classList.add("is-visible");
    stickyBar.setAttribute("aria-hidden", "false");
  }

  // 3. Meta Pixel: rastrear cliques nos botões e links de WhatsApp com o evento padrão Contact
  document.addEventListener("click", function (event) {
    var target = event.target;
    var link = target && target.closest
      ? target.closest('a[href*="wa.me/"], a[href*="api.whatsapp.com"]')
      : null;
    if (!link) return;

    if (typeof window.fbq === "function") {
      try {
        window.fbq("track", "Contact");
      } catch (err) {
        // Ignora silenciosamente caso o pixel esteja indisponível ou bloqueado
      }
    }
  });
})();

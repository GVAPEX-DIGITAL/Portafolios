/* =====================================================
   GV APEX DIGITAL — FUNCIONES E INTERACCIONES
   ===================================================== */

"use strict";

/*
  CONFIGURACIÓN PRINCIPAL

  Cambie whatsappNumber por su número real.
  Guatemala: 502 + número de teléfono.
  Honduras: 504 + número de teléfono.

  Escriba únicamente números, sin +, espacios ni guiones.
*/

const GVAPEX_CONFIG = {
  whatsappNumber: "32904135",
  businessName: "GV APEX DIGITAL"
};

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initScrollProgress();
  initRevealAnimations();
  initWhatsAppLinks();
  initCurrentYear();
  initFaq();
});

/* -----------------------------------------------------
   1. MENÚ MÓVIL
   ----------------------------------------------------- */

function initMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (!menuToggle || !navLinks) return;

  function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú" : "Abrir menú"
    );
  });

  // Cerrar el menú al seleccionar una sección.
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  // Cerrar el menú con Escape.
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // Cerrar el menú si se cambia a una pantalla grande.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) {
      closeMenu();
    }
  });
}

/* -----------------------------------------------------
   2. BARRA DE PROGRESO DE LECTURA
   ----------------------------------------------------- */

function initScrollProgress() {
  const progress = document.getElementById("scrollProgress");

  if (!progress) return;

  let ticking = false;

  function updateProgress() {
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const scrollPosition =
      window.scrollY || document.documentElement.scrollTop;

    const percentage = scrollableHeight > 0
      ? (scrollPosition / scrollableHeight) * 100
      : 0;

    progress.style.width =
      `${Math.min(100, Math.max(0, percentage))}%`;

    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateProgress);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener("resize", updateProgress);

  updateProgress();
}

/* -----------------------------------------------------
   3. ANIMACIONES AL DESPLAZARSE
   ----------------------------------------------------- */

function initRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");

  if (!elements.length) return;

  // Compatibilidad con navegadores sin IntersectionObserver.
  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => {
      element.classList.add("visible");
    });
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.10,
    rootMargin: "0px 0px -30px 0px"
  });

  elements.forEach((element, index) => {
    // Pequeña variación en la aparición de tarjetas consecutivas.
    if (element.matches(
      ".service-card, .project-card, .process-step"
    )) {
      element.style.transitionDelay =
        `${(index % 4) * 70}ms`;
    }

    observer.observe(element);
  });
}

/* -----------------------------------------------------
   4. CONTACTO POR WHATSAPP
   ----------------------------------------------------- */

function initWhatsAppLinks() {
  const links = document.querySelectorAll(".whatsapp-link");

  if (!links.length) return;

  links.forEach(link => {
    link.addEventListener("click", event => {
      const phone = GVAPEX_CONFIG.whatsappNumber;

      // Evitar abrir un número de ejemplo por accidente.
      if (!isValidWhatsAppNumber(phone)) {
        event.preventDefault();

        alert(
          "Antes de utilizar WhatsApp, abra script.js " +
          "y configure GVAPEX_CONFIG.whatsappNumber con su " +
          "número real, incluido el código de país."
        );

        return;
      }

      const message =
        link.dataset.message ||
        "Hola, GV APEX DIGITAL. Quiero información sobre sus servicios.";

      const encodedMessage = encodeURIComponent(message);

      const whatsappURL =
        `https://wa.me/${phone}?text=${encodedMessage}`;

      // Permite abrir el chat en WhatsApp o WhatsApp Web.
      event.preventDefault();
      window.location.href = whatsappURL;
    });
  });
}

function isValidWhatsAppNumber(phone) {
  /*
    El número debe contener entre 8 y 15 dígitos.
    Se rechaza expresamente el número de ejemplo.
  */

  if (typeof phone !== "string") return false;

  if (phone === "50200000000") return false;

  if (!/^[1-9]\d{7,14}$/.test(phone)) return false;

  // Rechaza números formados únicamente por el mismo dígito.
  if (/^(\d)+$/.test(phone)) return false;

  return true;
}

/* -----------------------------------------------------
   5. AÑO AUTOMÁTICO DEL PIE DE PÁGINA
   ----------------------------------------------------- */

function initCurrentYear() {
  const yearElement = document.getElementById("currentYear");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

/* -----------------------------------------------------
   6. PREGUNTAS FRECUENTES
   ----------------------------------------------------- */

function initFaq() {
  const faqItems = document.querySelectorAll(".faq-item");

  if (!faqItems.length) return;

  // Mantener una sola respuesta abierta a la vez.
  faqItems.forEach(item => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;

      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.open) {
          otherItem.open = false;
        }
      });
    });
  });
}

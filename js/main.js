/**
 * main.js — Punto de entrada. Orquesta el render y la interactividad.
 *
 * Responsabilidades:
 *   1. Inyectar las secciones dinámicas (destinos, paquetes, etc.).
 *   2. Menú móvil (hamburguesa) accesible.
 *   3. Header con sombra al hacer scroll.
 *   4. Cierre del menú al navegar y año dinámico del footer.
 *   5. Mejora progresiva del formulario (feedback de envío).
 */

import { destinos, paquetes, beneficios, testimonios } from "./data.js";
import {
  destinoCard,
  beneficioItem,
  testimonioCard,
  paqueteTab,
  paquetePanel,
} from "./render.js";

/** Helper DRY: pinta un array dentro de un contenedor usando una plantilla. */
const mount = (selector, items, template) => {
  const el = document.querySelector(selector);
  if (el) el.innerHTML = items.map(template).join("");
};

// 1) Render de las secciones
mount("#destinosGrid", destinos, destinoCard);
mount("#beneficiosGrid", beneficios, beneficioItem);
mount("#testimoniosGrid", testimonios, testimonioCard);

// 1b) Paquetes en pestañas (cada paquete en su propia pestaña, sin scroll).
mount("#paquetesTabs", paquetes, paqueteTab);
mount("#paquetesPanels", paquetes, paquetePanel);

const tabsNav = document.getElementById("paquetesTabs");
if (tabsNav) {
  const tabs = [...tabsNav.querySelectorAll(".tab")];
  const panels = [...document.querySelectorAll("#paquetesPanels .tab-panel")];

  const activar = (i) => {
    tabs.forEach((t, idx) => {
      const activo = idx === i;
      t.classList.toggle("tab--active", activo);
      t.setAttribute("aria-selected", String(activo));
      t.tabIndex = activo ? 0 : -1;
    });
    panels.forEach((p, idx) => {
      const activo = idx === i;
      p.classList.toggle("tab-panel--active", activo);
      p.hidden = !activo;
    });
  };

  // Clic en una pestaña
  tabsNav.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab");
    if (btn) activar(Number(btn.dataset.tab));
  });

  // Navegación con flechas del teclado (accesibilidad)
  tabsNav.addEventListener("keydown", (e) => {
    const actual = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
    let destino = null;
    if (e.key === "ArrowRight") destino = (actual + 1) % tabs.length;
    else if (e.key === "ArrowLeft") destino = (actual - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") destino = 0;
    else if (e.key === "End") destino = tabs.length - 1;
    if (destino !== null) {
      e.preventDefault();
      activar(destino);
      tabs[destino].focus();
    }
  });
}

// 2) Menú móvil
const navToggle = document.getElementById("navToggle");
const primaryNav = document.getElementById("primaryNav");

const closeNav = () => {
  primaryNav.classList.remove("nav--open");
  navToggle.classList.remove("is-active");
  navToggle.setAttribute("aria-expanded", "false");
};

navToggle?.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("nav--open");
  navToggle.classList.toggle("is-active", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

// Cerrar el menú al hacer clic en un enlace (UX móvil)
primaryNav?.addEventListener("click", (e) => {
  if (e.target.matches("a")) closeNav();
});

// 3) Sombra del header al hacer scroll
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("site-header--scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// 4) Año dinámico en el footer
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// 5) Mejora progresiva del formulario.
//    - En Netlify, el formulario se envía y captura automáticamente (data-netlify="true").
//    - Aquí solo damos feedback visual. Si NO estás en Netlify (p. ej. abriendo el
//      archivo localmente o en Vercel sin backend), interceptamos el envío para
//      mostrar un mensaje en lugar de recargar a una página 404.
const form = document.getElementById("quoteForm");
const status = document.getElementById("formStatus");

const isNetlify = /netlify\.app$/.test(location.hostname) || location.hostname.endsWith(".netlify.app");

form?.addEventListener("submit", (e) => {
  // Validación nativa de HTML5 ya cubre los campos required.
  if (!isNetlify) {
    // Entorno sin backend de formularios: evitamos el POST y avisamos.
    e.preventDefault();
    status.textContent =
      "¡Gracias! En el sitio publicado en Netlify este formulario se envía solo. " +
      "Mientras tanto, escríbenos a hola@americaviva.travel o por WhatsApp.";
    status.classList.add("form__status--ok");
    form.reset();
  }
  // En Netlify dejamos que el POST siga su curso normal.
});

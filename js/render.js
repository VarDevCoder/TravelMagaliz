/**
 * render.js — Funciones puras que transforman datos en HTML (DRY).
 *
 * Cada función recibe un objeto del array correspondiente de data.js
 * y devuelve un string de HTML. Mantener aquí TODO el marcado repetitivo
 * evita duplicación y centraliza el diseño de cada componente.
 */

const fmtPrecio = (n) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

const estrellas = (n) => "★".repeat(n) + "☆".repeat(5 - n);

export const destinoCard = (d) => `
  <article class="card">
    <div class="card__media">
      <img src="${d.img}" alt="${d.titulo}, ${d.pais}" loading="lazy" />
      <span class="card__tag">${d.etiqueta}</span>
    </div>
    <div class="card__body">
      <p class="card__country">${d.pais} · ${d.duracion}</p>
      <h3 class="card__title">${d.titulo}</h3>
      <p class="card__text">${d.descripcion}</p>
    </div>
    <div class="card__footer">
      <span class="card__price">Desde <strong>${fmtPrecio(d.precioDesde)}</strong></span>
      <a href="#contacto" class="btn btn--sm btn--primary">Cotizar</a>
    </div>
  </article>
`;

export const paqueteCard = (p) => `
  <article class="package ${p.destacado ? "package--featured" : ""}">
    <div class="package__media">
      <img src="${p.img}" alt="${p.nombre}" loading="lazy" />
      ${p.destacado ? '<span class="package__ribbon">Recomendado</span>' : ""}
    </div>
    <div class="package__body">
      <h3 class="package__title">${p.nombre}</h3>
      <p class="package__route">${p.ruta}</p>
      <p class="package__duration"><svg class="package__duration-icon" aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"></rect><path d="M16 2v4M8 2v4M3 10h18"></path></svg> ${p.duracion}</p>
      <ul class="package__includes">
        ${p.incluye.map((i) => `<li>${i}</li>`).join("")}
      </ul>
      <div class="package__footer">
        <span class="card__price">Desde <strong>${fmtPrecio(p.precioDesde)}</strong></span>
        <a href="#contacto" class="btn btn--sm btn--primary">Reservar</a>
      </div>
    </div>
  </article>
`;

/**
 * Pestañas de paquetes. `paqueteTab` pinta el botón de la pestaña y
 * `paquetePanel` el panel con la tarjeta (reutiliza paqueteCard, DRY).
 * El primer paquete (índice 0) queda activo por defecto.
 */
export const paqueteTab = (p, i) => `
  <button class="tab ${i === 0 ? "tab--active" : ""}" role="tab" type="button"
          id="tab-${i}" aria-controls="panel-${i}" aria-selected="${i === 0}"
          tabindex="${i === 0 ? "0" : "-1"}" data-tab="${i}">
    ${p.nombre}
  </button>
`;

export const paquetePanel = (p, i) => `
  <div class="tab-panel ${i === 0 ? "tab-panel--active" : ""}" role="tabpanel"
       id="panel-${i}" aria-labelledby="tab-${i}" ${i === 0 ? "" : "hidden"}>
    ${paqueteCard(p)}
  </div>
`;

export const beneficioItem = (b) => `
  <div class="benefit">
    <span class="benefit__icon" aria-hidden="true">${b.icono}</span>
    <h3 class="benefit__title">${b.titulo}</h3>
    <p class="benefit__text">${b.texto}</p>
  </div>
`;

export const testimonioCard = (t) => `
  <figure class="testimonial">
    <div class="testimonial__stars" aria-label="${t.estrellas} de 5 estrellas">${estrellas(t.estrellas)}</div>
    <blockquote class="testimonial__text">“${t.texto}”</blockquote>
    <figcaption class="testimonial__author">
      <img src="${t.avatar}" alt="" class="testimonial__avatar" loading="lazy" />
      <span>
        <strong>${t.nombre}</strong><br />
        <small>${t.viaje}</small>
      </span>
    </figcaption>
  </figure>
`;

# América Viva Travel

Sitio web profesional, responsive y listo para producción para una **agencia de viajes especializada en Latinoamérica**. Incluye destinos destacados (Machu Picchu, Patagonia, Cartagena, Cancún, Río de Janeiro, Costa Rica), paquetes/circuitos, sección "Por qué elegirnos", testimonios y un formulario de cotización.

---

## ✨ Características

- **100% estático** (HTML5 + CSS3 + JavaScript vanilla con módulos ES). **Sin build step** → se despliega tal cual.
- **Mobile-first** y totalmente responsive.
- **Código DRY y limpio**: todo el contenido vive en un único archivo de datos (`js/data.js`) y se pinta con plantillas reutilizables (`js/render.js`).
- **Variables CSS** para colores, espaciado y tipografía (fácil de re-tematizar).
- **Accesible**: navegación por teclado, `aria-*`, foco visible, respeta `prefers-reduced-motion`.
- **Formulario de cotización** compatible con **Netlify Forms** (sin backend propio).
- Imágenes vía **Unsplash** (gratuitas) — sin archivos binarios pesados en el repo.

---

## 📁 Estructura del proyecto

```
Blog/
├── index.html          # Estructura y contenido estático de la página
├── css/
│   └── styles.css      # Estilos (variables, componentes, responsive)
├── js/
│   ├── data.js         # ⭐ Contenido editable: destinos, paquetes, precios, testimonios
│   ├── render.js       # Plantillas HTML reutilizables (DRY)
│   └── main.js         # Orquestación: render, menú móvil, formulario
├── assets/             # (Opcional) imágenes locales propias
├── netlify.toml        # Configuración de despliegue en Netlify
├── vercel.json         # Configuración de despliegue en Vercel
└── README.md
```

> **Stack elegido y por qué:** HTML/CSS/JS vanilla sin framework ni bundler. Es el camino con **menos fricción para desplegar hoy** (no hay `npm install`, ni paso de build que pueda fallar), funciona abriendo `index.html` directamente y es trivial de mantener para alguien que recién emprende.

---

## 🚀 Despliegue

### Opción A — Netlify (Drag & Drop, lo más rápido)

1. Entra en <https://app.netlify.com/drop>.
2. Arrastra **la carpeta `Blog/` completa** a la zona indicada.
3. ¡Listo! Netlify te dará una URL pública (ej. `https://raices-latinas.netlify.app`).

### Opción B — Netlify conectando un repositorio Git

1. Sube esta carpeta a un repo de GitHub/GitLab/Bitbucket.
2. En Netlify: **Add new site → Import an existing project** y elige el repo.
3. Configuración de build (ya viene en `netlify.toml`):
   - **Build command:** *(vacío)*
   - **Publish directory:** `.`
4. **Deploy site.**

### Opción C — Vercel

1. Instala la CLI (opcional): `npm i -g vercel`
2. Desde la carpeta `Blog/`, ejecuta: `vercel` y sigue las instrucciones, **o**
3. En <https://vercel.com/new> importa el repo. Como es estático:
   - **Framework Preset:** *Other*
   - **Build command:** *(vacío)*
   - **Output directory:** `.`
4. **Deploy.** La configuración de `vercel.json` se aplica automáticamente.

---

## 📧 Formulario de contacto

- **En Netlify** funciona automáticamente gracias a `data-netlify="true"` en el `<form>`. Los envíos aparecen en el panel **Forms** de tu sitio. (Opcional: configura notificaciones por email en *Site settings → Forms → Notifications*.)
- **En Vercel / abriendo el archivo localmente** no hay backend de formularios, así que `js/main.js` intercepta el envío y muestra un mensaje pidiendo contactar por email/WhatsApp. Para captar leads en Vercel, conecta un servicio como [Formspree](https://formspree.io) o [Getform](https://getform.io): cambia el atributo `action` del formulario por la URL que te den y elimina `data-netlify="true"`.

---

## 🛠️ Cómo personalizar

| Quieres cambiar… | Edita… |
|---|---|
| Destinos, precios, descripciones, paquetes, testimonios, beneficios | `js/data.js` (un solo lugar) |
| Imágenes | La propiedad `img` de cada objeto en `js/data.js`. Pon otra URL de Unsplash o una ruta local como `"assets/mi-foto.jpg"` (coloca el archivo en `assets/`). La imagen del **hero** está en `.hero` dentro de `css/styles.css`. |
| Nombre de la agencia / logo | Texto en `index.html` (busca `América Viva`). El ícono del logo es un SVG inline dentro de `.logo__icon`. |
| Datos de contacto (teléfono, email, WhatsApp, dirección) | `index.html` (sección `#contacto` y footer) |
| Colores / tipografía / espaciado | Variables en `:root` al inicio de `css/styles.css` |
| Textos del hero, secciones, footer | Directamente en `index.html` |

### Reemplazar imágenes por las tuyas
1. Guarda tus fotos en la carpeta `assets/` (ej. `assets/cusco.jpg`).
2. En `js/data.js`, cambia `img: "https://images.unsplash.com/..."` por `img: "assets/cusco.jpg"`.

---

## 🔍 Ejecutar localmente

Como usa **módulos ES** (`import/export`), algunos navegadores bloquean módulos al abrir el archivo con `file://`. Dos formas de verlo:

- **Más simple:** un pequeño servidor local. Con Python instalado:
  ```bash
  cd Blog
  python -m http.server 8000
  # abre http://localhost:8000
  ```
- O con Node: `npx serve` dentro de `Blog/`.
- O usa la extensión **Live Server** de VS Code.

> Nota: en producción (Netlify/Vercel) esto no es un problema, ya que sirven por HTTP.

---

## 📝 Notas

- Precios y datos de contacto son **demostrativos**; reemplázalos por los reales antes de publicar comercialmente.
- Las imágenes de Unsplash son de uso libre; si quieres total independencia, descárgalas a `assets/`.

© América Viva Travel — Plantilla creada como base profesional para una agencia de viajes.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## FLUJO DE TRABAJO TP2

# 1 - Composición de Prompt con Gemini Gems

Extracto de conversación:

Quiero hacer una landing de apenas el tamaño del viewport totalmente responsiva. Haremos el prompt para pasarle a Google Stitch. Mi intención es hacer una landing que tenga como fondo una imagen de El señor de los Anillos. Quiero que sea la escena en la que Gandalf le dice a Frodo en las minas de Moria que muchos muertos merecen la vida y muchos vivos merecen morir, que no esté ansioso por repartir juicios. Quiero hacer un navbar, un botón que imprima un resultado en la consola. Haceme las preguntas necesarias para mejorar la especificidad de este prompt 

Ingeniero de prompts de diseño web
Gem personalizado
Excelente concepto cinematográfico. Al ser una landing single-viewport (100vh sin scroll), el impacto visual de la imagen de fondo y la delicadeza de las microinteracciones lo son todo.

Para dar el primer paso y definir la Parte A y B de nuestro prompt maestro, respondeme estas breves preguntas:

Identidad y Titular: ¿Qué nombre o logo figurará en la Navbar y cuál será el texto/titular principal que acompañe la escena en el centro de la pantalla?

El Botón y su Interacción: ¿Qué texto llevará el botón, qué mensaje o dato querés que imprima exactamente en la consola (console.log) y te gustaría que al apretarlo se dispare alguna animación visual extra (un resplandor, pulso de luz o efecto de entrada)?

Tipografía: Para la vibra épica de la Tierra Media, ¿te convence usar una serif de corte clásico como Cinzel o Cormorant Garamond para el título, combinada con una sans-serif limpia como Plus Jakarta Sans para la UI, o preferís otra?

Paleta de Color (Modo Oscuro): ¿Inclinamos la paleta a sombras oscuras de piedra de Moria con un acento en oro rúnico (fuego/anillo) o en azul/blanco brillante (la luz del báculo de Gandalf)?

el titular será Asociación Tolkien Argentina. El botón deberá decir 'Contactar' y en vez de mostrar un resultado en consola, deberá mostrar un overlay con cuatro cards que muestren íconos de whatsapp, instagram, linkedin y X, cada una con su nombre debajo. Me gustan las tipografías Cormorant Garamond y Marcellus Capitalize para la landing. La paleta de color deberá tener el acento rúnico de Moria. Finalmente, deberás pensar las funciones de este prompt para utilizar como stack React con Javascript y Vite, respetando los siguientes puntos: Requisitos (son 6, los mismos de siempre)



✅ Tailwind v4 configurado, y tus colores y fuente principales definidos en@theme (así no repites hexadecimal por todo el código).

✅ Mínimo 5 componentes propios , uno por archivo.

✅ Al menos un.map() sobre datos de src/data/, con keypor id.

✅ Al menos unonClick con handler nombrado.

✅ Al menos un renderizado condicional ( &&o ternario).

✅ Responsive: que funciona en 375px. Los diseños generados con IA se rompen casi siempre en mobile, así que revisalo. 

Ingeniero de prompts de diseño web
Gem personalizado
¡Entendido, Conde! Asumo el rol de Ingeniero de Prompts y Arquitecto Frontend de Élite. Vamos a estructurar un Prompt Maestro impecable e inmersivo para esta landing page single-viewport de la Asociación Tolkien Argentina, con la atmósfera mística de las Minas de Moria y el encuentro con Gandalf.

Traduje todos los requisitos funcionales de tu stack (React + JS + Vite + Tailwind v4 + Lucide React + datos mapeados + handlers + componentes modulares) dentro de la especificación técnica para que Claude generes código de producción robusto, responsivo y sin fallos.

Acá tenés tu Prompt Maestro unificado listo para copiar y pegar:



PROMPT PARA GOOGLE STITCH

Stack: React + JS + Tailwind CSS v4 + Framer Motion + Lucide React + Vite
CÓMO USAR: Copiá este archivo completo en Claude. Generará el proyecto completo en React + Vite sin preguntas adicionales.
═══════════════════════════════════════
PARTE A — CONFIGURACIÓN DEL PROYECTO
═══════════════════════════════════════
A1 · IDENTIDAD
NOMBRE DE LA MARCA: Asociación Tolkien Argentina
DESCRIPCIÓN EN UNA LÍNEA: Guardiantes del legado literario y mitopoético de J.R.R. Tolkien en Argentina.
CLIENTE OBJETIVO: Lectores, académicos, cinéfilos y entusiastas del universo de la Tierra Media.

A2 · MODO VISUAL
MODO: [ DARK ] (Atmósfera subterránea, mística y cinematográfica de Khazad-dûm / Moria)

A3 · COLORES
FONDO (BG): HEX #0A0B0E / HSL 225 18% 5% (Piedra ancestral de Moria)
CARDS / SUPERFICIES: HEX #12151C / HSL 223 22% 9% con backdrop-blur (Cristal rúnico con sombra)
ACENTO PRINCIPAL: HEX #E2A85C / HSL 34 71% 62% → se usa en: Oro rúnico, bordes activos, fuego de los enanos y destellos
ACENTO SECUNDARIO: HEX #78A6C8 / HSL 205 44% 63% → se usa en: Luz del báculo de Gandalf / Istari, efectos hover de íconos

A4 · TIPOGRAFÍA
FUENTE HEADING: Cormorant Garamond ( Google Fonts, Bold e Italic para citas literarias)
FUENTE SECONDARY / DISPLAY: Marcellus ( Google Fonts, uppercase para títulos rúnicos e identidad)
FUENTE BODY: Plus Jakarta Sans ( Google Fonts, 400/500/600 para alta legibilidad en UI)

A5 · ASSETS
LOGO: Texto vectorial SVG o Typography rúnica "ATA · Asociación Tolkien Argentina"
HERO FONDO: Imagen cinematográfica de alta calidad estilizada de Moria (Gandalf & Frodo conversando bajo la penumbra de las columnas ancestrales) con superposición de viñeta ambiental CSS en radial-gradient.
HERO POSTER: https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1920 (Fondo místico oscuro de reemplazo visual)

A6 · SECCIONES ACTIVAS
[x] NAVBAR (Brand logo + links + Botón de acción con overlay)
[x] HERO SINGLE-VIEWPORT (Cita épica de Moria: Gandalf a Frodo + Call to Action)
[x] MODAL OVERLAY (Modal responsivo de contacto con 4 cards sociales interactivas)

═══════════════════════════════════════
PARTE B — SECCIONES Y COPIES
═══════════════════════════════════════
INSTRUCCIÓN PARA CLAUDE (no borrar):
Leé la Parte A completa antes de generar. Usá los copies de esta sección EXACTAMENTE como están escritos. No los modifiques ni resumas.
Cumplir estrictamente la arquitectura React + Vite con 5 componentes en archivos separados en `src/components/`, datos en `src/data/socials.js`, clases `@theme` en Tailwind v4, handlers nombrados, renders condicionales y responsive total en 375px.

───────────────────────────────────────
1. NAVBAR (src/components/Navbar.jsx)
───────────────────────────────────────
COPIES:
- Brand Logo: "ASOCIACIÓN TOLKIEN ARGENTINA"
- Tagline / Subtitle: "Khazad-dûm · Anno 2026"
- Action Button: "Contactar"

ESPECIFICACIONES TÉCNICAS DE DISEÑO NO GENÉRICO:
- Layout en flexbox de 1 sola línea, fixed top con backdrop-filter: blur(12px) y borde inferior de 1px con opacidad de color acento rúnico.
- Botón "Contactar" con un micro-resplandor radiante de luz azul de Istari (`#78A6C8`) en hover y animación con Framer Motion (`whileHover={{ scale: 1.04 }}`).
- Dispara un handler nombrado `handleOpenContactModal` que conmuta el estado booleano `isContactOpen`.

───────────────────────────────────────
2. HERO SINGLE-VIEWPORT (src/components/Hero.jsx)
───────────────────────────────────────
COPIES:
- Cita Principal (H1): "Muchos de los que viven merecen la muerte. Y algunos de los que mueren merecen la vida. ¿Puedes dársela tú?"
- Subtexto / Reflexión de Gandalf (Paragraph): "No te apresures a dispensar la muerte o el juicio. Ni siquiera los sabios pueden ver el fin de todos los caminos."
- Badge rúnico: "MINAS DE MORIA · DIÁLOGO CON FRODO"
- Secondary CTA: "Unirse a la Comunidad"

ESPECIFICACIONES TÉCNICAS DE DISEÑO NO GENÉRICO:
- Ocupa exactamente `h-screen` ($100\text{vh}$) sin scroll en desktop (`overflow-hidden`), ajustado responsive para no cortar contenido en pantallas móviles de 375px.
- La tipografía para la Cita usa `font-heading` (`Cormorant Garamond`) en estilo `italic` con una caída tipográfica elegante y texto sombra proyectado para garantizar legibilidad óptima sobre la imagen de fondo.
- Fondo dinámico con imagen de alta resolución filtrada mediante un overlay de degradado lineal en oscuridad profunda (`#0A0B0E`) desde la base y viñeta sutil en las esquinas.

───────────────────────────────────────
3. MODAL OVERLAY DE CONTACTO (src/components/SocialModal.jsx)
───────────────────────────────────────
COPIES:
- Modal Title: "Conéctate con la Comunidad"
- Modal Subtitle: "Elegí el canal por el cual querés formar parte de la Tercera Edad"
- Cards data (almacenado en `src/data/socials.js`):
    1. WhatsApp (Icono: MessageCircle, Link: "https://wa.me/...")
    2. Instagram (Icono: Instagram, Link: "https://instagram.com/...")
    3. LinkedIn (Icono: Linkedin, Link: "https://linkedin.com/...")
    4. X / Twitter (Icono: Twitter, Link: "https://x.com/...")

ESPECIFICACIONES TÉCNICAS DE DISEÑO NO GENÉRICO:
- Renderizado condicional mediante el estado `isContactOpen && <SocialModal onClose={handleCloseContactModal} />`.
- Mapeo directo utilizando `.map()` sobre los datos importados de `src/data/socials.js`, asignando estrictamente la prop `key={social.id}`.
- Grid responsiva de 2x2 (en desktop y mobile) para las 4 cards con un acabado `.glass-card` con bordes finos teñidos con el acento dorado rúnico (`#E2A85C`).
- Cada card incluye el ícono de `lucide-react`, el nombre de la red social y un efecto hover interactivo impulsado por Framer Motion (`whileHover={{ y: -4, borderColor: '#E2A85C' }}`).
- Botón de cierre `X` en la esquina superior derecha con un handler nombrado `handleCloseContactModal`.

───────────────────────────────────────
4. FOOTER MÍNIMO DE VIEWPORT (src/components/Footer.jsx)
───────────────────────────────────────
COPIES:
- Left: "© 2026 Asociación Tolkien Argentina · Creado para la Tierra Media"
- Right: "El viaje continúa"

ESPECIFICACIONES TÉCNICAS DE DISEÑO NO GENÉRICO:
- Posicionado en la parte inferior del viewport con `absolute bottom-0 w-full`, tipografía chica (`text-xs`), con baja opacidad (`text-slate-400`) y fuente secundaria `Marcellus`.

═══════════════════════════════════════
PARTE C — ESPECIFICACIONES TÉCNICAS GLOBALES
═══════════════════════════════════════

Requisitos de Código y Estructura Técnica Obligatorios:

1. CONFIGURACIÓN DE TAILWIND CSS v4 (`src/index.css`):
   Definir el tema nativo con la directiva `@theme` en `index.css`:
   ```css
   @import "tailwindcss";

   @theme {
     --color-moria-bg: #0A0B0E;
     --color-moria-surface: #12151C;
     --color-rune-gold: #E2A85C;
     --color-istari-blue: #78A6C8;
     --font-heading: 'Cormorant Garamond', serif;
     --font-display: 'Marcellus', serif;
     --font-body: 'Plus Jakarta Sans', sans-serif;
   }


# 2 - Creación de Landing con Stitch

Adjunto en la carpeta screenshot está el diseño generado por Stitch.

# 3 - Construcción y problemas

Pude construir de manera correcta la landing y componentizar sin problemas. El problema vino cuando tuve que importar las fuentes, no me las tomó tailwind, hasta ahora no entindo por qué. Consulté a Claude y me dio la solución de colocarlas en el head del index.html.


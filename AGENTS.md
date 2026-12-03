# Charrysito Page

## Contexto

Sitio personal en español de David Charrys (@charrysitoo), desarrollador y divulgador informático de Colombia. La portada presenta su identidad, sus redes sociales, su biografía y sus habilidades. Conserva su voz y usa información y enlaces confirmados por David al ampliar el contenido. Charrepairs fue un trabajo universitario temporal y queda fuera del sitio.

## Arquitectura

- Astro genera HTML estático. Tailwind CSS se integra con `@tailwindcss/vite` en `astro.config.mjs`. Usa Node.js 22.23.4 o posterior y conserva `package-lock.json` al cambiar dependencias.
- `src/pages/index.astro` compone la portada. `src/layouts/BaseLayout.astro` contiene el documento HTML, los metadatos y la hoja global.
- `src/components/` contiene la cabecera, el banner de redes y la cuadrícula de habilidades. Usa componentes Astro para el contenido estático y JavaScript del navegador cuando una interacción lo requiera.
- `src/styles/global.css` define los tokens de Tailwind, las fuentes y los estilos base. Conserva el degradado verde–azul, el acento amarillo y las tipografías Onest y Cascadia Code en cambios técnicos. Usa utilidades de Tailwind para la composición y CSS localizado para reglas que se expresen mejor allí.
- `public/assets/` conserva los recursos originales y sus rutas públicas. El favicon está en `public/favicon.svg`. La URL histórica `/pages/about.html` lleva a `/#about`.

## Skills de interfaz

1. **Modern Web Guidance** (`modern-web-guidance:modern-web-guidance`). Úsala al empezar tareas de HTML, CSS o JavaScript del navegador. Lee su `SKILL.md`, busca el patrón de plataforma con `search` y abre las guías relevantes con `retrieve`. Aplica sus indicaciones de semántica, compatibilidad y accesibilidad al código de Astro. [Referencia en Notion](https://app.notion.com/p/42986891f91481cb92dbf495fbd071bf?pvs=204)
2. **Impeccable** (`impeccable:impeccable`). Úsala para diseño, revisión o pulido de la interfaz. Carga el contexto del archivo o ruta y lee la referencia del flujo que corresponda a la tarea. En una migración o ajuste, toma la interfaz existente como referencia visual. Revisa el resultado en móvil y escritorio. [Referencia en Notion](https://app.notion.com/p/42986891f91481c1802ece9d8e87af74?pvs=204)
3. **Skills de Emil Kowalski**. Abre `ask-emil` como guía para elegir la skill específica según la interacción o revisión solicitada. Lee el `SKILL.md` elegido antes de aplicarlo. Para movimiento, por ejemplo, consulta `animate` para una animación, `choreograph` para coordinar elementos o `review-animations` para revisar movimiento existente. [Colección en Notion](https://app.notion.com/p/42986891f91481148376ea9b28964a49?pvs=204) · [ask-emil en Notion](https://app.notion.com/p/42986891f9148163a74fed8f0a3b5f76?pvs=204)

Usa primero las skills instaladas en Codex. En Windows, `ask-emil` está en `~/.codex/skills/ask-emil/SKILL.md`. Consulta las copias de Notion como referencia cuando necesites acceder a ellas.

## Desarrollo y verificación

- `npm ci` instala las versiones del lockfile.
- `npm run dev` inicia el servidor de desarrollo.
- `npm run build` compila el sitio en `dist/` y `npm run preview` sirve esa compilación para verificarla.
- Después de cambiar la interfaz, revisa que funcionen las anclas y el menú con teclado, que los recursos carguen y que la portada se adapte a ventanas estrechas y a la preferencia de movimiento reducido.

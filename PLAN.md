# PLAN: nuevas líneas de servicio (Academia, API de Mapas, SIG Corporativo)

Objetivo: que Geopolis ofrezca tres líneas de servicio fijas, cada una con su página y, cuando corresponda, su plataforma.

## Pasos

1. [x] Páginas de servicio en el sitio (`academia.html`, `api-mapas.html`, `sig-corporativo.html`) y tarjetas en el inicio.
   - Prueba: abrir las páginas en el navegador, revisar enlaces, vista de escritorio y celular.
2. [ ] Moodle de prueba para validar paquetes SCORM (no público al principio).
   - Prueba: un SCORM de ejemplo con quiz y certificado funciona de punta a punta.
3. [ ] Prototipo de la API de mapas con datos de Chile (Photon o Pelias, Valhalla u OSRM, PMTiles).
   - Prueba: tasa de acierto de geocodificación sobre una muestra de direcciones reales, medida antes de ofrecer el servicio.

## Demos

- [x] Academia: módulo de ejemplo en `academia/demo/` (PR aparte).
- [x] SIG Corporativo: visor ArcGIS REST + OGC y mesa de soporte con niveles de servicio, en `sig-corporativo/demo/` (PR aparte).
- [x] API de Mapas: playground de geocodificación, rutas y matriz, en `api-mapas/demo/` (PR aparte).

## SbN y soluciones basadas en IA

Dos líneas distintas, decidido el 2026-12-29: son dos servicios separados, no uno.

1. [x] Página de Soluciones basadas en la Naturaleza (`soluciones-naturaleza.html`) y tarjeta en Servicios, con las tres capas (verde, azul, gris) y el alcance declarado.
   - Prueba: abrir la página, revisar los enlaces internos y la vista de celular.
2. [x] Página de Soluciones basadas en IA (`soluciones-ia.html`) y tarjeta en Servicios: machine learning, gemelos digitales y automatización.
   - GEOIA se queda en I+D+I como el laboratorio; esta página es lo vendible que sale de ahí (decisión del 2026-12-29).
   - Prueba: abrir la página y verificar que no promete capacidades que hoy no existen. Hecho: los estados se contrastaron con lo que ya declaran `catastro-arbolado.html` (el clasificador de especies y el algoritmo de inclinación siguen en ajuste) y la ficha de SITIC (lanzamiento próximo).
3. [ ] Revisar la Estrategia de Ciudades Verdes, la Ley 21.600 (SBAP) y el Plan Nacional de Restauración de Paisajes 2021-2030, citados por la NDC, antes de afinar los argumentos de la página de SbN.

Nota de alcance: Geopolis hace diagnóstico, cartografía y priorización. El diseño de obra,
la modelación hidráulica e hidrológica, el diseño ecológico y la construcción se externalizan,
y la página lo dice de forma explícita.

## Pendiente del sitio

- El sitio no tiene selector de tema Sistema / Claro / Oscuro (convención de webs). Queda para un cambio aparte que abarque todas las páginas.
- `assests/js/proteccion.js` bloquea el menú contextual en todo el documento, sin la excepción que pide la convención para enlaces, `input`, `textarea` y `[contenteditable]`. Verificado el 2026-12-29 en /soluciones-naturaleza: el clic derecho sobre un enlace también queda bloqueado. Afecta a todas las páginas, así que va en un cambio aparte.

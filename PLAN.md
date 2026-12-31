# PLAN: separar consultoría (Ltda.) de productos con licencia (SpA)

Objetivo: que el sitio distinga con claridad los servicios profesionales que presta la
Sociedad de Profesionales Geopolis Consultores Limitada (RUT 78.307.503-2) de los productos
que se licencian con factura afecta a IVA, para no debilitar la calificación de sociedad de
profesionales ante el SII. Decidido el 2026-12-31: **todo lo vendible con licencia queda oculto**
hasta que la SpA esté constituida, con RUT e inicio de actividades. Visible en localhost, no en
producción.

## Cómo se oculta

El sitio se publica con el build **legacy (Jekyll)** de GitHub Pages desde `main`, raíz del repo
(verificado el 2026-12-31 con `gh api repos/dannlebeau/geopolis/pages`; el repo real es
`CISTAM/geopolis`). No existía `.nojekyll` ni `_config.yml`.

1. `_config.yml` con `exclude: [_licencias]`: esos archivos **no se copian al sitio publicado**.
   El prefijo `_` por sí solo ya basta en Jekyll; el `exclude` explícito es el respaldo.
2. Guardia en cada página oculta: fuera de `localhost` / `127.0.0.1` redirige al inicio. Es la
   segunda barrera, no la primera, y es disuasión: si un archivo llega a producción, su HTML se
   puede leer igual. La protección real es la del punto 1.
3. **Las páginas públicas no enlazan ni nombran la zona oculta.** Nada de inyectar menús por JS:
   el HTML que llega a producción no menciona `_licencias`. Tampoco va en `robots.txt`, porque
   eso publicaría la ruta. A la zona se entra por `/_licencias/` en local.

## Pasos

1. [x] Infraestructura de ocultamiento: `_config.yml`, `_licencias/assets/guardia.js`,
   `_licencias/assets/zona.css` y `_licencias/README.md` con instrucciones para levantarlo.
   - Prueba: `python -m http.server` en la raíz y abrir `http://localhost:8000/_licencias/`;
     abrir el mismo archivo con un host distinto y comprobar que redirige.
2. [x] Zona oculta con la línea de productos: hub comparador y una ficha por producto
   (SITIC, Nomade, API de Mapas, Academia, SIG Corporativo), más `terminos-licencia.html`.
   Todos los precios quedan como `[PRECIO]` y la razón social tras `[COMPLETAR RUT SpA]`.
   - Prueba: recorrer las siete páginas en localhost, revisar enlaces internos y vista de celular.
3. [x] Línea pública de consultoría: `consultoria.html` con los servicios de la Ltda., cada uno
   con problema, entregable, normativa y plazo tipo, y la aclaración al pie de que no incluye
   venta de licencias.
   - Prueba: abrir la página, revisar los enlaces y que no aparezca ni un precio.
4. [x] Separación en el inicio: etiqueta en la subsección de plataformas, pie legal con la razón
   social y el RUT de la Ltda., selector de motivo en el formulario de contacto y enlace a
   `/consultoria`.
   - Prueba: abrir el inicio, enviar el formulario con el motivo elegido y revisar el pie.
5. [x] Páginas legales públicas: `terminos-sitio.html` nuevo y `privacidad.html` actualizado con
   la Ley 21.719 (rige el 15 de octubre de 2027, por la Ley 21.855) y los plazos de respuesta.
   - Prueba: abrir ambas, revisar enlaces y fechas.
6. [x] Verificación en producción, **después** de que el PR se mezcle: `curl -I` sobre
   `https://www.geopolis.cl/_licencias/` y sobre una ficha debe devolver 404.
   - Hecho el 2026-12-31, con el PR #20 ya mezclado: `/_licencias/` y `/_licencias/sitic.html`
     devuelven **404**, y `/consultoria.html` y `/terminos-sitio.html` devuelven **200**.
   - No se puede probar antes: el build de Jekyll solo corre al publicar `main`, y en este equipo
     no hay Ruby ni contenedores para reproducirlo.

## Checklist antes de publicar la línea de productos

- [ ] SpA constituida: RUT, inicio de actividades en el SII y giro.
- [ ] Facturador electrónico emitiendo factura afecta a IVA.
- [ ] Precios aprobados y el modelo de venta decidido (ver abajo).
- [ ] `terminos-licencia.html` y `privacidad.html` revisados por abogado.
- [ ] Contrato tipo y orden de compra para instituciones públicas.
- [ ] Recién entonces: quitar `_licencias` del `exclude`, mover las páginas a la raíz y enlazarlas.

## Decisión pendiente: modelo de venta

Cambia todo el modelo y no se decide escribiendo HTML:

- **SITIC** por institución (una comuna, un GORE), por usuario nombrado, o base por institución
  más usuarios adicionales. Las tablas quedan con las dos columnas para que cualquiera calce.
- **Nomade** por usuario nombrado con renovación anual; falta definir el traslado de equipo.
- **API de Mapas** por peticiones/mes; falta el tramo gratuito y el rate limit por plan.

## Atribución por sociedad (decidido el 2026-12-31)

El sitio **sirve a las dos sociedades**: no se saca del sitio la vitrina de productos ni la de
I+D+I. Lo que se corrige es que el sitio declaraba a la Ltda. como proveedora de todo lo
publicado: el pie de cada página decía "© 2026 Geopolis Consultores", los `<title>` terminaban en
"| Geopolis Consultores" y los términos y la privacidad nombraban solo a la Ltda.

Se eligió **no nombrar todavía a Geopolis SpA**: mientras no tenga RUT e inicio de actividades no
puede facturar, y anunciarla no reduce el riesgo que se está administrando (que el SII lea a la
Ltda. como sociedad comercial). Se despega la atribución ahora y se nombra a la SpA cuando pueda
emitir factura: es una línea por página.

1. [x] Las ocho páginas de productos e I+D+I (`territorio-nomade`, `atalaya`, `geoia`, `trazo`,
   `soluciones-ia`, `api-mapas`, `academia`, `sig-corporativo`) dejan de atribuirse a la Ltda.:
   `<title>` termina en "| Geopolis", el pie dice "© 2026 Geopolis" y suma la nota de que la
   licencia o suscripción se contrata y factura por separado de los servicios profesionales.
   - Prueba: `python -m http.server`, las ocho páginas responden 200, el único lugar donde queda
     el nombre de la Ltda. es la nota nueva, y el pie se ve igual que antes (captura revisada).
2. [x] Inicio: el pie legal dice que los productos, plataformas, formación e I+D+I **no los
   presta** la Ltda., y la bajada de I+D+I aclara que son productos, no estudios.
   - Prueba: `curl` del inicio y leer el pie servido.
3. [x] `terminos-sitio.html`: párrafo propio con que no todo lo descrito lo presta la misma
   sociedad. `privacidad.html`: la Ltda. sigue siendo la responsable de los datos del sitio,
   incluidas las consultas por productos, y si una consulta se deriva a otra sociedad se avisa.
   - Prueba: `curl` de ambas y leer el texto servido.
4. [x] Separar las dos líneas donde el sitio todavía las mezclaba: columnas del pie (Consultoría
   y Tecnología, antes una sola lista), bajada del hero, bajada de la marca en el pie, y el
   selector "Tipo de servicio" del formulario, agrupado en dos `optgroup`. Fuera las cifras de
   relleno del hero ("6+ Especialidades", "100% Dedicación") y el contador de "Áreas de
   especialización". El pie suma "Desarrollada por Dann LeBeau".
   - Prueba: pie renderizado aparte en Chrome (las secciones aparecen con scroll, así que la
     captura de la página entera sale en blanco): cinco columnas, las dos líneas separadas.
     Bloque de cifras renderizado aparte: tres tarjetas, la de socios cruzando el ancho.
5. [x] SITIC pasa a **pilotaje institucional** en los tres lugares donde aparecía como producto
   con lanzamiento próximo: la tarjeta de plataformas, la insignia de su sección y el pie del
   mockup. No se tocó su ficha de `_licencias/`, que sigue oculta.
6. [x] El sitio publicado no afirma nada sobre el documento tributario de la Ltda. Se revisó
   porque desde el 1 de enero de 2027 la Ltda. pasa a primera categoría y factura.
   - Prueba: `grep` de "exent", "boleta", "honorarios" e "IVA" en las 17 páginas públicas: cero
     resultados, salvo `voluntariado.html`, que dice que no cobra honorarios y no habla de
     régimen tributario. Las menciones a factura afecta a IVA viven solo en `_licencias/`, que
     no se publica.
7. [ ] Cuando la SpA pueda facturar: nombrarla en esas mismas notas y en el pie, y revisar con
   abogado la redacción de términos y privacidad junto con `terminos-licencia.html`.

Decisiones del usuario (31 de diciembre de 2026): la autoría de la línea de tecnología va como
**"Desarrollada por Dann LeBeau"**; la SpA no se nombra todavía; el sitio se deja listo para
publicar, pero **no se publica ahora**; y el rediseño grande (menú nuevo, `/productos`, planes y
precios por producto, SEO y schema) queda fuera de este cambio.

**Lo que cambia el 1 de enero de 2027 es la Ltda., no la SpA.** La Ltda. pasa a primera categoría
y con eso puede facturar; la SpA sigue sin poder. Eso no mueve la separación de este cambio: lo
que se está administrando es qué actividad cuelga de cada sociedad, no bajo qué régimen declara
la Ltda. Conviene confirmarlo igual con el contador antes de nombrar a la SpA en el sitio.

**El sitio no se publica hasta que el usuario lo diga.** Queda listo y el PR #21 queda abierto
esperando; mezclarlo es lo que despliega.

## Pendiente del sitio (de antes, sigue abierto)

- El sitio no tiene selector de tema Sistema / Claro / Oscuro (convención de webs). Queda para un
  cambio aparte que abarque todas las páginas, las nuevas incluidas.
- `assests/js/proteccion.js` bloquea el menú contextual en todo el documento, sin la excepción que
  pide la convención para enlaces, `input`, `textarea` y `[contenteditable]`. Afecta a todas las
  páginas, así que va en un cambio aparte.
- El repo no tiene `.github/`: faltan el check de CHANGELOG, `zizmor`, `gitleaks` y Dependabot.
- Moodle de prueba para validar paquetes SCORM y prototipo de la API de mapas con datos de Chile
  (pasos 2 y 3 del plan anterior, sin empezar).
- Revisar la Estrategia de Ciudades Verdes, la Ley 21.600 (SBAP) y el Plan Nacional de
  Restauración de Paisajes 2021-2030 antes de afinar los argumentos de la página de SbN.

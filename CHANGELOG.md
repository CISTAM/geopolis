# Changelog

Todos los cambios relevantes de este proyecto se documentan en este archivo.

El formato sigue [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) y el proyecto usa [Versionado Semántico](https://semver.org/lang/es/).

## [0.16.2] - 2026-12-31

### Added

- **El README declara la autoría y la licencia.** La sección "Autoría y licencia" cierra el archivo: © 2026 Dann LeBeau, todos los derechos reservados, prohibido usar, copiar, modificar o distribuir sin autorización escrita, y protegido por la Ley N° 17.336 de Propiedad Intelectual. No reemplaza nada, porque el README no decía quién es el autor ni bajo qué condiciones se puede usar el código, y el repositorio es público y no tiene `LICENSE`: sin ese aviso, cualquiera podía suponer que el código estaba libre.
- **Encabezado de copyright en los 57 archivos de código propio** del sitio: `© 2026 Dann LeBeau. Todos los derechos reservados.`, como comentario HTML en las 32 páginas (después del `<!DOCTYPE html>`, nunca antes) y como comentario de bloque en los 25 archivos de JavaScript y CSS. En los cinco scripts de Node va después del shebang, para que sigan siendo ejecutables. Entran también las páginas y los activos de `_licencias/`, que Jekyll no publica por empezar con guion bajo, pero que son código igual.

Queda fuera, y a propósito, lo que no es código propio: el aviso de `geoia.html` del ejemplo adaptado de `geoia-bloom-huasco` (© 2025 Guillermo Fuentes Jaque, licencia MIT), que se conserva intacto dentro del bloque de código que se muestra; los datos que generan los scripts (`academia/demo/datos/independencia.json`, `visualizador/demo/data/`), el paquete SCORM `academia/demo/descargas/modulo-calor-scorm12.zip` y su `imsmanifest.xml`; y los archivos de configuración y de marca (`_config.yml`, `CNAME`, `robots.txt`, `ads.txt`, `sitemap.xml`, logos y PDF).

Los pies de página no cambian: siguen diciendo "© 2026 Geopolis", "© 2026 Geopolis Consultores" o "© 2026 Sociedad de Profesionales Geopolis Consultores Limitada" según la línea a la que sirve cada página. El sitio lo publica la sociedad; el código lo escribió su autor, y los derechos patrimoniales todavía no se ceden.

## [0.16.1] - 2026-12-31

### Changed

- **`PLAN.md` se pone al día.** Estaba cerrado en el paso 6 y no registraba nada de lo que vino después en el PR #21. Suma los pasos 7 a 11 —el catálogo, los productos e I+D+I, la sección nueva, la limpieza del inicio y el brochure con el avatar—, cada uno con cómo se comprobó; el paso que espera a la SpA pasa a ser el 12. La prueba del paso 4 queda marcada como superada, porque describía un pie de cinco columnas y un bloque de cifras que los pasos siguientes eliminaron.
- Los pendientes del plan suman lo que salió a la luz en ese trabajo: el diálogo de los plugins no atrapa el foco, la columna "Plazo tipo" de `/consultoria` mezcla plazos con enlaces, "Soluciones basadas en IA" está en la grilla de servicios profesionales pero su página ya no se atribuye a la Ltda., el `<title>` y los `og:title` del inicio todavía atribuyen todo el sitio a la Ltda., la tarjeta de SITIC repite su propia sección, y queda anotado cómo devolver Metro IA.

## [0.16.0] - 2026-12-31

### Added

- **Camille en I+D+I**, como "Camille · por Geopolis": la inteligencia territorial de la casa, el motor que lee el territorio como lo leería un geógrafo, con el origen del nombre en Camille Vallaux. Va declarada en desarrollo y sin enlace, porque `camille.geopolis.cl` todavía no responde. No se publica el piloto ni el análisis de PLADECO y SNI con que se está construyendo: eso es trabajo interno.
- `assests/camille/camille-logo.svg`, símbolo propio de Camille: la C dibujada como curva de nivel, con la cumbre al centro.
- `assests/econometria/econometria-logo.svg`, copiado del plugin, para que Econometría aparezca con su símbolo.
- `assests/geopolis-labs/`, el avatar de la organización **geopolis-labs** en GitHub: el hexágono de la marca con su meridiano y, dentro, el prompt de una terminal. Va el vector (`geopolis-labs.svg`, con las esquinas redondeadas) y el PNG de 512×512 que es el que se sube (`geopolis-labs-512.png`, a sangre, porque GitHub recorta el avatar por su cuenta y así no asoma el blanco del fondo). No se usa en el sitio: es un activo de marca que queda versionado.

### Changed

- **El sitio deja de atribuir a la Ltda. los productos y la I+D+I.** La página sirve a las dos líneas de Geopolis, así que la vitrina de productos y de investigación se queda publicada, pero sin colgar del RUT de la sociedad de profesionales: `territorio-nomade`, `atalaya`, `geoia`, `trazo`, `soluciones-ia`, `api-mapas`, `academia` y `sig-corporativo` cierran su `<title>` con "| Geopolis" en vez de "| Geopolis Consultores", y su pie dice "© 2026 Geopolis".
- Esas ocho páginas suman en el pie la nota de que su licencia o suscripción se contrata y se factura por separado de los servicios profesionales de Sociedad de Profesionales Geopolis Consultores Limitada, RUT 78.307.503-2. En `soluciones-ia` la nota habla del desarrollo de software, modelos y automatizaciones, que es lo que ahí se ofrece.
- El pie legal del inicio ya no dice solo que las plataformas se contratan por separado: dice que los productos, las plataformas, la formación y los desarrollos de I+D+I **no los presta** la Ltda. La bajada de I+D+I aclara que son productos, no estudios.
- `terminos-sitio.html` suma un párrafo con que no todo lo descrito en el sitio lo presta la misma sociedad.
- `privacidad.html` aclara que la Ltda. es la responsable de los datos recogidos en el sitio, incluidas las consultas por productos, y que si una consulta se deriva a otra sociedad se avisa antes.
- **El pie separa las dos líneas en columnas.** La columna "Servicios" mezclaba consultoría territorial, SIG, DIA/EIA y teledetección con Academia, API de Mapas y SIG Corporativo. Ahora son dos: "Consultoría" y "Tecnología", esta última con Territorio Nomade, Atalaya, trazo, SITIC, Academia, API de Mapas y SIG Corporativo. La marca del pie deja de ser "Geopolis Consultores" y su bajada declara las dos líneas.
- El pie suma la autoría de la línea de tecnología: "Desarrollada por Dann LeBeau".
- **La bajada del hero declara las dos líneas.** Decía que el equipo de geógrafos se especializa en SIG, estudios ambientales, teledetección "y desarrollo de plataformas geoespaciales web", que era la consultoría haciéndose cargo del software. Ahora nombra la consultoría y la tecnología como dos líneas que se contratan por separado.
- **Fuera las cifras de relleno.** El hero mostraba "6+ Especialidades", "100% Dedicación" y "3 Profesionales"; se va el bloque entero, porque las dos primeras no dicen nada y la tercera quedaba sola bajo los botones, repitiendo el contador de socios geógrafos que está más abajo. En el bloque de Nosotros se va el contador de "Áreas de especialización", que repetía lo mismo, y quedan los tres que son hechos comprobables: años de experiencia acumulada, regiones donde han operado y socios geógrafos que firman los estudios.
- **El selector "Tipo de servicio" del formulario se agrupa por línea.** Eran quince opciones de las dos líneas en una sola lista, debajo de un selector de motivo que ya separaba consultoría de plataformas. Ahora van en dos `optgroup`, "Consultoría" y "Tecnología", y se suma Territorio Nomade, que faltaba.
- **SITIC pasa a pilotaje institucional.** Aparecía a la vez como producto en la lista de plataformas y como "En desarrollo · Lanzamiento próximo" en su propia sección. Ahora declara en los tres lugares que está en pilotaje con instituciones, que se trabaja caso a caso y que todavía no se ofrece como licencia.
- **El pie se acorta a dos renglones, uno por línea.** El copyright del inicio decía "© 2026 Geopolis Consultores · Todos los derechos reservados" y ahora dice "© 2026 Geopolis". El párrafo legal pasa a "Consultoría · Sociedad de Profesionales Geopolis Consultores Limitada, RUT 78.307.503-2" y "Tecnología · productos, plataformas y formación, que se contratan y se facturan por separado": se va el detalle de boleta de honorarios y factura exenta, que no le sirve a quien lee el sitio. En las ocho páginas de producto la nota queda en un renglón: "Tecnología · se contrata y se factura por separado de la consultoría".
- **PRRD y PCE quedan en una sola tarjeta.** Las dos las pide la misma Ley 21.364 y se contratan juntas, así que en el inicio y en el brochure van en una tarjeta, "PRRD y PCE". En la tabla de `/consultoria` siguen separadas, porque ahí cada fila declara su propio problema y su propio entregable, y en los formularios siguen siendo dos opciones. La grilla de servicios queda con nueve tarjetas, tres filas parejas de tres.
- **Los tres plugins de QGIS quedan en una tarjeta.** Territorio Nomade y Atalaya tenían una tarjeta cada uno en I+D+I y Econometría no aparecía. Ahora van juntos en "Plugins para QGIS": tres botones, cada uno con **su propio logo**, su nombre y su estado (disponible, en prueba, en desarrollo). La descripción larga ya no ocupa la tarjeta: se abre en un diálogo al tocar cada plugin, con el logo, el estado, qué hace y sus enlaces. El diálogo se cierra con la X, con Escape o tocando fuera, devuelve el foco al botón que lo abrió y bloquea el scroll del fondo mientras está abierto. Econometría no lleva enlace a plugins.qgis.org porque todavía no está publicado ahí, y así lo dice su ficha.
- La bajada de I+D+I declara la autoría: "Los desarrolla Dann LeBeau".
- **La propiedad intelectual de `terminos-sitio` se acota al sitio.** Decía que los textos, la cartografía, el diseño, el código y las marcas "del sitio" son de Geopolis, que leído de corrido alcanzaba al software de los productos. Ahora dice "de este sitio" y agrega que los programas que se muestran —complementos de QGIS, plataformas y aplicaciones— tienen su propia autoría y su propia licencia. Es lo que corresponde mientras los derechos patrimoniales no se hayan cedido.
- La columna "Tecnología" del pie suma Econometría y Camille, las dos apuntando a la sección de I+D+I, porque todavía no tienen página propia.
- El ícono de GitHub del pie apuntaba a `#` y ahora apunta a la organización <https://github.com/geopolis-labs>, que se suma también al `sameAs` del JSON-LD.
- **El brochure vuelve a decir lo mismo que el sitio y pasa a tres páginas.** Le faltaban Soluciones basadas en la Naturaleza y Soluciones basadas en IA, y no nombraba nada de I+D+I. Ahora la página 1 son los nueve servicios profesionales, con la aclaración de que los prestan personalmente los socios geógrafos; la página 2 son los productos, con las cuatro plataformas y los cinco desarrollos de I+D+I —los tres plugins de QGIS con su logo y su estado, trazo, Camille, GEOIA y Metro IA—, bajo la nota de que se contratan y se facturan por separado y los desarrolla Dann LeBeau; la página 3 es el equipo, las demos y el contacto. Dos páginas ya no daban: medido en el navegador, la primera se pasaba 51 px y la segunda 162 px, y las páginas recortan en silencio lo que sobra. El contador de "Áreas de especialización" pasa de 6 a 9.
- **`assests/brochure-geopolis.pdf` se regeneró** desde ese HTML. El PDF que se descarga desde Contacto seguía siendo el de antes: mostraba DIA / EIA y PRRD y PCE separados. Verificado: tres páginas A4, sin rastro de "DIA", "19.300" ni "SEIA" en su texto.
- El `README` corrige la sección Brochure (tres páginas, y servir en local para que carguen los logos por ruta relativa), suma Plataformas y formación e I+D+I a la tabla de secciones, y cambia la fila DIA / EIA de la tabla de normativa por Soluciones basadas en la Naturaleza.
- **El pie deja de repetirse y baja de cinco columnas a cuatro.** La columna "Consultoría" tenía cuatro nombres distintos —SIG & Cartografía, Teledetección, Planificación y Análisis Espacial— que llevaban todos al mismo ancla `#servicios`, y dos de ellos ni siquiera son el nombre de un servicio del catálogo; en su lugar van las páginas de consultoría que existen y que el pie no enlazaba: Formulación de proyectos, Soluciones basadas en la Naturaleza y Catastro de arbolado. La columna "Empresa" pierde "Acerca de", que ya está en el pie legal; "Visualizador", que es el mismo `#plataforma` que SITIC; "Voluntariado", que ya está en Consultoría; y "Contacto", que tenía columna propia. La columna "Contacto" entera desaparece: eran dos renglones ocupando una quinta columna, y el correo y el país pasan al bloque de marca, bajo la bajada.
- **El bloque de cifras de Nosotros se va entero.** Quedaban tres tarjetas en una grilla de dos columnas, así que la tercera se estiraba sola a lo ancho, repitiendo el hueco del hero que ya se había sacado. Con ellas se van la animación del contador y las reglas `.stats-grid`, `.stat-card`, `.stat-num` y `.stat-lbl`. La sección se reordena como las demás: el título a la izquierda, la bajada a la derecha y los tres rasgos —dominio normativo, SIG aplicado y consultoría integral— en una fila de tres tarjetas debajo.
- En la tabla de encargos de `/consultoria`, las seis celdas de "Plazo tipo" que decían `[COMPLETAR]` ahora dicen "A definir por tipo de proyecto".
- **La columna "Empresa" del pie se va entera.** Sus cuatro enlaces —Quiénes somos, Equipo, I+D+I y Cumplimiento— son exactamente las mismas anclas que ya están en el menú de arriba, así que no agregaban una sola página nueva. En su lugar, la columna "Tecnología" se parte en las dos agrupaciones que el propio sitio usa, "I+D+I" y "Plataformas y formación", que estaban juntas en una lista de nueve. GEOIA entra en el pie: tiene página propia y no se llegaba a ella desde ahí. El pie queda en marca más tres columnas de 5, 6 y 4, y baja de 18 enlaces a 15.
- **El brochure deja de mostrar "100% Comprometidos con el territorio"**, que no es un dato sino una declaración de intenciones, la misma clase de relleno que ya se había sacado del hero del sitio. Quedan tres cifras comprobables —años de experiencia, áreas de especialización y regiones— y la fila pasa a tres columnas. `assests/brochure-geopolis.pdf` se volvió a generar; sigue en tres páginas A4.
- **Metro IA por WhatsApp queda oculto**, por decisión del usuario, en el sitio y en el brochure. Con él, I+D+I tenía cinco tarjetas en una grilla de tres columnas: dos quedaban solas en la segunda fila. Sin él quedan cuatro, y la grilla pasa a dos columnas para que se vean dos y dos, parejas. El bloque no se borra: va comentado en los dos archivos, con la instrucción de cómo devolverlo, porque el proyecto sigue en pie y nada de lo que decía dejó de ser cierto. En el sitio se suma la regla `.srv-grid-2`, que solo usa I+D+I; la grilla de servicios profesionales sigue en tres columnas.
- La bajada de I+D+I decía que el brazo tecnológico lleva el análisis territorial "desde el escritorio del geógrafo hasta el WhatsApp del vecino", y ese WhatsApp era Metro IA. Al ocultarlo quedaba prometiendo algo que ya no se muestra, así que ahora dice "hasta el celular en terreno", que es lo que hace trazo. El cambio va en el sitio y en el brochure, cuyo PDF se volvió a generar: tres páginas A4, sin "Metro IA" ni "WhatsApp" en su texto.
- **"Plataformas y formación" pasa a sección propia, `#productos`.** Era un subtítulo dentro de la sección "Servicios especializados", así que en el esqueleto de la página los productos —que son de la otra línea— colgaban del título de la consultoría. El texto lo aclaraba; la estructura, no. Ahora es una sección al mismo nivel, con el mismo patrón que las otras dos: etiqueta, título a la izquierda y bajada a la derecha. Las cuatro tarjetas y sus textos no cambian. La bajada de Servicios dejaba de tener sentido donde estaba, porque anunciaba "Más abajo, las plataformas y la formación" desde dentro de la misma sección: ahora dice que las plataformas, la formación y la I+D+I van en las secciones siguientes. Se va la regla `.srv-sub`, que solo usaba ese subtítulo.
- El menú suma "Productos" y la entrada "Plataforma" pasa a llamarse **"SITIC"**, que es el nombre del producto y es como ya lo nombran el pie y `trazo.html`. Evita además dos anclas casi iguales: la sección nueva es `#productos` y `#plataforma` sigue siendo la de SITIC, así que los cinco enlaces que apuntaban ahí —el menú, el botón del hero, el pie y dos de `trazo.html`— siguen válidos. El menú queda en diez entradas; verificado que entra a 1440, 1280 y 1100 px, y que bajo 900 px sigue pasando a hamburguesa.

### Removed

- Los íconos de Instagram y de X del pie, que apuntaban a `#`: no hay cuentas que enlazar.
- **El servicio DIA / EIA sale del sitio**, por decisión del usuario: es lo que menos se va a hacer. Se va su tarjeta del inicio, su fila en `/consultoria`, su opción en los dos formularios, su `Offer` del JSON-LD, su enlace del pie y las menciones a DIA/EIA en la descripción, las `keywords` y las metas de Open Graph y Twitter. También sale la Ley 19.300 de la lista de normas de `acerca-de` y la tarjeta del `brochure.html`.
- El bloque de cifras del hero, que después de sacar las de relleno quedaba con un solo dato suelto y un hueco debajo. Con él se van las reglas `.hero-bottom`, `.h-stat-num` y `.h-stat-lbl`, que ya no usaba nadie.
- La bajada de la sección Equipo, que repetía el título ("Tres geógrafos") y adelantaba en una línea las universidades y la experiencia que cada ficha del equipo ya detalla.

No se nombra todavía a Geopolis SpA: mientras no tenga RUT e inicio de actividades no puede facturar, y anunciarla no reduce el riesgo que se está administrando. Nombrarla será una línea por página. Lo que cambia el 1 de enero de 2027 es la Ltda., que pasa a primera categoría y con eso puede facturar; ninguna página publicada afirma nada sobre su documento tributario, así que ese cambio no deja texto falso en el sitio.

## [0.15.0] - 2026-12-31

### Added

- **Separación de las dos líneas comerciales.** El sitio distingue ahora los servicios profesionales que presta Sociedad de Profesionales Geopolis Consultores Limitada (RUT 78.307.503-2) de los productos que se licencian con factura afecta a IVA, para no debilitar la calificación de sociedad de profesionales ante el SII.
- Página `/consultoria` con la línea de servicios profesionales: once encargos con el problema que resuelven, el entregable y la norma que los rige (Ley 21.455, Ley 21.364, LGUC DFL-458, Ley 21.450, Ley 19.300), formulario de cotización con institución, comuna o región, tipo de estudio, plazo y presupuesto referencial, y la aclaración de que no incluye venta ni licencia de software.
- Página `/terminos-sitio`: alcance de la información publicada, estado de las demostraciones, propiedad intelectual, servicios de terceros y disponibilidad.
- Zona local `_licencias/`, **que no se publica**: comparador de los cinco productos licenciables y una ficha por producto (SITIC, Nomade, API de Mapas, Academia y SIG Corporativo) con sus planes, más un borrador de términos de licencia marcado `[REVISAR POR ABOGADO]`. Todos los precios quedan como `[PRECIO]` y la razón social de la SpA tras `[COMPLETAR RUT]`: la SpA está en constitución y el sitio no puede ofrecer licencias de una empresa que todavía no puede facturar.
- `_config.yml` con `exclude: [_licencias]`, para que el build de Jekyll de GitHub Pages no copie esa carpeta al sitio publicado, y `_licencias/assets/guardia.js`, que fuera de `localhost` vacía el documento y redirige al inicio. Ninguna página pública enlaza ni nombra la carpeta, y tampoco aparece en `robots.txt`.
- `/consultoria` y `/terminos-sitio` en el `sitemap.xml`.

### Changed

- El inicio explica la diferencia en la cabecera de Servicios y etiqueta la subsección "Plataformas y formación" como productos que se contratan y facturan por separado. El menú y el pie suman el enlace a `/consultoria`, y el pie declara la razón social, el RUT y el documento tributario de la línea profesional.
- El formulario de contacto del inicio parte por el motivo (consultoría, plataformas o soporte), su lista de servicios refleja el catálogo real de once líneas más las cuatro plataformas, y avisa que los datos los procesa Formspree.
- La métrica "100 % comprometidos con el territorio" se reemplaza por los tres socios geógrafos que firman los estudios, que es un dato verificable.
- `/privacidad` incorpora la Ley 21.719, que rige desde el **15 de octubre de 2027** por el plazo que fijó la Ley 21.855, declara cuánto tiempo se conservan los mensajes del formulario (24 meses), el plazo de 30 días corridos para responder una solicitud y qué no se hace con los datos.

## [0.14.0] - 2026-12-29

### Added

- Nueva línea de servicio **Soluciones basadas en IA**, con página `/soluciones-ia` y tarjeta en Servicios. La página separa tres familias y declara el estado real de cada una: machine learning sobre imagen (en uso), gemelos digitales (en construcción, con SITIC, trazo y teledetección como piezas que todavía no están integradas) y automatización (en uso). Suma las cuatro reglas de trabajo (revisión profesional de toda salida de un modelo, stack abierto en lo que se entrega, método explicable y no confundir describir con predecir) y explica por qué se usa IA aunque ningún instrumento climático chileno la exija. GEOIA se mantiene en I+D+I como la línea de investigación de la que sale este servicio.
- `/soluciones-ia` en el `sitemap.xml`.

## [0.13.0] - 2026-12-29

### Added

- Nueva línea de servicio **Soluciones basadas en la Naturaleza**, con página `/soluciones-naturaleza` y tarjeta en Servicios. La página ordena las intervenciones en tres capas (infraestructura verde, azul y gris), declara de forma explícita hasta dónde llega Geopolis y qué se externaliza (diseño de ingeniería, modelación hidráulica e hidrológica, diseño ecológico, construcción y mantención), lista las metas de la Contribución en adaptación N°5 de la NDC 2025 con sus plazos, nombra las medidas que la Guía Metodológica PACCC del Ministerio del Medio Ambiente marca como SbN, y describe el encargo en cuatro etapas (línea base, terreno, priorización, formulación y seguimiento).
- `/soluciones-naturaleza` en el `sitemap.xml`.

## [0.12.0] - 2026-12-23

### Added

- Página `/trazo` con la ficha de **trazo · por Geopolis**, la app de terreno de la consultora: qué captura, dónde funciona, qué entrega, cómo se conecta con SITIC (terreno → GeoJSON → geoportal), lo que está en desarrollo (formularios georreferenciados, fotos, sincronización y trabajo en equipo) y una tabla de detalles técnicos. La ficha enlaza a la app publicada en `https://trazo.geopolis.cl` desde el aviso de estado y desde el botón "Abrir trazo".
- Tarjeta de trazo en I+D+I, con el ícono del propio producto, el estado "En prueba" y dos enlaces (la ficha y `trazo.geopolis.cl`), más una línea en las características de SITIC que enlaza a la ficha.
- `/trazo` en el `sitemap.xml`.

### Changed

- La grilla de I+D+I pasa de cuatro a tres columnas: con cinco productos, cuatro columnas dejaban una tarjeta sola en la segunda fila.

## [0.11.1] - 2026-12-20

### Changed

- `/territorio-nomade` actualiza su franja de cifras con las de territorionomade.cl: 95 % menos tiempo para armar la base de una comuna (unos 25 minutos en vez de 9 horas), 28,3 GB de datos nacionales que no se descargan (antes 8,3 GB), 99,9 % menos espacio en disco (la comuna típica guarda 26 MB) y más de 80 capas. Las notas explican el cálculo y la medición del servidor de Nomade.

## [0.11.0] - 2026-12-20

### Added

- Los dos plugins muestran su logo propio en la tarjeta de I+D+I y en su página, en lugar de un ícono genérico. El de Nomade (`assests/nomade/nomade-logo.svg`, copiado del plugin) va sobre una placa clara para que se lea en el fondo oscuro.
- Enlaces a la ficha de cada plugin en el repositorio oficial de QGIS (https://plugins.qgis.org/plugins/Nomade/ y https://plugins.qgis.org/plugins/Atalaya/) en las tarjetas y en el cierre de cada página. Mientras no estén publicados ahí, esos enlaces dan error 404.

## [0.10.0] - 2026-12-20

### Added

- Atalaya, el plugin de Geopolis para QGIS sobre amenazas naturales, se suma a I+D+I junto a Territorio Nomade:
  - tarjeta en la sección I+D+I del inicio, que pasa a una grilla de cuatro columnas;
  - página `/atalaya` con las tres preguntas que responde, las cuatro amenazas (tsunami, aluvión, incendio forestal y multiamenaza), lo que entrega, sus fuentes de datos, el aviso de que es un análisis preliminar y un enlace a su código público;
  - logo de Atalaya en `assests/atalaya/` y la página en `sitemap.xml`.

## [0.9.1] - 2026-12-17

### Changed

- `/academia` indica que el módulo de ejemplo es un caso real, elaborado para una propuesta presentada a un organismo público, y ya no nombra la comuna.
  - El demo (`academia/demo/`) tampoco la nombra en sus textos visibles: el aviso, el título del caso, la descripción del mapa, una pregunta del quiz y el mensaje al marcar fuera del mapa. El paquete SCORM se regeneró con estos cambios.

### Fixed

- Las comillas angulares se reemplazan por comillas rectas en todo el sitio: `academia.html`, el demo de la Academia, el playground de la API de Mapas, el brochure, el README y este CHANGELOG.
- La entrada 0.8.0 (programa de voluntariado) se había perdido de este CHANGELOG al resolver un conflicto de merge; se restaura.

## [0.9.0] - 2026-12-17

### Changed

- `/acerca-de` deja de repetir las secciones "Quiénes somos" y "El equipo" del inicio y pasa a tener contenido propio:
  - datos de la empresa: razón social, RUT, fecha de constitución, cobertura y contacto;
  - "Cómo trabajamos", con cuatro principios, entre ellos los resguardos de probidad del voluntariado;
  - una ficha por socio con formación, especialidad, experiencia, LinkedIn y correo. José Córdova-Fredes suma el diplomado en Formulación y Evaluación de Proyectos de la Universidad de Concepción.
- El nombre queda unificado como "Córdova-Fredes", igual que en el inicio, y los datos estructurados pasan a `AboutPage` con la organización, su RUT y sus socios.

## [0.8.0] - 2026-12-17

### Added

- Página `/voluntariado` del programa de voluntariado: Geopolis formula sin costo perfiles de inversión pública para comunas con poco equipo y los acompaña hasta la RS. Incluye qué se ofrece, qué incluye y qué no, los pasos, los resguardos de probidad, la experiencia del equipo y cómo postular (5 cupos al mes, respuesta en menos de 3 días hábiles).
  - Geopolis deja los antecedentes y las respuestas a las observaciones listos; el ingreso al BIP lo hace el municipio.
  - "Cómo postular" termina en un recuadro "Conversemos", cuyo botón abre un correo a José Córdova-Fredes con asunto y campos listos para completar.
- Enlaces al programa desde el menú superior, la tarjeta de Formulación de Proyectos y el pie del inicio, y desde el final de `/formulacion-proyectos`. Entre 901 y 1200 px el menú reduce el espacio entre enlaces para que quepa la nueva opción. La página entra en `sitemap.xml`.

## [0.7.0] - 2026-12-10

### Added

- Bloqueo del clic derecho en todas las páginas del sitio, incluidos los demos y el brochure. Con el clic derecho también se bloquean:
  - el arrastre de contenido;
  - F12;
  - Ctrl+Shift+I/J/C, para abrir las herramientas de desarrollo;
  - Ctrl+U, para ver el código fuente;
  - Ctrl+S, para guardar la página.
- La protección vive en un archivo común, `assests/js/proteccion.js`. Antes solo existía en el inicio, escrita dentro de la página; ahora el inicio también carga el archivo común.

## [0.6.1] - 2026-12-10

### Fixed

- La galería de `/territorio-nomade` muestra solo Quinta Normal. La captura de cobertura de salud a 800 m pasa de Puerto Montt a Quinta Normal, y las pestañas y los textos quedan estandarizados en esa comuna.

## [0.6.0] - 2026-12-10

### Added

- Sección I+D+I en el inicio (`#idi`), en el menú y en el pie, con las líneas de innovación de Geopolis:
  - Territorio Nomade, el plugin para QGIS, enlazado a su página de presentación.
  - GEOIA, en exploración: IA sobre imágenes satelitales para reconocer agua, vegetación y floraciones, y detectar cambios. Se investiga con Google Earth Engine y con el modelo fundacional abierto Clay.
- Página `/territorio-nomade` (`territorio-nomade.html`), presentación del plugin al estilo de GEOIA. Aún no enlaza a territorionomade.cl:
  - Cifras del servicio.
  - Galería con tres capturas de la demo (Quinta Normal y Puerto Montt), en `assests/nomade/`.
  - Comparación entre el trabajo de hoy y el trabajo con Nomade.
  - Qué incluye, por qué QGIS y un botón para pedir probarlo.
- Página `/geoia` (`geoia.html`), enlazada desde la tarjeta GEOIA y en el sitemap:
  - Mapa con los seis casos chilenos.
  - Ejemplos de reconocimiento satelital con su código para el Code Editor de Earth Engine, con botón para copiarlo: agua, desierto florido, vegetación, incendios, cobertura de suelo y nieve.
  - El código del desierto florido lleva el crédito y la licencia MIT de geoia-bloom-huasco.
  - Metro IA por WhatsApp, en diseño: asistente para pasajeros y consultas de geoanálisis para municipios y planificadores.

## [0.5.1] - 2026-12-06

### Changed

- Brochure en PDF actualizado con los servicios del sitio:
  - Catastro de Arbolado Urbano entre los servicios especializados, en lugar de la Plataforma Geoespacial Web.
  - Grupo "Plataformas y formación": Geoportal SITIC, Academia Geopolis, API de Mapas y SIG Corporativo.
  - Sección "Pruébalo en línea" con los cuatro demos públicos y sus enlaces, que en el PDF se pueden abrir.
- El brochure ahora tiene su fuente en `assests/brochure/brochure.html`, con las instrucciones para regenerarlo en el README.

## [0.5.0] - 2026-12-05

### Added

- Demo de la API de Mapas en `api-mapas/demo/`, enlazado desde `api-mapas.html` con el botón "Abrir el playground".
  - Mapa base con teselas vectoriales (MapLibre y OpenFreeMap), con estilo claro, oscuro o a color, y descarga como imagen.
  - Autocompletado y geocodificación de direcciones de Chile (Photon), con el nivel de precisión de cada resultado: número de casa, calle, lugar o zona.
  - Geocodificación inversa al tocar el mapa y zona horaria oficial del punto, con las zonas propias de Magallanes y Rapa Nui.
  - Rutas en auto, a pie y en bicicleta, con puntos arrastrables, y matriz de tiempos y distancias de hasta 6 puntos (OSRM de FOSSGIS).
  - Cada respuesta se ve en formato abierto y en formato compatible con las APIs comerciales de geocodificación, rutas, matriz, autocompletado y zona horaria.
  - Contador de las llamadas de la sesión por tipo de servicio.
  - Prueba de las conversiones de formato: `node scripts/probar-formatos.cjs`.
  - Selector de tema Sistema / Claro / Oscuro.

## [0.4.0] - 2026-12-05

### Added

- Demo de SIG Corporativo en `sig-corporativo/demo/`, enlazado desde `sig-corporativo.html` con los botones "Ver el visor" y "Ver la mesa de soporte".
  - Visor ArcGIS + OGC: las áreas protegidas del SBAP (ArcGIS REST) y un relieve SRTM por WMS en el mismo mapa. Pide solo lo que está a la vista, simplificado según el zoom, filtra por categoría en el servidor y cuenta por categoría con una consulta de estadísticas. Al tocar un área muestra su ficha y el enlace al registro en el servicio.
  - Campo para conectar cualquier capa ArcGIS REST, WMS u OGC API Features, con ejemplos. Avisa cuando el servicio corta la respuesta por su tope de entidades.
  - Registro de cada consulta con su URL, estado, tamaño y tiempo.
  - Mesa de soporte: bolsa de 100 horas, plazos de respuesta y solución por prioridad en horas hábiles (lunes a viernes de 09:00 a 18:00, sin feriados), relojes que se detienen fuera de horario, registro de horas, cumplimiento de plazos, aviso al 80 % de la bolsa e informe en CSV o impreso.
  - Prueba del cálculo de horas hábiles: `node scripts/probar-horas-habiles.cjs`.
  - Selector de tema Sistema / Claro / Oscuro.

## [0.3.0] - 2026-12-05

### Added

- Demo de la Academia en `academia/demo/`: módulo e-learning "El calor en tu barrio", enlazado desde `academia.html` con los botones "Ver demo" y "Descargar paquete SCORM".
  - Pasos con la estructura de un curso real: diagnóstico sin nota, cápsulas con voz del navegador y subtítulos, lectura descargable, infografía, caso práctico, quiz que desbloquea la segunda parte con 60 %, foro, trabajo breve, evaluación final con 70 % y certificado descargable marcado como demo.
  - Mapa de Independencia con la distancia de cada cuadro de 100 m al área verde pública más cercana (OpenStreetMap). Al tocarlo indica el refugio de sombra más cercano y los minutos caminando.
  - El avance se guarda en el navegador y, dentro de un LMS, por SCORM 1.2: estado, nota y datos para retomar.
  - Paquete `descargas/modulo-calor-scorm12.zip`, LMS simulado `prueba-scorm.html` y scripts `generar-datos.mjs` y `empaquetar-scorm.mjs`.
  - Selector de tema Sistema / Claro / Oscuro.

## [0.2.0] - 2026-12-05

### Added

- Tres líneas de servicio nuevas en la sección Servicios del inicio, cada una con su página:
  - `academia.html`: cursos e-learning con contenido local, accesibilidad DUA y paquetes SCORM probados en Moodle.
  - `api-mapas.html`: mapas, geocodificación, autocompletado y rutas sobre software abierto, como alternativa de costo fijo a las suscripciones comerciales.
  - `sig-corporativo.html`: desarrollo y soporte de plataformas SIG sobre ArcGIS Enterprise y .NET o sobre PostGIS, GeoServer y QGIS, con bolsa de horas.
- Grupo "Plataformas y formación" en Servicios, con SITIC y las tres líneas nuevas en una fila de cuatro. Arriba quedan nueve tarjetas en tres filas completas; antes Teledetección quedaba sola.
- Enlaces a las tres páginas en el pie del inicio y en `sitemap.xml`.
- `PLAN.md` con los pasos siguientes de estas líneas.

## [0.1.1] - 2026-12-05

### Fixed

- El visualizador de riesgo de incendio (`visualizador/demo/`) mostraba "Error al cargar datos forestales" y "Error al cargar datos urbanos": `overpass-api.de` responde 502 cuando está saturado y el código leía ese error como si fuera JSON.
  - La comuna de la demo (Arica) usa ahora datos de OpenStreetMap guardados en `data/overpass/`, que se generan con `scripts/generar-cache.mjs`.
  - El resto de las comunas se consulta en vivo y prueba un servidor de respaldo (`maps.mail.ru`) si el principal falla.
  - Las consultas se envían como formulario y viven en `assets/js/consultas.js`, compartido con el generador.
- Al colapsar el panel izquierdo del visualizador quedaba una franja negra de 300 px y el mapa no se ensanchaba: el panel solo se desplazaba con `transform`. Ahora colapsa con margen y el mapa recalcula su tamaño. El botón ☰ ya no tapa el título ni el zoom.

[0.16.2]: https://github.com/dannlebeau/geopolis/compare/v0.16.1...v0.16.2
[0.16.1]: https://github.com/dannlebeau/geopolis/compare/v0.16.0...v0.16.1
[0.16.0]: https://github.com/dannlebeau/geopolis/compare/v0.15.0...v0.16.0
[0.15.0]: https://github.com/dannlebeau/geopolis/compare/v0.14.0...v0.15.0
[0.14.0]: https://github.com/dannlebeau/geopolis/compare/v0.13.0...v0.14.0
[0.13.0]: https://github.com/dannlebeau/geopolis/compare/v0.12.0...v0.13.0
[0.12.0]: https://github.com/dannlebeau/geopolis/compare/v0.11.1...v0.12.0
[0.11.1]: https://github.com/dannlebeau/geopolis/compare/v0.11.0...v0.11.1
[0.11.0]: https://github.com/dannlebeau/geopolis/compare/v0.10.0...v0.11.0
[0.10.0]: https://github.com/dannlebeau/geopolis/compare/v0.9.1...v0.10.0
[0.9.1]: https://github.com/dannlebeau/geopolis/compare/v0.9.0...v0.9.1
[0.9.0]: https://github.com/dannlebeau/geopolis/compare/v0.8.0...v0.9.0
[0.8.0]: https://github.com/dannlebeau/geopolis/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/dannlebeau/geopolis/compare/v0.6.1...v0.7.0
[0.6.1]: https://github.com/dannlebeau/geopolis/compare/v0.6.0...v0.6.1
[0.6.0]: https://github.com/dannlebeau/geopolis/compare/v0.5.1...v0.6.0
[0.5.1]: https://github.com/dannlebeau/geopolis/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/dannlebeau/geopolis/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/dannlebeau/geopolis/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/dannlebeau/geopolis/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/dannlebeau/geopolis/compare/v0.1.1...v0.2.0
[0.1.1]: https://github.com/dannlebeau/geopolis/releases/tag/v0.1.1

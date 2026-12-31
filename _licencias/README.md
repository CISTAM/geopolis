# Zona local: productos y licencias

Esta carpeta es la línea comercial de **Geopolis SpA**: productos que se licencian con factura
afecta a IVA. **No se publica.** Vive en el repo y se ve en localhost para poder trabajarla,
revisarla y mostrarla en una reunión, pero no llega a www.geopolis.cl.

## Por qué no se publica todavía

La SpA está en constitución. Mientras no tenga RUT e inicio de actividades en el SII, el sitio no
puede ofrecer licencias de una empresa que no puede facturar. El sitio público, en tanto, solo
habla de los servicios profesionales de la Ltda.

## Cómo se mantiene oculta

1. `_config.yml` en la raíz lleva `exclude: [_licencias]`. GitHub Pages construye el sitio con
   Jekyll (build legacy, desde `main`, raíz del repo), así que estos archivos **no se copian al
   sitio publicado**. El prefijo `_` de la carpeta ya basta en Jekyll; el `exclude` es el respaldo.
2. `assets/guardia.js` va en el `<head>` de cada página: si el host no es `localhost`, `127.0.0.1`
   ni un archivo abierto con `file://`, vacía el documento y redirige al inicio.
3. **Ninguna página pública enlaza ni nombra esta carpeta.** Tampoco aparece en `robots.txt`: eso
   publicaría la ruta. Se entra escribiendo `/_licencias/` en local.

El punto 1 es la protección real. El 2 es disuasión: si un archivo llegara a producción, su HTML se
podría leer igual con ver el código fuente. Por eso aquí no va nada que no pueda verse nunca:
precios de referencia sí, credenciales, claves o usuarios con privilegios reales no.

## Cómo levantarlo en local

Desde la raíz del repo, no desde esta carpeta:

```sh
uv run python -m http.server 8000
```

Y abrir <http://localhost:8000/_licencias/>. El servidor sirve el repo tal cual, sin pasar por
Jekyll, así que esta carpeta se ve completa. Las rutas `../` a las demos y al sitio público
funcionan igual que en producción.

También sirve abrir los archivos directamente con `file://`: el guardia trata ese caso como local.

## Qué hay aquí

| Archivo | Qué es |
| --- | --- |
| `index.html` | Comparador de los cinco productos y qué se vende en cada uno |
| `sitic.html` | Ficha de producto y planes de licencia de SITIC |
| `nomade.html` | Planes de Nomade y preguntas frecuentes de licencia |
| `api-mapas.html` | Planes de la API de Mapas por peticiones al mes |
| `academia.html` | Licencia del catálogo propio de cursos, por cohorte |
| `sig-corporativo.html` | Bolsa de horas y soporte con niveles de servicio |
| `terminos-licencia.html` | Borrador de términos de licencia, **[REVISAR POR ABOGADO]** |

## Antes de publicar esta línea

Ver el checklist completo en `PLAN.md`, en la raíz. En resumen: SpA constituida, facturador
emitiendo, precios aprobados, términos revisados por abogado y modelo de venta decidido. Recién
entonces se saca `_licencias` del `exclude`, se mueven las páginas a la raíz y se enlazan desde el
menú.

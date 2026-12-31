/* © 2026 Dann LeBeau. Todos los derechos reservados. */
/* Guardia de la zona local.
 *
 * Segunda barrera, no la primera: lo que mantiene esta carpeta fuera de producción es el
 * `exclude` de `_config.yml`. Si un archivo de aquí llegara a publicarse por error, su HTML
 * se podría leer igual con ver el código fuente; esto solo evita que la página quede usable.
 * No pongas aquí nada que no pueda verse: precios de referencia sí, credenciales no. */
(function () {
    var host = location.hostname;
    var local = host === '' ||                       /* archivo abierto con file:// */
                host === 'localhost' ||
                host === '127.0.0.1' ||
                host === '[::1]' ||
                /\.localhost$/.test(host);
    if (local) { return; }
    document.documentElement.innerHTML = '';
    location.replace('/');
})();

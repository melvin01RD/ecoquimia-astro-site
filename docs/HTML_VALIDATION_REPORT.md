# Validación HTML — fase 01.1

La línea base de `html-validate` fue de 42 errores en cuatro páginas prerenderizadas. Se corrigieron las causas en los componentes fuente, sin modificar reglas ni `dist`:

| Defecto | Instancias de línea base | Archivo | Corrección |
|---|---:|---|---|
| Enlaces enfocables bajo `aria-hidden` | 16 | `src/components/Header.astro` | Se eliminó el atributo redundante; el panel cerrado conserva `display:none` mediante su clase. |
| Rol redundante en footer | 4 | `src/components/Footer.astro` | Se retiró `role=contentinfo`, implícito en `<footer>`. |
| Guiones separables en teléfono | 8 | `src/components/Footer.astro` | Se usan guiones no separables en el texto del enlace. |
| Landmarks duplicados | 2 | `src/pages/nosotros.astro` | Se reemplazó el `<main>` interno por un contenedor. |
| Múltiples main | 1 | `src/pages/nosotros.astro` | Se mantiene el main del layout. |
| Espacios finales en texto | 5 | `src/pages/nosotros.astro` | Se retiraron espacios finales. |
| Landmark sin nombre | 1 | `src/pages/politicas/index.astro` | Nombre accesible para la navegación de contenido. |
| `div` dentro de `h2` | 5 | `src/pages/politicas/index.astro` | Contenedores de iconos sustituidos por `span`. |

Tras las correcciones y la actualización de dependencias, `npm.cmd run lint:html` finalizó con código 0. Esta verificación cubre el HTML prerenderizado que coincide con `dist/**/*.html`; las rutas SSR se comprueban separadamente en navegador. No se han desactivado reglas.

# Fase 01.2.A.1: migración de Astro y evaluación de dependencias

**Resultado local: NO-GO de seguridad.** La migración se validó funcionalmente en una copia aislada y se trasladó a la rama de trabajo. Persisten avisos altos en dependencias del proceso de construcción y no se ha evaluado el entorno real de Vercel. Esta certificación no autoriza un despliegue.

## Cambios y compatibilidad

| Elemento | Antes | Candidato validado | Resultado |
|---|---|---|---|
| Astro | 5.18.2 | 7.5.2 | Build SSR y pruebas locales aprobados; el aviso crítico previo ya no aparece en la auditoría actual. |
| @astrojs/vercel | 8.2.11 | 12.0.2 | Build y función SSR local aprobados; persiste aviso transitivo alto en routing-utils. |
| @lucide/astro | 0.544.0 | 1.92.0 | Peer compatible con Astro 7. Los dos iconos sociales retirados se conservan con los mismos trazos y su licencia ISC. |
| Tailwind | 3.4.17 e integración Astro 5.1.5 | Tailwind 3.4.17 mediante PostCSS existente | Se elimina la integración incompatible; se mantienen la configuración y los estilos existentes. |
| sharp / sharp-cli | 0.33.5 / 5.2.0 | 0.35.6 / 6.1.1 | Build aprobado; desaparecen los avisos previos de sharp de la auditoría. |
| Node | 22.x declarado; 24.21.0 local | 24.x declarado; 24.21.0 local | El candidato y el build generado se probaron con Node 24. Debe verificarse la configuración efectiva de Vercel antes de un despliegue autorizado. |

El adaptador genera ahora un objeto con `fetch` en vez de un manejador Node directo. El servidor local de pruebas soporta ambos formatos. La etiqueta accesible de las tarjetas de cotización se deriva de su texto visible; el localizador de prueba se ajustó a ese nombre.

## Validación en copia aislada

| Verificación | Resultado |
|---|---|
| `npm ci` con el lockfile final en otra carpeta aislada | PASS |
| Build de Astro y adaptador | PASS |
| Astro Check | PASS: 0 errores, 10 sugerencias |
| HTML generado en `dist/client` | PASS: 0 errores de html-validate |
| Unitarias, editoriales, integración, timeout y redirección | PASS: 69/69 |
| Playwright, primera y segunda pasadas finales | PASS: 381/381 en cada una, 127 por navegador, sin reintentos |
| Auditoría npm completa | 10: 0 críticas, 4 altas, 6 moderadas |
| Auditoría npm `--omit=dev` | 0 hallazgos; no cubre herramientas de build/SSR |

Una pasada anterior obtuvo 378/381 por una discrepancia de nombre accesible en Cotización en los tres motores. Se corrigió y luego se ejecutaron las dos pasadas completas indicadas. Los correos se probaron con proveedor local simulado; no se enviaron correos reales.

## Riesgos residuales de la auditoría completa

La evidencia completa y los identificadores están en `audit-012a1.json` y `audit-012a1-prod.json`. La auditoría informa paquetes afectados, no un recuento de avisos independientes.

| Paquete y versión | Severidad | Evaluación y estado |
|---|---|---|
| @astrojs/vercel 12.0.2 | Alta | Propagación de routing-utils; abierto. |
| @vercel/routing-utils 6.6.2 | Alta | Depende de path-to-regexp 6.1.0; usado al generar rutas en el build. Abierto. |
| path-to-regexp 6.1.0 | Alta | [GHSA-9wv6-86v2-598j](https://github.com/advisories/GHSA-9wv6-86v2-598j); dependencia fijada por routing-utils. Abierto. |
| tar 7.5.24 | Alta | Introducido por @vercel/nft y node-pre-gyp; múltiples avisos de extracción, incluidos los recogidos en el JSON. Riesgo de build abierto. |
| astro 7.5.2, svgo 4.1.0, css-select 6.0.0 y css-what 7.0.0 | Moderada | Cadena de optimización SVG; la auditoría atribuye avisos a css-what. Abiertos; no se ha demostrado exposición con SVG no confiable. |
| glob 13.0.7 y minimatch 10.2.6 | Moderada | Transitivos de herramientas de desarrollo; avisos de patrones en la evidencia. Abiertos. |

La inspección local no encontró `path-to-regexp`, `@vercel/routing-utils`, `tar` ni `@mapbox/node-pre-gyp` como módulos en la función generada inspeccionada. Esto no demuestra ausencia de riesgo en la plataforma, las rutas generadas o el proceso de build. No se aplicaron overrides ni `npm audit fix --force`; npm propone degradaciones mayores para algunas cadenas, sin evidencia de que sean una solución segura.

## Pendiente antes de cambiar el resultado

Resolver o evaluar con evidencia específica los avisos altos de build y el comportamiento de rutas en Vercel; verificar el runtime Node 24 y realizar la validación de entrega de correo únicamente en un entorno autorizado. La comprobación local no equivale a validar la configuración ni el tráfico de producción.

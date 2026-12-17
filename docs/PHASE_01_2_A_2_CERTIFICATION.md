# Certificación de fase 01.2.A.2

**Resultado: NO-GO de seguridad y de despliegue.** La organización y las comprobaciones funcionales locales pasaron; queda abierto un aviso alto de `tar` en el proceso de construcción y hay siete moderados. La auditoría `--omit=dev` no permite descartar riesgos de build. No se autoriza producción ni se ha validado Vercel Preview.

| Indicador | Antes | Después | Evidencia | Estado |
|---|---|---|---|---|
| Archivos externos en componentes | 18 | 0; 18 reubicados y preservados | `FILE_ORGANIZATION_REPORT.md` | PASS |
| `path-to-regexp` en routing-utils | 6.1.0 | 6.3.0 con override acotado | `npm ls path-to-regexp`, parche conservado | PASS |
| Paquetes críticos / altos / moderados | 0 / 4 / 6 | 0 / 1 / 7 | `evidence/dependencies/audit-phase-01-2-a2.json` | FAIL de seguridad por alto pendiente |
| Dependencias de producción en audit | 0 | 0 | `audit-phase-01-2-a2-prod.json`; no cubre build | PASS con límite |
| Dependencias inválidas | 1 peer inválido | 0 | `npm ls --all`, salida 0 | PASS |
| `npm ci`, build y HTML | Base funcional | Aprobados | Instalación reproducible y `npm run lint:html` | PASS |
| Astro Check | 0 errores, 10 sugerencias | 0 errores, 0 advertencias, 0 sugerencias | `npm run check:astro` | PASS |
| Pruebas complementarias | 69 | 69 aprobadas | `node --test` sobre unitarias, editoriales, integración, timeout y redirección | PASS |
| E2E sin reintentos | 381 por pasada | 381/381 en cada una de dos pasadas; 762/762 | Playwright oficial, 127 por navegador por pasada | PASS |
| Visual | Sin comparación documentada | 35 pares y menú móvil | `VISUAL_REGRESSION_REPORT.md` y `comparison.json`; capturas eliminadas tras su revisión | PASS con límites de entorno |

## Criterios

| Criterio | Resultado | Evidencia o límite |
|---|---|---|
| AC-01 | PASS | Componentes organizados; archivos externos reubicados. |
| AC-02 | PASS | Los seis componentes originales se conservaron durante el traslado. |
| AC-03 | PASS | Inventario individual y duplicados en `FILE_ORGANIZATION_REPORT.md`. |
| AC-04 | PASS | Build y Astro Check aprobados. |
| AC-05 | PASS | Parche aplicado; versión y alcance del override comprobados. |
| AC-06 | PASS | `npm ci` final. |
| AC-07 | PASS | Build local SSR con adaptador Vercel. |
| AC-08 | PASS | 0 errores y 0 advertencias; 0 sugerencias. |
| AC-09 | PASS | `npm run lint:html` terminó sin errores. |
| AC-10 | PASS | Auditoría npm sin críticos. |
| AC-11 | PASS | Alto pendiente documentado, sin considerarlo resuelto. |
| AC-12 | PASS | Peer resuelto mediante dos versiones compatibles; tar y moderados evaluados. |
| AC-13 | PASS | 69/69 pruebas complementarias. |
| AC-14 | PASS | Dos pasadas de 381/381, retries 0. |
| AC-15 | PASS | 35 comparaciones locales, con limitaciones documentadas de fuentes y entorno histórico. |
| AC-16 | PASS | Sin pérdida detectada en escenarios ejecutados; no prueba toda funcionalidad posible. |
| AC-17 | PASS | Sin commit, push, merge ni despliegue durante esta fase. |

## Decisiones independientes

- **Organización:** GO para revisión; componentes preservados y evidencia externa conservada, incluidos archivos locales ignorados.
- **Calidad funcional:** GO local para escenarios ejecutados; no equivale a certificar servicios externos ni envío real de correos.
- **Seguridad de dependencias:** NO-GO; `tar@7.5.24` y siete moderados siguen abiertos. La opción tar 8 es incompatible con el callback de empaquetado del paquete padre.
- **Respaldo en GitHub:** listo para revisión y eventual respaldo autorizado; las capturas se eliminaron tras su revisión y los auxiliares externos ignorados no se incluirían automáticamente.
- **Vercel Preview:** NO-GO hasta evaluar el riesgo alto en el build y contar con autorización separada. No se ha verificado el entorno remoto.
- **Producción:** NO-GO; seguridad, configuración remota y entrega real de correo están pendientes de validación autorizada.

El detalle de versiones, limitaciones y alternativas está en `REMAINING_DEPENDENCIES.md`. La comparación visual bloqueó recursos externos y la referencia se construyó con Node 24 aunque declaraba Node 22; consultar `VISUAL_REGRESSION_REPORT.md` antes de extrapolar sus resultados.

# Certificación de la subfase 01.2.A

**NO-GO.** El timeout se implementó y verificó y se redujeron los avisos del árbol de dependencias. Los avisos críticos de Astro usado para SSR y del adaptador Vercel siguen abiertos y requieren una migración coordinada o evidencia específica de no aplicabilidad. Esta valoración es independiente de los pendientes de SEO, rendimiento, responsive y accesibilidad de la siguiente subfase y no autoriza producción.

| Indicador | Antes | Después | Objetivo | Estado |
|---|---|---|---|---|
| Timeout real de proveedor | Sin límite de servidor | AbortController y 504 en ambos endpoints | Cancelación y recuperación | PASS, sujeto a regresión final |
| Transporte simulado | Excepción sintética | 12 pruebas HTTP con servidor local, 12 PASS | Sin respuesta, tardía, error y éxito | PASS |
| Formularios | Sin prueba específica de 504 | 6 ejecuciones en tres motores, 6 PASS | Recuperación y no duplicación mientras procesa | PASS |
| npm total | 56 hallazgos | 48: 4 críticas, 34 altas, 6 moderadas, 4 bajas | Evaluar y remediar | FAIL |
| npm omit=dev | 8 altas | 0 hallazgos en proyecto principal | 0 críticas y altas | PASS con límite: Astro y Vercel participan en el build SSR aunque estén en devDependencies |
| Astro y Vercel | Astro 5.18.2, adaptador 8.2.11 con avisos | Migración mayor aislada rechazada por conflictos peer | Riesgo SSR resuelto o evaluado | FAIL |
| Regresión principal | 125 casos por motor | Dos pasadas finales de 127 por motor, 381/381 cada una | Dos pasadas sobre estado final | PASS |

| Criterio | Estado | Evidencia o trabajo pendiente |
|---|---|---|
| AC-A01 | PASS | Build final aprobado. |
| AC-A02 | PASS | Astro Check final: 0 errores, 14 sugerencias. |
| AC-A03 | PASS | Validación del HTML prerenderizado final: 0 errores. |
| AC-A04 | FAIL | Los avisos de Astro y adaptador usados para SSR siguen abiertos; el candidato Astro 7/adaptador 12 no resolvió los peers actuales. |
| AC-A05 | FAIL | La matriz está en DEPENDENCY_REMEDIATION.md; falta concluir la aplicabilidad de los avisos SSR y del entorno de despliegue. |
| AC-A06 | PASS | `tests/mail-timeout.test.mjs`: proveedor pendiente y tardío cerraron conexión y devolvieron 504 en Contacto. |
| AC-A07 | PASS | Los mismos escenarios pasaron para Cotización. |
| AC-A08 | PASS | Seis ejecuciones Playwright de 504, recuperación y doble envío pasaron. |
| AC-A09 | PASS | Unitarias 18/18, editoriales 8/8, integración 30/30, timeout 12/12, redirección y 381/381 ejecuciones por pasada. |
| AC-A10 | PASS | Dos pasadas completas consecutivas con el lockfile final: 381/381 cada una, sin reintentos. |

La cancelación no garantiza que un proveedor no haya aceptado el correo antes de perder la respuesta. No se envió correo real ni se modificó producción.

# Certificación local — fase 01.1

**Recomendación: NO-GO.** Persisten riesgos de dependencias y faltan verificaciones requeridas. Las pruebas locales con un proveedor simulado no demuestran la entrega real de correos en un entorno autorizado.

| Indicador | Antes | Después | Objetivo | Estado | Evidencia |
|---|---:|---:|---|---|---|
| Build | PASS | PASS | PASS | PASS | `npm.cmd run lint:html` reconstruye el sitio |
| Astro Check | 0 errores | 0 errores, 13 sugerencias | 0 errores | PASS | `npm.cmd run check:astro` |
| HTML generado | 42 errores | 0 | 0 | PASS | [HTML_VALIDATION_REPORT](HTML_VALIDATION_REPORT.md) |
| Auditoría total npm | 61: 4 críticas, 47 altas, 8 moderadas, 2 bajas | 56: 4 críticas, 40 altas, 8 moderadas, 4 bajas | Evaluación y corrección | FAIL | [DEPENDENCY_AUDIT](DEPENDENCY_AUDIT.md) |
| npm `--omit=dev` | 13: 0 críticas, 8 altas, 5 moderadas | 10: 0 críticas, 8 altas, 2 moderadas | 0 críticas y altas | FAIL | `audit-production-final.json`; clasificación npm, no análisis completo del bundle |
| Unitarias / editoriales | 18 / 8 PASS | 18 / 8 PASS | 18 / 8 | PASS | Comandos de pruebas |
| Integración | NOT RUN | 30 PASS | 30 PASS | PASS | [API_INTEGRATION_REPORT](API_INTEGRATION_REPORT.md); timeout real pendiente |
| E2E | 71 en Chrome | 125 pruebas en cada motor, dos pasadas de 375 PASS | 100 escenarios únicos con distribución requerida | NOT RUN | Falta auditar unicidad, distribución y fichas completas |
| Navegadores | Chrome | Dos pasadas, 125 PASS por motor | 3 motores | PASS | [CROSS_BROWSER_REPORT](CROSS_BROWSER_REPORT.md) |
| Accesibilidad | Sin axe | 5 páginas sin hallazgos críticos/serios en axe por motor | Sin graves y revisión manual | NOT RUN | [ACCESSIBILITY_REPORT](ACCESSIBILITY_REPORT.md); revisión manual y otras rutas pendientes |
| Responsive | 10 tamaños en Cotización | Misma cobertura automatizada | 7 páginas, zoom y revisión visual | NOT RUN | [RESPONSIVE_REPORT](RESPONSIVE_REPORT.md) |
| Lighthouse móvil | Sin mediciones | Performance 95–97; LCP 2,47–2,90 s | Performance ≥90, LCP ≤2,5 s | FAIL | [PERFORMANCE_REPORT](PERFORMANCE_REPORT.md): LCP excedido en Inicio, Contacto y Cotización |
| Lighthouse escritorio | Sin mediciones | Performance 99–100; LCP 0,72–0,93 s | Performance ≥90, LCP ≤2,5 s | PASS | [PERFORMANCE_REPORT](PERFORMANCE_REPORT.md) |
| SEO | Sin medición Lighthouse | SEO Lighthouse 100 en las ocho combinaciones | Validación técnica completa | NOT RUN | Faltan validaciones de sitemap, marcado y rutas; [SEO_REPORT](SEO_REPORT.md) |

## Criterios

| Criterio | Estado | Evidencia y trabajo restante |
|---|---|---|
| AC-01 | PASS | Build local completado. |
| AC-02 | PASS | Astro Check sin errores. |
| AC-03 | NOT RUN | Cero errores en el HTML prerenderizado examinado; el HTML SSR requiere comprobación complementaria. |
| AC-04 | NOT RUN | `npm audit --omit=dev` informa cero críticas; falta evaluar si el bundle generado incorpora componentes clasificados como desarrollo. |
| AC-05 | FAIL | Ocho altas en `--omit=dev`; npm propone migraciones mayores para algunas dependencias. Revisar aplicabilidad y compatibilidad. |
| AC-06 | PASS | 18 pruebas unitarias aprobadas. |
| AC-07 | PASS | 8 pruebas editoriales aprobadas. |
| AC-08 | PASS | 30 pruebas de integración aprobadas; timeout simulado como excepción. |
| AC-09 | NOT RUN | Hay 125 pruebas por motor, pero falta verificar que la distribución y unicidad satisfagan los mínimos exigidos. |
| AC-10 | PASS | Primera pasada 125/125 Chromium. |
| AC-11 | PASS | Primera pasada 125/125 Firefox. |
| AC-12 | PASS | Primera pasada 125/125 WebKit. |
| AC-13 | NOT RUN | La regla y los endpoints pasan; `tests/phone-native.mjs` verificó 38 condiciones nativas por motor en ambos formularios. Aún falta una revisión integral de límites y flujos para declarar certificación completa. |
| AC-14 | NOT RUN | Proveedor simulado aprobado; falta demostrar cancelación real de una solicitud de proveedor pendiente y completar la cobertura funcional. |
| AC-15 | NOT RUN | 30 cambios de servicio, recarga y navegación probados en los tres motores; falta validar los enlaces individuales desde todas las tarjetas del catálogo. |
| AC-16 | NOT RUN | Se midió desbordamiento en Cotización; faltan páginas, solapamientos, capturas revisadas y zoom. |
| AC-17 | NOT RUN | Axe en cinco páginas sin hallazgos críticos o serios; faltan otras páginas y revisión manual. |
| AC-18 | PASS | Se ejecutaron 24 mediciones y se documentaron medianas. El LCP móvil incumple el objetivo en tres páginas. |
| AC-19 | NOT RUN | Se verificaron canonical y metadatos de cinco páginas; queda validar sitemap, marcado y resto del alcance. |
| AC-20 | NOT RUN | Dos pasadas de la suite actual aprobadas; falta completar y repetir la cobertura funcional exigida. |
| AC-21 | FAIL | Persisten ocho hallazgos altos npm de producción y no se ha completado la evaluación de aplicabilidad. |
| AC-22 | NOT RUN | Informes creados, pero fichas por caso, mediciones y evidencias completas siguen pendientes. |
| AC-23 | PASS | Trabajo local; no se realizaron commit, push, merge ni despliegue. |

Las condiciones NOT RUN no se atribuyen automáticamente a defectos de producto. La alternativa ejecutada es la suite automatizada disponible, cuya cobertura y límites se documentan por separado. Para cerrar esta fase hay que terminar las verificaciones pendientes, tratar los avisos residuales y volver a ejecutar la regresión completa sobre el build final.

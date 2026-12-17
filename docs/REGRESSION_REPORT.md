# Informe de regresión

## Fase 01.2.A.2

Sobre el build local posterior al parche, a la resolución del peer y a las correcciones de calidad: `npm ci`, build y validación HTML PASS; Astro Check 0 errores, 0 advertencias y 0 sugerencias; 69/69 pruebas complementarias PASS. Playwright con la configuración oficial y retries 0: primera pasada 381/381 y segunda pasada consecutiva 381/381 (127 por navegador). Se utilizaron proveedores simulados, sin enviar correos reales. Los detalles de la comparación visual están en `VISUAL_REGRESSION_REPORT.md`; el hallazgo alto de `tar` continúa abierto y se analiza en `REMAINING_DEPENDENCIES.md`.

## Fase 01.2.A.1

La migración de Astro se validó en copia aislada: dos pasadas completas de 381/381 ejecuciones, 127 por motor y sin reintentos; build, HTML, Astro Check y 69 pruebas de Node aprobados. La primera prueba exploratoria detectó tres fallos de accesibilidad en Cotización que se corrigieron antes de las dos pasadas definitivas. El detalle y los riesgos de dependencias pendientes están en `PHASE_01_2_A_1_CERTIFICATION.md`.

- Suite editorial: 8 PASS tras el build inicial actualizado.
- Validación telefónica unitaria: 18 PASS, 0 FAIL.
- Build local: PASS. Astro check: 0 errores, 13 sugerencias.
- `npm run lint:html`: FAIL, 42 errores en HTML generado, incluidos elementos enfocables bajo `aria-hidden`, contenido inválido dentro de encabezados y landmarks. Requieren revisión y corrección; no se ha establecido una comparación con el estado inicial.
- Playwright/Chrome: una pasada completa de 71 casos obtuvo 70 PASS y 1 FAIL por un localizador de prueba que dejó de coincidir cuando cambió el nombre accesible del menú. Tras corregirlo, una pasada completa obtuvo 71 PASS, 0 FAIL. La primera ejecución se interrumpió tras encontrar un problema en la prueba de 404, que se cambió para comprobar el código HTTP sin navegar a una respuesta vacía del servidor de pruebas.
- Dos pasadas consecutivas de la suite actual obtuvieron 71 PASS y 0 FAIL en Chrome, sin reintentos. La integración de correo simulado, Firefox y WebKit están pendientes. Esta suite no cubre los mínimos exigidos por módulo, por lo que no se declara estabilidad integral.

## Fase 01.1

Sobre el build actualizado: 18 pruebas unitarias y 8 editoriales PASS; 30 pruebas de integración PASS con Resend simulado; y dos pasadas consecutivas de 125 pruebas por cada uno de Chromium, Firefox y WebKit, sin reintentos: 375/375 PASS por pasada. Una comprobación adicional del patrón HTML nativo obtuvo 38/38 por motor. La cobertura funcional exigida, el timeout real del proveedor, la revisión manual responsive y de accesibilidad y las fichas individuales siguen pendientes. Lighthouse se documenta por separado; tres LCP móviles exceden 2,5 s. La validación de HTML prerenderizado pasó con cero errores.

## Fase 01.2.A

Con el lockfile final y el build actualizado: build y validación HTML PASS; Astro Check con 0 errores y 14 sugerencias; 18 pruebas unitarias, 8 editoriales, 30 de integración, 12 de timeout y una prueba de redirección PASS. Playwright: dos pasadas consecutivas de 127 pruebas por motor, 381/381 ejecuciones por pasada, sin reintentos. El proveedor de correo fue simulado localmente. El resultado de seguridad de esta subfase sigue siendo NO-GO por los avisos SSR detallados en `DEPENDENCY_REMEDIATION.md`.

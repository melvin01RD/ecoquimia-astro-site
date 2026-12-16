# Auditoría QA de Ecoquimia

Estado: **NO-GO**. La auditoría y la regresión solicitadas no están completas; no se ha certificado el sitio para despliegue.

El proyecto usa Astro 5, TypeScript, adaptador Vercel y npm. Se revisaron formularios, endpoints, configuración y estructura. El estado inicial de Git estaba limpio. No se encontró Ecoquimia-QA.patch. La primera ejecución de la prueba editorial usó artefactos antiguos y falló 6 de 8; tras reconstruir el código inicial pasó 8 de 8. El build inicial y el final finalizaron correctamente fuera del aislamiento; el entorno local tiene Node 24 y el proyecto declara Node 22.

Se centralizó la validación telefónica, se añadieron validaciones del servidor y sincronización de servicios, enlaces de contacto y controles de errores. El build final y astro check finalizaron; este último reportó cero errores y 13 sugerencias. Las pruebas unitarias de teléfono pasaron 18 de 18. La suite de navegador está en `tests/e2e` y sus resultados deben consultarse en el informe Playwright generado; no sustituye la cobertura mínima por módulo solicitada.

Pendiente: pruebas reales del backend con correo simulado, los escenarios mínimos por módulo, Firefox y WebKit, revisión manual de accesibilidad y responsive, y Lighthouse antes/después. La suite actual pasó dos veces en Chrome, pero no satisface la cobertura exigida. La validación HTML falla con 42 errores. El registro npm informó 61 vulnerabilidades (2 bajas, 8 moderadas, 47 altas, 4 críticas); se necesita evaluar su alcance y corregirlas antes de recomendar despliegue. No se enviaron correos reales ni se modificó producción.

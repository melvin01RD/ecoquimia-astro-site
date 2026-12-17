# Casos de prueba

Los casos identificados y ejecutables están en `tests/e2e/regression.spec.ts` y `tests/phone-validation.test.mjs`. La suite de navegador diseña 71 casos: 8 rutas, 18 valores telefónicos, 30 transiciones entre servicios, 10 tamaños de viewport y 5 casos adicionales. Las ejecuciones por navegador no se cuentan como casos distintos. Esta distribución todavía no cumple los mínimos por módulo ni todos los campos documentales requeridos; los casos adicionales pendientes son NOT RUN.

Fase 01.1: se añadieron 32 casos de formularios en `forms-extra.spec.ts` y 22 casos de accesibilidad, SEO, enlaces y navegación en `quality.spec.ts`: 125 pruebas identificadas por navegador. La primera pasada completa aprobó las 375 ejecuciones. Algunos casos son variantes paramétricas y no se ha certificado aún que todos cumplan el criterio de unicidad y distribución funcional del encargo; siguen faltando las fichas individuales completas.

Las pruebas de teléfono tienen datos sintéticos y esperan aceptación o rechazo según el valor. Las transiciones esperan que URL, desplegable y tarjeta seleccionada coincidan tras recargar, preservando el parámetro adicional. Las pruebas responsive comprueban desbordamiento horizontal, no solapamientos ni zoom. El informe HTML y las trazas de Playwright contienen evidencia de las ejecuciones efectivas.

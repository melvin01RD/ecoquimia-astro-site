# Pruebas entre navegadores

Se instalaron Chromium, Firefox y WebKit mediante Playwright. Las pruebas previas de la fase anterior se ejecutaron solo en Chrome. Dos regresiones consecutivas de esta fase sobre el build actualizado obtuvieron 125/125 PASS en cada motor, 375 ejecuciones por pasada, con cero reintentos. Las ejecuciones en navegadores distintos no añaden escenarios únicos. La cobertura no satisface todavía la matriz completa de responsive, accesibilidad y escenarios por módulo.

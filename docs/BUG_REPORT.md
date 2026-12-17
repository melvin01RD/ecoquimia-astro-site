# Registro de defectos

| ID | Severidad / prioridad | Causa y solución | Regresión / estado |
|---|---|---|---|
| BUG-001 | Alta / alta | El patrón HTML perdía escapes y el servidor no validaba el teléfono. Se utiliza una regla compartida y se normaliza. | `phone-validation.test.mjs` y TEL en Playwright; validación integral pendiente. |
| BUG-002 | Alta / alta | Contacto no validaba el teléfono en el servidor. Ahora acepta vacío y valida el valor suministrado. | Pruebas de integración de endpoint pendientes. |
| BUG-003 | Alta / alta | El desplegable no actualizaba la URL. Se sincronizan selección, historial y tarjetas. | Casos SERV de Playwright; resultados sujetos al informe de ejecución. |
| BUG-004 | Media / media | Los datos de contacto eran texto. Se añadieron enlaces con constantes centralizadas. | Caso CONTACTO de Playwright; resultado sujeto al informe de ejecución. |
| BUG-005 | Media / media | El JSON-LD tenía horas expresadas incorrectamente y datos de dirección no verificados. Se corrigieron horas y retiraron datos no verificados. | Revisión de datos estructurados pendiente. |
| BUG-006 | Alta / alta | Cotización mostraba literalmente `error` de una respuesta HTTP, lo que podía exponer detalles internos. Se sustituyó por un mensaje genérico y se conservan los datos. | `forms-extra.spec.ts`, respuestas simuladas 400 y 500: PASS en la primera regresión de tres motores. |
| BUG-007 | Alta / alta | Axe identificó nombres accesibles que no incluían el texto visible del enlace de marca y las tarjetas. Se incluyen sus textos visibles en los nombres. | `quality.spec.ts`: PASS en las cinco páginas y tres motores en la primera regresión. |
| BUG-008 | Alta / alta | Dos encabezados de Nosotros heredaban un color con contraste insuficiente. Se usa un color oscuro explícito. | `quality.spec.ts`: PASS en los tres motores en la primera regresión. |

No se consideran cerrados hasta completar la regresión y las comprobaciones de integración correspondientes.

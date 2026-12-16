# Timeout del servicio de correo — fase 01.2.A

`src/lib/mailer.ts` utiliza `AbortController` y pasa su señal al transporte HTTP de Resend. El límite predeterminado es de 10 000 ms; `MAIL_TIMEOUT_MS` permite un valor entre 50 y 12 000 ms. Un valor ausente, no numérico o fuera del rango usa el valor predeterminado. El temporizador se libera en `finally`; no se añade ningún reintento automático. Ambos endpoints devuelven HTTP 504 con mensajes genéricos en caso de agotamiento, sin datos internos.

`node --test tests/mail-timeout.test.mjs` ejecutó 12 pruebas PASS contra los endpoints reales del build y un servidor HTTP local simulado. Para cada endpoint se comprobaron éxito, respuesta lenta dentro del límite, falta de respuesta, respuesta tardía, conexión rechazada y error 500. Con un límite sintético de 300 ms, los casos pendientes terminaron aproximadamente en 320–330 ms; el servidor comprobó el cierre de la conexión. Cada solicitud válida produjo una llamada al proveedor simulado, sin reintentos. Las 30 pruebas de integración existentes también pasaron.

`tests/e2e/mail-timeout.spec.ts` comprobó en Chromium, Firefox y WebKit que un 504 conserva los datos, restablece el botón, muestra texto en español sin detalles internos y evita una segunda solicitud mientras la primera está pendiente. Esa prueba simula la respuesta HTTP del endpoint; la cancelación real se verifica por separado en la prueba de transporte.

La cancelación de una conexión HTTP no garantiza que el proveedor no haya aceptado el mensaje antes de que se pierda su respuesta. Un reintento manual posterior podría duplicarlo; no se afirma entrega exactamente una vez. No se enviaron correos reales ni se contactó al proveedor de producción. La entrega real requiere validación separada en un entorno autorizado.

# Integración de formularios — fase 01.1

`node --test tests/api-integration.test.mjs`: 30 PASS, 0 FAIL sobre el build local actualizado. La prueba invoca los endpoints SSR mediante HTTP local y sustituye exclusivamente `fetch` del proveedor Resend; cualquier otra solicitud mediante ese mecanismo se rechaza. Se usan credenciales y datos sintéticos y no se envía correo real.

Los casos INT-CON-001 a 015 e INT-COT-001 a 015 cubren los valores válidos e inválidos indicados en el encargo, normalización, contenido de correo, cantidad de llamadas, honeypot, error del proveedor y una excepción simulada de tipo timeout. Los inválidos reciben 400 y no llaman al proveedor; los errores simulados reciben 500 sin detalles internos en la respuesta.

La prueba de asunto inválido utiliza más de 150 caracteres, ya que el contrato del endpoint conserva el asunto opcional para compatibilidad. El frontend lo exige. El código del proveedor ya no registra el contenido del error ni la dirección remitente.

Limitación: la excepción de timeout es simulada inmediatamente. No se ha demostrado un límite de tiempo del lado del servidor para un proveedor que nunca responde; el formulario sí dispone de límite de tiempo en el navegador. Falta también validar la entrega real en un entorno autorizado, que no forma parte de estas pruebas.

La comprobación independiente `node tests/phone-native.mjs` verificó el `pattern` renderizado y la obligatoriedad en ambos formularios: 38 comprobaciones por motor, 114 PASS entre Chromium, Firefox y WebKit.

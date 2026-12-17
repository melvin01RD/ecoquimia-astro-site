# Ecoquimia | Validación local de dependencias
Base: melvin01RD/ecoquimia-astro-site, feature/astro-migration, 304b3847b4c17426d724e6c870313ec55892807f.
Node 24.24.0, npm 11.21.3, Linux. Sin publicación ni despliegue.

## Aplicación
Guardar Ecoquimia-deps.patch en la raíz del repositorio. En la rama indicada, ejecutar git apply --check Ecoquimia-deps.patch y, si termina correctamente, git apply Ecoquimia-deps.patch. Instalar con npm ci. Repetir npm audit y npm audit --omit=dev. Ejecutar npm run lint:html, npm run check:astro y la suite Playwright en el entorno de destino.
El parche cambia únicamente package.json y package-lock.json. Los archivos de configuración de pruebas de este ZIP son evidencia temporal y no forman parte del parche.

## Resultado
Se fija path-to-regexp 6.3.0 para la solicitud exacta de 6.1.0 bajo @vercel/routing-utils. Retirar la excepción cuando Vercel actualice su dependencia.
audit.json contiene la línea base. safe-audit.json y safe-prod.json corresponden al parche. El total de paquetes con avisos pasa de 10 a 8. Los altos bajan de 4 a 1. @astrojs/vercel conserva un aviso moderado heredado de Astro.
tar 7.5.24 permanece abierto. Se descartó forzar tar 8.1.9 porque @mapbox/node-pre-gyp 2.0.3 usa la interfaz de callbacks de tar 7. Revisar nuevas versiones compatibles del paquete padre.
base.log y tree.log muestran el conflicto previo de la dependencia opcional de unstorage con @vercel/functions 4.0.1. npm ls --all termina con ELSPROBLEMS. El árbol aún requiere revisión antes de producción.

## Evidencias de pruebas
safe.log contiene la instalación, validación de HTML con build, 69 pruebas de Node y Astro Check.
cr1/2, fire1/2 y web1/2 contienen las pasadas finales de Chromium 158 (binario de @sparticuz/chromium), Firefox 162 y WebKit 27.2. Se usaron puertos y directorios de salida separados. Una ejecución preliminar de Chromium perdió un archivo de traza al compartir carpeta de salida con otra ejecución. Después se repitieron ambas pasadas en directorios independientes por motor.
En Firefox y WebKit se bloquearon las solicitudes externas con local-fixture.ts para evitar las esperas de recursos externos. Se conservaron los escenarios, las aserciones y la aplicación. Se usó una copia temporal de los archivos tests/e2e con la importación de test y expect dirigida a ./local-fixture. El resultado no certifica servicios externos, renderizado de fuentes externas ni entrega real de correo.

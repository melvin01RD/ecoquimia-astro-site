# Dependencias pendientes — fase 01.2.A.2

## Estado comprobado

El parche externo sobre `304b384` pasó `git apply --check` y se aplicó. Su override limita `path-to-regexp` 6.3.0 a la dependencia 6.1.0 solicitada por `@vercel/routing-utils`. `npm ls path-to-regexp` confirma el resultado. El override debe revisarse cuando el proveedor actualice su dependencia.

La auditoría posterior en `docs/evidence/dependencies/audit-phase-01-2-a2.json` informa 8 paquetes afectados: 0 críticos, 1 alto y 7 moderados. La auditoría `--omit=dev` informa cero; no incluye herramientas de build. No se usa `npm audit fix --force`.

## INC-001: tar

`@astrojs/vercel@12.0.2` → `@vercel/nft@1.11.23` → `@mapbox/node-pre-gyp@2.0.3` → `tar@7.5.24`: alta, pendiente. El registro npm consultado ofrece como últimas versiones estables esos padres y `node-pre-gyp` requiere `tar ^7.4.0`. En una copia aislada, `tar` 7 empaquetó y extrajo un archivo seguro; `tar@8.1.9` no invocó el callback de `tar.create` que utiliza `@mapbox/node-pre-gyp/lib/package.js`. Forzar 8 rompería ese flujo: se conserva 7, sin ocultar el riesgo de archivos no confiables durante el build. Revisar una futura versión compatible del paquete padre. La prueba local no demuestra seguridad del servicio de build de Vercel.

Fuentes: [@mapbox/node-pre-gyp en npm](https://www.npmjs.com/package/@mapbox/node-pre-gyp), [@vercel/nft](https://github.com/vercel/nft) y [código del empaquetado de node-pre-gyp](https://github.com/mapbox/node-pre-gyp/blob/master/lib/package.js).

## INC-002: peer de unstorage

`unstorage@1.17.6` declara el peer opcional `@vercel/functions ^2.2.12 || ^3.0.0`, mientras `@astrojs/vercel@12.0.2` necesita `^4.0.0`. Se añadió `@vercel/functions@^3.13.0` como dependencia de desarrollo para resolver el peer; el adaptador conserva su propia versión 4.0.3. Una copia aislada pasó `npm ci`, `npm ls --all`, build y 69 pruebas; en la rama, `npm ci` y `npm ls --all` también pasaron. El costo es mantener dos versiones; retirar la dependencia directa cuando el peer de unstorage admita la versión del adaptador. No se degradó el adaptador ni se empleó `--force` o `--legacy-peer-deps`.

Fuente: [definición de drivers y peer de unstorage](https://github.com/unjs/unstorage/blob/main/src/_drivers.ts).

## INC-003: moderados

| Paquete | Cadena o aplicación | Estado |
|---|---|---|
| `css-what@7.0.0` | Parsing de selectores en optimización SVG; GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942 y GHSA-9j36-46c5-8qff | Abierto; `svgo@4.1.0` exige `^7.0.0`. No se ha demostrado procesamiento de SVG hostil. |
| `css-select@6.0.0`, `svgo@4.1.0` | Propagan avisos de css-what | Abiertos, mismo árbol. |
| `astro@7.5.2`, `@astrojs/vercel@12.0.2` | Propagan la cadena SVG | Abiertos; el criterio `omit=dev` no basta para descartar build o SSR. |
| `glob@13.0.7`, `minimatch@10.2.6` | Herramientas `html-validate` y `sharp-cli`; patrones de archivos | Abiertos en herramientas de desarrollo. `sharp-cli@6.1.1` fija `glob 13.0.x`, cuya última versión consultada era 13.0.7. |

Las versiones y avisos pueden cambiar; la evidencia JSON registra la consulta efectiva. No se han hecho pruebas contra producción ni correo real.

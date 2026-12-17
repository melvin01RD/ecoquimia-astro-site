# Regresión visual — fase 01.2.A.2

Se comparó el build local actual con una copia aislada de `6c76c4e`: Inicio, Nosotros, Servicios, Contacto, Cotización, Políticas y `/404`, en 375×812, 390×844, 768×1024, 1366×768 y 1920×1080. Se generaron 35 pares de capturas de página completa y el menú móvil abierto en ambos anchos móviles. Las imágenes y hojas de contacto fueron eliminadas tras su revisión; se conserva `docs/evidence/regression/phase-01-2-a2-visual/comparison.json` con los resultados.

Se inspeccionaron las hojas de contacto y los menús abiertos: no se observó una regresión visual evidente en la composición, los botones, las tarjetas, los formularios, el header, el footer o WhatsApp. Las alturas coinciden en los 35 pares y `/404` responde 404 en ambos. En Inicio y Servicios se observan diferencias de píxeles concentradas en imágenes, coherentes con la distinta optimización de imágenes entre builds; no se identificó un cambio de contenido ni de disposición en las hojas de contacto.

| Página | Rango de píxeles distintos en cinco tamaños |
|---|---:|
| Inicio | 0,782–2,988 % |
| Nosotros | 0 % |
| Servicios | 1,080–3,703 % |
| Contacto | 0 % |
| Cotización | 0,005–0,015 % |
| Políticas | 0–0,002 % |
| 404 | 0 % |

El porcentaje cuenta píxeles cuyo mayor cambio de canal RGB supera 16; no es una medida de defectos ni demuestra equivalencia perceptual. La comparación es Chromium local con movimiento desactivado. Se bloquearon recursos externos en ambas versiones para obtener una comparación repetible: esto **no valida las fuentes externas ni su renderizado real**. La referencia histórica declara Node 22, pero se construyó localmente con Node 24.21.0, por lo que no replica exactamente su entorno original. El primer intento de comparar una ruta inexistente produjo una página vacía en el servidor local antiguo; se repitió la comparación usando la ruta explícita `/404`, que ambos servidores renderizan.

El script reproducible es `tests/helpers/visual-regression.mjs`; requiere una copia histórica ya construida. Guarda las capturas y hojas de contacto en un directorio temporal bajo `playwright/.cache/`, ignorado por Git, e imprime su ruta; admite un directorio opcional para conservar `comparison.json`. No se ha comparado un despliegue real ni sustituye la revisión en dispositivos físicos.

# Rendimiento Lighthouse — fase 01.1

Las siguientes son medianas de tres mediciones de laboratorio con Lighthouse sobre la vista previa local del build de esta fase. No existe una línea base comparable registrada de la versión anterior; no se afirma una mejora antes/después. Las puntuaciones dependen del equipo y de la red. INP de campo requiere datos reales y no se certifica aquí.

| Página | Perfil | Performance | Accesibilidad | Buenas prácticas | SEO | LCP ms | CLS | FCP ms | TBT ms | Speed Index ms | Bytes | Solicitudes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| inicio | mobile | 96 | 100 | 100 | 100 | 2711.56 | 0.01 | 1645.77 | 0 | 1645.77 | 492891 | 14 |
| servicios | mobile | 97 | 98 | 100 | 100 | 2474.85 | 0 | 1628.33 | 0 | 1628.33 | 426443 | 13 |
| contacto | mobile | 95 | 98 | 100 | 100 | 2896.57 | 0 | 1649.22 | 0 | 1649.22 | 702882 | 26 |
| cotizacion | mobile | 96 | 98 | 100 | 100 | 2720.83 | 0 | 1628.04 | 0 | 1628.04 | 236441 | 9 |
| inicio | desktop | 99 | 100 | 100 | 100 | 728.7 | 0.05 | 541.68 | 0 | 622.88 | 492891 | 14 |
| servicios | desktop | 100 | 98 | 100 | 100 | 718.06 | 0 | 545.6 | 0 | 645.64 | 427053 | 13 |
| contacto | desktop | 99 | 98 | 100 | 100 | 906.59 | 0.01 | 574.58 | 0 | 807.95 | 1008504 | 81 |
| cotizacion | desktop | 99 | 98 | 100 | 100 | 934.71 | 0 | 570.38 | 0 | 577.69 | 237051 | 9 |

Los informes JSON individuales contienen la imagen principal identificada por Lighthouse y el detalle de auditorías. Los objetivos se evalúan individualmente: Performance ≥90, Accesibilidad ≥95, Buenas prácticas ≥95, SEO ≥95, LCP ≤2500 ms y CLS ≤0,1. No se han optimizado las puntuaciones después de estas mediciones.

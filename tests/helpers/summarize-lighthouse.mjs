import { readFileSync, writeFileSync } from 'node:fs';

const directory = 'docs/evidence/lighthouse';
const median = values => [...values].sort((a, b) => a - b)[1];
const fmt = value => Number.isFinite(value) ? String(Math.round(value * 100) / 100) : 'N/D';
let report = '# Rendimiento Lighthouse — fase 01.1\n\n';
report += 'Las siguientes son medianas de tres mediciones de laboratorio con Lighthouse sobre la vista previa local del build de esta fase. No existe una línea base comparable registrada de la versión anterior; no se afirma una mejora antes/después. Las puntuaciones dependen del equipo y de la red. INP de campo requiere datos reales y no se certifica aquí.\n\n';
report += '| Página | Perfil | Performance | Accesibilidad | Buenas prácticas | SEO | LCP ms | CLS | FCP ms | TBT ms | Speed Index ms | Bytes | Solicitudes |\n|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|\n';
for (const profile of ['mobile', 'desktop']) for (const page of ['inicio', 'servicios', 'contacto', 'cotizacion']) {
  const samples = [1, 2, 3].map(run => JSON.parse(readFileSync(`${directory}/${page}-${profile}-${run}.json`, 'utf8')));
  const score = key => median(samples.map(s => s.categories[key]?.score * 100));
  const audit = key => median(samples.map(s => s.audits[key]?.numericValue));
  const requests = median(samples.map(s => s.audits['network-requests']?.details?.items?.length));
  report += `| ${page} | ${profile} | ${fmt(score('performance'))} | ${fmt(score('accessibility'))} | ${fmt(score('best-practices'))} | ${fmt(score('seo'))} | ${fmt(audit('largest-contentful-paint'))} | ${fmt(audit('cumulative-layout-shift'))} | ${fmt(audit('first-contentful-paint'))} | ${fmt(audit('total-blocking-time'))} | ${fmt(audit('speed-index'))} | ${fmt(audit('total-byte-weight'))} | ${fmt(requests)} |\n`;
}
report += '\nLos informes JSON individuales contienen la imagen principal identificada por Lighthouse y el detalle de auditorías. Los objetivos se evalúan individualmente: Performance ≥90, Accesibilidad ≥95, Buenas prácticas ≥95, SEO ≥95, LCP ≤2500 ms y CLS ≤0,1. No se han optimizado las puntuaciones después de estas mediciones.\n';
writeFileSync('docs/PERFORMANCE_REPORT.md', report);

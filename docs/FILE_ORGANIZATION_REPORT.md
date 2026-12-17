# Inventario de la auditoría externa

Base: rama `feature/astro-migration`, commit `304b3847b4c17426d724e6c870313ec55892807f`. Antes de reorganizar no había cambios registrados; había 18 archivos externos en `src/components`, nueve de ellos logs ignorados. Los seis componentes Astro registrados se conservaron sin modificaciones durante la organización. No se encontró el ZIP de auditoría; los ZIP bajo `playwright-report` son artefactos locales de Playwright, no se extrajeron.

| Archivo | Ubicación original | Nueva ubicación | Acción y justificación |
|---|---|---|---|
| Ecoquimia-deps.patch | src/components | docs/patches/ | Reubicado; parche conservado como referencia y revisado antes de aplicarlo. |
| LEEME.md | src/components | docs/audits/ | Reubicado; describe los resultados externos y sus limitaciones. Sus instrucciones de rutas originales son históricas. |
| audit.json | src/components | docs/evidence/dependencies/external-audit/ | Reubicado; línea base externa conservada. SHA-256 idéntico a `docs/audit-012a1.json`. |
| safe-audit.json | src/components | docs/evidence/dependencies/external-audit/ | Reubicado; evidencia externa de auditoría tras el parche. |
| safe-prod.json | src/components | docs/evidence/dependencies/external-audit/ | Reubicado; SHA-256 idéntico a `docs/audit-012a1-prod.json`. |
| base.log, tree.log, safe.log | src/components | docs/evidence/regression/external-audit-local/ | Reubicados sin borrarlos; logs del entorno externo, ignorados por Git. |
| cr1.log, cr2.log, fire1.log, fire2.log, web1.log, web2.log | src/components | docs/evidence/regression/external-audit-local/ | Reubicados sin borrarlos; resultados externos, ignorados por Git. |
| chrome.config.ts, ff.config.ts, wk.config.ts | src/components | docs/evidence/regression/external-audit-local/ | Reubicados y excluidos de Git; contienen rutas y puertos específicos de Linux. No sustituyen la configuración oficial. |
| local-fixture.ts | src/components | docs/evidence/regression/external-audit-local/ | Reubicado y excluido de Git; fixture externa, no integrada en la suite oficial. |

Se conservaron también los duplicados byte por byte: no se sobrescribieron ni eliminaron archivos. El directorio local de evidencias auxiliares está excluido en `.gitignore`, al igual que los logs. La configuración oficial `playwright.config.ts` no se reemplazó. No se detectaron referencias del código a los archivos reubicados.

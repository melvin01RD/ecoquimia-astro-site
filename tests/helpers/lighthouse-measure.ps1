$ErrorActionPreference = 'Stop'
$env:CHROME_PATH = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$outputDirectory = 'docs/evidence/lighthouse'
New-Item -ItemType Directory -Force $outputDirectory | Out-Null
$pages = @(@{ name = 'inicio'; path = '/' }, @{ name = 'servicios'; path = '/servicios' }, @{ name = 'contacto'; path = '/contacto' }, @{ name = 'cotizacion'; path = '/cotizacion' })
foreach ($profile in @('mobile', 'desktop')) {
  foreach ($page in $pages) {
    foreach ($run in 1..3) {
      $arguments = @('--yes', 'lighthouse', "http://127.0.0.1:4323$($page.path)", '--output=json', "--output-path=$outputDirectory/$($page.name)-$profile-$run.json", '--chrome-flags=--headless --no-sandbox', '--quiet')
      if ($profile -eq 'desktop') { $arguments += '--preset=desktop' }
      Write-Host "Lighthouse $($page.name) $profile $run"
      & npx.cmd @arguments
      if ($LASTEXITCODE -ne 0) { throw "Lighthouse fallo: $($page.name) $profile $run" }
    }
  }
}

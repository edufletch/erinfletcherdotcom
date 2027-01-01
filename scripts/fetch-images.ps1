# Downloads the full-size photos from the current WordPress site into public/images.
# Run from the repo folder in PowerShell:  .\scripts\fetch-images.ps1
$site = Get-Content -Raw "src/data/site.json" | ConvertFrom-Json
foreach ($p in $site.images.PSObject.Properties) {
  if ($p.Name -like '_*') { continue }
  $out = Join-Path "public/images" $p.Value.file
  Write-Host "Downloading $($p.Value.original) -> $out"
  Invoke-WebRequest -Uri $p.Value.original -OutFile $out
}

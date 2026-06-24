# Sync products.json -> js/products-data.js (run after editing the catalog)
$jsonPath = Join-Path $PSScriptRoot "..\data\products.json"
$outPath = Join-Path $PSScriptRoot "..\js\products-data.js"
$json = Get-Content $jsonPath -Raw -Encoding UTF8 | ConvertFrom-Json
$serialized = $json | ConvertTo-Json -Depth 10 -Compress:$false
"const PRODUCTS_DATA = $serialized;" | Set-Content $outPath -Encoding UTF8
Write-Host "Synced products-data.js ($($json.Count) products)"

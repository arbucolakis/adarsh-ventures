$base = "c:\Users\u1101650\Documents\All_Projects\av\assets\products"
$ids = @(
  "sh-001","sh-002","sh-003","sh-004","sh-005","sh-006",
  "fn-001","fn-002","fn-003","fn-004","fn-005","fn-006",
  "kw-001","kw-002","kw-003","kw-004","kw-005","kw-006",
  "pt-001","pt-002","pt-003","pt-004","pt-005","pt-006",
  "bt-001","bt-002","bt-003","bt-004","bt-005","bt-006"
)

foreach ($id in $ids) {
  $out = Join-Path $base "$id.jpg"
  $uri = "https://picsum.photos/seed/jv-$id/600/450"
  Invoke-WebRequest -Uri $uri -OutFile $out -UseBasicParsing -MaximumRedirection 5
  Write-Host "Downloaded $id"
}

Write-Host "Done."

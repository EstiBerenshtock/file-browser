[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$result = claude -p "Audit this project read-only: list the 3 biggest risks in src/. Do not change files." `
  --tools "Read,Grep,Glob" `
  --max-turns 6 `
  --model sonnet `
  --max-budget-usd 1 `
  --output-format json | ConvertFrom-Json

Write-Host "Cost:   $($result.total_cost_usd) USD"
Write-Host "Turns:  $($result.num_turns)"
Write-Host "Result: $($result.result)"
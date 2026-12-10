[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

# The form Claude must fill: a list of findings
$schema = @{
  type       = 'object'
  properties = @{
    findings = @{
      type  = 'array'
      items = @{
        type       = 'object'
        properties = @{
          file    = @{ type = 'string' }
          line    = @{ type = 'integer' }
          problem = @{ type = 'string' }
        }
        required = @('file', 'line', 'problem')
      }
    }
  }
  required   = @('findings')
} | ConvertTo-Json -Depth 10 -Compress

# PowerShell 5.1 drops quotes when it passes text to another program, so add \ before each one
$schema = $schema -replace '"', '\"'

# Ask Claude to check the code against the project rules, and fill the form
$prompt = 'Audit src/ read-only against the project rules in AGENTS.md and .claude/rules/. Report only real rule violations, each with file, line and the rule it breaks. If there are none, return an empty findings list. Do not change files.'

$envelope = claude -p $prompt `
  --tools "Read,Grep,Glob" `
  --max-turns 10 `
  --model sonnet `
  --max-budget-usd 1 `
  --output-format json `
  --json-schema $schema | ConvertFrom-Json

  # Open the envelope and take out the form
$form = $envelope.structured_output

# 1. Did Claude stop in the middle? Then we don't know if it's clean
if ($envelope.subtype -ne 'success' -or $null -eq $form) {
  Write-Host "Run cut short: $($envelope.subtype)"
  exit 2
}

# 2. Are there findings? Print each one
$findings = @($form.findings)
if ($findings.Count -gt 0) {
  foreach ($f in $findings) {
    Write-Host "$($f.file):$($f.line)  $($f.problem)"
  }
  exit 1
}

# 3. Nothing found
Write-Host "Clean"
exit 0
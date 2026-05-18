
$bytes = [System.IO.File]::ReadAllBytes('C:\Users\I776210\joule-ui\src\mockData.ts')
$text = [System.Text.Encoding]::UTF8.GetString($bytes)
$lines = $text.Split([char]10)

# Check several lines with German chars
$checkLines = @(14, 45, 64, 80, 82, 117, 148)
$results = [System.Collections.Generic.List[string]]::new()

foreach ($idx in $checkLines) {
    $ln = $lines[$idx - 1]
    $results.Add("line${idx}: $ln")
}

$output = $results -join "`n"
[System.IO.File]::WriteAllText('C:\Users\I776210\joule-ui\src\check_output2.txt', $output, [System.Text.Encoding]::UTF8)
Write-Host "Done"

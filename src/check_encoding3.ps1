
$bytes = [System.IO.File]::ReadAllBytes('C:\Users\I776210\joule-ui\src\mockData.ts')
$text = [System.Text.Encoding]::UTF8.GetString($bytes)
$lines = $text.Split([char]10)

# Search for lines containing German special chars using Unicode ranges
# C3 A4=ä C3 B6=ö C3 BC=ü C3 84=Ä C3 96=Ö C3 9C=Ü C3 9F=ß
$germanChars = @([char]0x00E4, [char]0x00F6, [char]0x00FC, [char]0x00C4, [char]0x00D6, [char]0x00DC, [char]0x00DF)
$results = [System.Collections.Generic.List[string]]::new()
$count = 0
for ($i = 0; $i -lt $lines.Count; $i++) {
    $ln = $lines[$i]
    $hasGerman = $false
    foreach ($c in $germanChars) {
        if ($ln.Contains([string]$c)) { $hasGerman = $true; break }
    }
    if ($hasGerman) {
        $results.Add("line$($i+1): $ln")
        $count++
        if ($count -ge 30) { break }
    }
}

$output = $results -join "`n"
[System.IO.File]::WriteAllText('C:\Users\I776210\joule-ui\src\check_output3.txt', $output, [System.Text.Encoding]::UTF8)
Write-Host "Done - found $count lines"

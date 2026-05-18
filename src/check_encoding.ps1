
$bytes = [System.IO.File]::ReadAllBytes('C:\Users\I776210\joule-ui\src\mockData.ts')
$text = [System.Text.Encoding]::UTF8.GetString($bytes)
$lines = $text.Split([char]10)
$line14 = $lines[13]
$bytesLine = [System.Text.Encoding]::UTF8.GetBytes($line14)
$hex = ($bytesLine | ForEach-Object { '{0:X2}' -f $_ }) -join ' '
$result = "line14: $line14`nhex: $hex"
[System.IO.File]::WriteAllText('C:\Users\I776210\joule-ui\src\check_output.txt', $result, [System.Text.Encoding]::UTF8)
Write-Host "Done"

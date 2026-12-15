# Render every resume HTML in out/ to PDF with headless Chrome, one at a time.
$out = Join-Path $PSScriptRoot "out"
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
Get-ChildItem $out -Filter *.html | ForEach-Object {
    $pdf = [IO.Path]::ChangeExtension($_.FullName, ".pdf")
    if (Test-Path $pdf) { Remove-Item $pdf -Confirm:$false }
    $url = "file:///" + ($_.FullName -replace '\\', '/')
    $profile = Join-Path $env:TEMP ("chrome-resume-" + [guid]::NewGuid())
    Start-Process -FilePath $chrome -Wait -WindowStyle Hidden -ArgumentList @(
        "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--user-data-dir=`"$profile`"",
        "--print-to-pdf=`"$pdf`"", "`"$url`"")
    $tries = 0
    while (-not (Test-Path $pdf) -and $tries -lt 20) { Start-Sleep -Milliseconds 500; $tries++ }
    Remove-Item $profile -Recurse -Force -Confirm:$false -ErrorAction SilentlyContinue
}
Get-ChildItem $out -Filter *.pdf | Select-Object Name, Length

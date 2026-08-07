<#
  One-time setup: generates a branded .ico for the Resume Builder and creates
  a Desktop shortcut that double-launches it via Launch-ResumeBuilder.vbs.
  Re-run any time to regenerate the icon or recreate a deleted shortcut.
#>

Add-Type -AssemblyName System.Drawing

$launcherDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$projectDir  = Split-Path -Parent $launcherDir
$icoPath     = Join-Path $launcherDir "icon.ico"
$vbsPath     = Join-Path $launcherDir "Launch-ResumeBuilder.vbs"

function New-BrandBitmap([int]$size) {
    $bmp = New-Object System.Drawing.Bitmap $size, $size
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.Clear([System.Drawing.Color]::Transparent)

    $ink       = [System.Drawing.ColorTranslator]::FromHtml("#17222B")
    $page      = [System.Drawing.ColorTranslator]::FromHtml("#FDFCFA")
    $gold      = [System.Drawing.ColorTranslator]::FromHtml("#C9A227")
    $goldLight = [System.Drawing.ColorTranslator]::FromHtml("#E4C769")

    # Rounded-square app background (ink)
    $radius = [int]($size * 0.22)
    $d = $radius * 2
    $bgPath = New-Object System.Drawing.Drawing2D.GraphicsPath
    $bgPath.AddArc(0, 0, $d, $d, 180, 90)
    $bgPath.AddArc($size - $d, 0, $d, $d, 270, 90)
    $bgPath.AddArc($size - $d, $size - $d, $d, $d, 0, 90)
    $bgPath.AddArc(0, $size - $d, $d, $d, 90, 90)
    $bgPath.CloseFigure()
    $bgBrush = New-Object System.Drawing.SolidBrush $ink
    $g.FillPath($bgBrush, $bgPath)

    # Document / page silhouette
    $margin = [int]($size * 0.16)
    $pageX = $margin
    $pageY = [int]($size * 0.13)
    $pageW = $size - 2 * $margin
    $pageH = [int]($size * 0.74)
    $pRadius = [int]($size * 0.05)
    $pd = $pRadius * 2
    $pagePath = New-Object System.Drawing.Drawing2D.GraphicsPath
    $pagePath.AddArc($pageX, $pageY, $pd, $pd, 180, 90)
    $pagePath.AddArc($pageX + $pageW - $pd, $pageY, $pd, $pd, 270, 90)
    $pagePath.AddArc($pageX + $pageW - $pd, $pageY + $pageH - $pd, $pd, $pd, 0, 90)
    $pagePath.AddArc($pageX, $pageY + $pageH - $pd, $pd, $pd, 90, 90)
    $pagePath.CloseFigure()
    $pageBrush = New-Object System.Drawing.SolidBrush $page
    $g.FillPath($pageBrush, $pagePath)

    # Header band + gold underline, clipped to the page's rounded shape
    $g.SetClip($pagePath)
    $bandHeight = [int]($size * 0.2)
    $bandBrush = New-Object System.Drawing.SolidBrush $ink
    $g.FillRectangle($bandBrush, $pageX, $pageY, $pageW, $bandHeight)
    $lineH = [Math]::Max(2, [int]($size * 0.02))
    $goldBrush = New-Object System.Drawing.SolidBrush $gold
    $g.FillRectangle($goldBrush, $pageX, $pageY + $bandHeight - $lineH, $pageW, $lineH)
    $g.ResetClip()

    # Body "text" lines
    $lineX = $pageX + [int]($size * 0.09)
    $lineY = $pageY + $bandHeight + [int]($size * 0.09)
    $textLineH = [Math]::Max(2, [int]($size * 0.035))
    $gap = [int]($size * 0.075)
    $widths = 0.62, 0.62, 0.4
    $colors = $goldLight, $ink, $ink
    for ($i = 0; $i -lt 3; $i++) {
        $w = [int]($pageW * 0.82 * $widths[$i])
        $b = New-Object System.Drawing.SolidBrush $colors[$i]
        $g.FillRectangle($b, $lineX, $lineY + $i * $gap, $w, $textLineH)
        $b.Dispose()
    }

    $g.Dispose()
    return $bmp
}

function Save-Ico([int[]]$sizes, [string]$outPath) {
    $images = @()
    foreach ($s in $sizes) {
        $bmp = New-BrandBitmap $s
        $ms = New-Object System.IO.MemoryStream
        $bmp.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png)
        $images += , @{ Size = $s; Bytes = $ms.ToArray() }
        $bmp.Dispose()
    }

    $fs = [System.IO.File]::Create($outPath)
    $bw = New-Object System.IO.BinaryWriter($fs)
    $bw.Write([UInt16]0)          # reserved
    $bw.Write([UInt16]1)          # type = icon
    $bw.Write([UInt16]$images.Count)

    $offset = 6 + (16 * $images.Count)
    foreach ($img in $images) {
        $wh = if ($img.Size -ge 256) { 0 } else { $img.Size }
        $bw.Write([Byte]$wh)
        $bw.Write([Byte]$wh)
        $bw.Write([Byte]0)        # color count
        $bw.Write([Byte]0)        # reserved
        $bw.Write([UInt16]1)      # planes
        $bw.Write([UInt16]32)     # bit count
        $bw.Write([UInt32]$img.Bytes.Length)
        $bw.Write([UInt32]$offset)
        $offset += $img.Bytes.Length
    }
    foreach ($img in $images) {
        $bw.Write($img.Bytes)
    }
    $bw.Flush()
    $bw.Close()
}

Save-Ico -sizes @(16, 32, 48, 256) -outPath $icoPath
Write-Host "Icon written to $icoPath"

$desktop = [Environment]::GetFolderPath("Desktop")
$shortcutPath = Join-Path $desktop "Resume Builder.lnk"

$wsh = New-Object -ComObject WScript.Shell
$shortcut = $wsh.CreateShortcut($shortcutPath)
$shortcut.TargetPath = Join-Path $env:WINDIR "System32\wscript.exe"
$shortcut.Arguments = '"' + $vbsPath + '"'
$shortcut.WorkingDirectory = $projectDir
$shortcut.IconLocation = "$icoPath,0"
$shortcut.Description = "Open the Resume Builder"
$shortcut.Save()

Write-Host "Shortcut created at $shortcutPath"

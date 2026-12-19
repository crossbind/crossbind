$ErrorActionPreference = 'Stop'
$vswhere = Join-Path ${env:ProgramFiles(x86)} 'Microsoft Visual Studio\Installer\vswhere.exe'
$vs = & $vswhere -latest -products '*' -requires Microsoft.VisualStudio.Component.VC.Tools.x86.x64 -property installationPath
if (-not $vs) { throw 'Missing Windows C++ toolchain' }
$setup = Join-Path $vs 'VC\Auxiliary\Build\vcvarsall.bat'
$source = Join-Path $PSScriptRoot 'windows-uia.cpp'
$destination = Join-Path (Get-Location) 'windows-reports'
New-Item -ItemType Directory -Force $destination | Out-Null
Push-Location $destination
try {
    $targets = if ($env:PROCESSOR_ARCHITECTURE -eq 'ARM64') { @('arm64', 'amd64_arm64', 'amd64') } else { @('amd64') }
    foreach ($arch in @($targets)) {
        $command = 'call "' + $setup + '" ' + $arch + ' && cl /nologo /EHsc /std:c++17 /O2 /MT "' + $source + '" ole32.lib oleaut32.lib user32.lib'
        & cmd.exe /d /c $command
        if ($LASTEXITCODE -eq 0) { break }
    }
    if ($LASTEXITCODE -ne 0) { throw 'Could not build UI Automation client' }
} finally {
    Pop-Location
}

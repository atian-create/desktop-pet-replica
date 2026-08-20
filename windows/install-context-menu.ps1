param(
  [Parameter(Mandatory = $true)]
  [string]$ExePath
)

$resolvedExe = (Resolve-Path $ExePath).Path
$menuRoot = "HKCU:\Software\Classes\*\shell\FileCrusherPet"

New-Item -Path $menuRoot -Force | Out-Null
Set-ItemProperty -Path $menuRoot -Name "(Default)" -Value "召唤文件粉碎怪"
Set-ItemProperty -Path $menuRoot -Name "Icon" -Value $resolvedExe

New-Item -Path "$menuRoot\command" -Force | Out-Null
Set-ItemProperty `
  -Path "$menuRoot\command" `
  -Name "(Default)" `
  -Value "`"$resolvedExe`" --target `"%1`""

Write-Host "已安装右键菜单：召唤文件粉碎怪"
Write-Host "提示：文件只会移入回收站，不会永久删除。"

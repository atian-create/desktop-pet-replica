$menuRoot = "HKCU:\Software\Classes\*\shell\FileCrusherPet"

if (Test-Path $menuRoot) {
  Remove-Item -Path $menuRoot -Recurse -Force
  Write-Host "已移除右键菜单：召唤文件粉碎怪"
} else {
  Write-Host "没有找到需要移除的右键菜单。"
}

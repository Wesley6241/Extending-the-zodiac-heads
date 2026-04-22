# Wikimedia requires thumbnail widths from: 20, 40, 60, 120, 250, 330, 500, 960, ...
# See https://w.wiki/GHai — use 250px. Add ~4s between requests to reduce 429 rate limits.
$dir = Split-Path -Parent $MyInvocation.MyCommand.Path
$ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0 Safari/537.36'
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$pairs = @(
  @('rat.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/VM_Yuanmingyuan_Haiyantang_Mouse_4428.jpg/250px-VM_Yuanmingyuan_Haiyantang_Mouse_4428.jpg'),
  @('ox.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Beijing_-_Ox_head_of_the_old_summer_palace_-_reproduction.jpg/250px-Beijing_-_Ox_head_of_the_old_summer_palace_-_reproduction.jpg'),
  @('tiger.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Beijing_-_Tiger_head_of_the_old_summer_palace_-_reproduction.jpg/250px-Beijing_-_Tiger_head_of_the_old_summer_palace_-_reproduction.jpg'),
  @('rabbit.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/VM_Yuanmingyuan_Haiyantang_bronze_heads_4434.jpg/250px-VM_Yuanmingyuan_Haiyantang_bronze_heads_4434.jpg'),
  @('dragon.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/%E5%9C%86%E6%98%8E%E5%9B%AD%E9%BE%99%E9%A6%96.JPG/250px-%E5%9C%86%E6%98%8E%E5%9B%AD%E9%BE%99%E9%A6%96.JPG'),
  @('snake.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Bronze_snake_head.JPG/250px-Bronze_snake_head.JPG'),
  @('horse.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Bronze_Horse_Head_Grand_Lisboa_05.jpg/250px-Bronze_Horse_Head_Grand_Lisboa_05.jpg'),
  @('goat.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Bronze_goat_head.JPG/250px-Bronze_goat_head.JPG'),
  @('monkey.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Beijing_-_Monkey_head_of_the_old_summer_palace_-_reproduction.jpg/250px-Beijing_-_Monkey_head_of_the_old_summer_palace_-_reproduction.jpg'),
  @('rooster.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/VM_Yuanmingyuan_Haiyantang_bronze_heads_4433.jpg/250px-VM_Yuanmingyuan_Haiyantang_bronze_heads_4433.jpg'),
  @('dog.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/%E5%9C%86%E6%98%8E%E5%9B%AD%E7%8B%97%E9%A6%96.JPG/250px-%E5%9C%86%E6%98%8E%E5%9B%AD%E7%8B%97%E9%A6%96.JPG'),
  @('pig.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Beijing_-_Pig_head_of_the_old_summer_palace_-_reproduction.jpg/250px-Beijing_-_Pig_head_of_the_old_summer_palace_-_reproduction.jpg')
)
$i = 0
foreach ($p in $pairs) {
  $i++
  $out = Join-Path $dir $p[0]
  Write-Host "[$i/12] $($p[0])"
  curl.exe -sSL -A $ua -o $out $p[1]
  if ((Get-Item $out).Length -lt 500) { Write-Warning "Small file, may be error HTML" }
  if ($i -lt 12) { Start-Sleep -Seconds 4 }
}
Get-ChildItem $dir -File | Where-Object { $_.Name -ne 'download.ps1' -and $_.Name -ne 'CREDITS.txt' } | Select-Object Name, Length

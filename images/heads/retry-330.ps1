$dir = Split-Path -Parent $MyInvocation.MyCommand.Path
$ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0'
$map = @(
  @('tiger.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Beijing_-_Tiger_head_of_the_old_summer_palace_-_reproduction.jpg/330px-Beijing_-_Tiger_head_of_the_old_summer_palace_-_reproduction.jpg'),
  @('rabbit.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/VM_Yuanmingyuan_Haiyantang_bronze_heads_4434.jpg/330px-VM_Yuanmingyuan_Haiyantang_bronze_heads_4434.jpg'),
  @('dragon.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/%E5%9C%86%E6%98%8E%E5%9B%AD%E9%BE%99%E9%A6%96.JPG/330px-%E5%9C%86%E6%98%8E%E5%9B%AD%E9%BE%99%E9%A6%96.JPG'),
  @('snake.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Bronze_snake_head.JPG/330px-Bronze_snake_head.JPG'),
  @('horse.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Bronze_Horse_Head_Grand_Lisboa_05.jpg/330px-Bronze_Horse_Head_Grand_Lisboa_05.jpg'),
  @('goat.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Bronze_goat_head.JPG/330px-Bronze_goat_head.JPG'),
  @('rooster.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/VM_Yuanmingyuan_Haiyantang_bronze_heads_4433.jpg/330px-VM_Yuanmingyuan_Haiyantang_bronze_heads_4433.jpg'),
  @('dog.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/%E5%9C%86%E6%98%8E%E5%9B%AD%E7%8B%97%E9%A6%96.JPG/330px-%E5%9C%86%E6%98%8E%E5%9B%AD%E7%8B%97%E9%A6%96.JPG'),
  @('pig.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Beijing_-_Pig_head_of_the_old_summer_palace_-_reproduction.jpg/330px-Beijing_-_Pig_head_of_the_old_summer_palace_-_reproduction.jpg'),
  @('rat.jpg','https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/VM_Yuanmingyuan_Haiyantang_Mouse_4428.jpg/330px-VM_Yuanmingyuan_Haiyantang_Mouse_4428.jpg')
)
$i = 0
foreach ($row in $map) {
  $i++
  $out = Join-Path $dir $row[0]
  curl.exe -sSL -A $ua -o $out $row[1]
  $sz = (Get-Item $out).Length
  Write-Host $row[0] $sz
  if ($i -lt $map.Count) { Start-Sleep -Seconds 6 }
}

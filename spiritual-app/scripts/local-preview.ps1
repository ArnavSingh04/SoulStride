param([int]$Build = 101, [switch]$Warm)
$ErrorActionPreference='Stop'
$root=(Resolve-Path "$PSScriptRoot\..").Path
Set-Location $root
$env:NODE_ENV='production'
$env:CI='1'
$env:SS_BUILD="$Build"
$private=Join-Path $env:LOCALAPPDATA 'SoulStride'
New-Item -ItemType Directory -Force $private | Out-Null
$env:SS_STORE=Join-Path $private 'preview.p12'
$secret=Join-Path $private 'preview.dpapi'
if (!(Test-Path $secret)) {
  if(Test-Path $env:SS_STORE){throw 'Recover the existing signing password first.'}
  $bytes=New-Object byte[] 48
  [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
  [Convert]::ToBase64String($bytes) | ConvertTo-SecureString -AsPlainText -Force | ConvertFrom-SecureString | Set-Content $secret
}
$env:SS_PASS=[Net.NetworkCredential]::new('',((Get-Content $secret) | ConvertTo-SecureString)).Password
if (!(Test-Path $env:SS_STORE)) {
  & keytool.exe -genkeypair -alias ss-preview -keyalg RSA -keysize 3072 -storetype PKCS12 -validity 10000 -keystore $env:SS_STORE -storepass:env SS_PASS -dname 'CN=SoulStride Local Preview'
  if ($LASTEXITCODE) {throw 'Signing key generation failed'}
}
if (!(Test-Path android\gradlew.bat)) {
  & .\node_modules\.bin\expo.cmd prebuild --platform android --no-install
  if ($LASTEXITCODE) {throw 'Expo prebuild failed'}
}
# Only edit the generated, ignored local prebuild. EAS owns its own signing.
$gradle=(Get-Content -Raw android\app\build.gradle)
if (!$gradle.Contains('SS_STORE')) {
  $sign=@'
signingConfigs {
        preview {
            storeFile file(System.getenv("SS_STORE"))
            storePassword System.getenv("SS_PASS")
            keyAlias "ss-preview"
            keyPassword System.getenv("SS_PASS")
        }
'@
  $gradle=$gradle.Replace('signingConfigs {',$sign).Replace('signingConfig signingConfigs.debug','signingConfig signingConfigs.preview')
}
$gradle=$gradle -replace 'versionCode \d+', "versionCode $Build"
[IO.File]::WriteAllText((Resolve-Path android\app\build.gradle).Path,$gradle)
Set-Location android
$task=if ($Warm) { ':app:compileReleaseKotlin' } else { ':app:assembleRelease' }
& .\gradlew.bat $task '-PreactNativeArchitectures=arm64-v8a,x86_64' '--max-workers=4' '--console=plain' '-Dorg.gradle.jvmargs=-Xmx5g -XX:MaxMetaspaceSize=1g -Dfile.encoding=UTF-8' '-x' 'lint' '-x' 'test'
if ($LASTEXITCODE) {throw 'Gradle failed'}
if (!$Warm) {
  $out=Join-Path $private "SoulStride-$Build.apk"
  Copy-Item -LiteralPath .\app\build\outputs\apk\release\app-release.apk -Destination $out
  & apksigner.bat verify --verbose --print-certs "$out"
  if ($LASTEXITCODE) {throw 'Signature failed'}
  Get-FileHash "$out"
}

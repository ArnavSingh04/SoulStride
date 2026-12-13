param([int]$Build = 101, [switch]$Warm)
$ErrorActionPreference='Stop'
if($Build -lt 1 -or $env:EAS_BUILD_PROFILE){throw 'Use a positive preview number and a local shell without EAS_BUILD_PROFILE.'}
$root=(Resolve-Path "$PSScriptRoot\..").Path
Set-Location $root
$env:NODE_ENV='production'
$env:CI='1'
$env:SS_BUILD="$Build"
$private=Join-Path $env:LOCALAPPDATA 'SoulStride'
if($Build -ge 104 -and (Test-Path "$private\rail\origin")){
  $origin=Get-Content -Raw "$private\rail\origin"
  if($origin -notmatch '^https://[a-z0-9]+\.execute-api\.ap-southeast-2\.amazonaws\.com$'){throw 'Unexpected staging origin'}
  $env:EXPO_PUBLIC_API_URL=$origin
}
New-Item -ItemType Directory -Force $private | Out-Null
$env:SS_STORE=Join-Path $private 'preview.p12'
$secret=Join-Path $private 'preview.dpapi'
if((Test-Path $secret) -and !(Test-Path $env:SS_STORE)){throw 'Recover the existing signing key before rebuilding.'}
if(!$Warm -and (Test-Path (Join-Path $private "SoulStride-$Build.apk"))){throw 'This preview number already exists. Choose a higher versionCode.'}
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
if($gradle -notmatch 'applicationId\s+[''"]com\.soulstride\.spiritualapp\.preview[''"]'){throw 'Refusing to sign a different application.'}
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
  $candidate='.\app\build\outputs\apk\release\app-release.apk'
  & apksigner.bat verify --verbose --print-certs $candidate
  if ($LASTEXITCODE) {throw 'Signature failed'}
  $badging=& aapt.exe dump badging $candidate
  if ($LASTEXITCODE -or !$badging[0].StartsWith("package: name='com.soulstride.spiritualapp.preview' versionCode='$Build'")){throw 'Wrong package or version'}
  [IO.File]::Copy((Resolve-Path $candidate).Path,$out,$false)
  Get-FileHash "$out"
}

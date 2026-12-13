param([Parameter(Mandatory=$true)][ValidateRange(109,2100000000)][int]$Build, [switch]$Warm, [switch]$Arm64, [switch]$AudioFixture)
$ErrorActionPreference='Stop'
if($Build -lt 1 -or $env:EAS_BUILD_PROFILE){throw 'Use a positive preview number and a local shell without EAS_BUILD_PROFILE.'}
$root=(Resolve-Path "$PSScriptRoot\..").Path
Set-Location $root
if($env:EXPO_PUBLIC_SS_FIXTURE -or (Test-Path -LiteralPath 'android\app\src\main\res\xml\fixture_network.xml')){throw 'Test endpoint in a signing worktree.'}
$env:EXPO_NO_DOTENV='1'
$env:EXPO_PUBLIC_SS_FIXTURE='off'
$env:NODE_ENV='production'
$env:CI='1'
$env:SS_BUILD="$Build"
$private=Join-Path $env:LOCALAPPDATA 'SoulStride'
if(!(Test-Path "$private\rail\origin")){throw 'Refusing to build without the protected staging origin.'}
if($AudioFixture -and $Arm64){throw 'Synthetic testing is only permitted on the disposable emulator.'}
$env:SS_AUDIO_FIXTURE=if($AudioFixture){'true'}else{'false'}
$env:EXPO_NO_TELEMETRY='1'
$origin=(Get-Content -Raw "$private\rail\origin").Trim()
if($origin -notmatch '^https://[a-z0-9]+\.execute-api\.ap-southeast-2\.amazonaws\.com$'){throw 'Unexpected staging origin'}
$env:EXPO_PUBLIC_API_URL=$origin
$env:SS_STORE=Join-Path $private 'preview.p12'
$secret=Join-Path $private 'preview.dpapi'
if(!(Test-Path -LiteralPath $env:SS_STORE) -or !(Test-Path -LiteralPath $secret)){throw 'Recover the original preview identity before building.'}
$expected='d559166e86694c8224e5f557aee32206aa98211cb4226d08186cb0f542d9f3da'
$pass=Get-Content -LiteralPath $secret | ConvertTo-SecureString
$identity=[Security.Cryptography.X509Certificates.X509Certificate2]::new($env:SS_STORE,$pass,[Security.Cryptography.X509Certificates.X509KeyStorageFlags]::EphemeralKeySet)
try {
  $actual=([BitConverter]::ToString([Security.Cryptography.SHA256]::Create().ComputeHash($identity.RawData))).Replace('-','').ToLower()
  if(!$identity.HasPrivateKey -or $actual -ne $expected){throw 'Unexpected signing identity.'}
}finally{$identity.Dispose()}
$used=Get-ChildItem -LiteralPath $private -File | ForEach-Object {if($_.Name -match '^SoulStride-(\d+)(-LAB|-arm64)?\.apk$'){[int]$Matches[1]}}
if(($used | Measure-Object -Maximum).Maximum -ge $Build){throw 'Use a versionCode higher than every existing preview.'}
$env:SS_PASS=[Net.NetworkCredential]::new('',$pass).Password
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
$architectures=if($Arm64){'arm64-v8a'}else{'arm64-v8a,x86_64'}
& .\gradlew.bat $task "-PreactNativeArchitectures=$architectures" '-Pexpo.useLegacyPackaging=true' '--max-workers=3' '--console=plain' '-Dorg.gradle.jvmargs=-Xmx5g -XX:MaxMetaspaceSize=1g -Dfile.encoding=UTF-8' '-x' 'lint' '-x' 'test'
if ($LASTEXITCODE) {throw 'Gradle failed'}
if (!$Warm) {
  $out=Join-Path $private "SoulStride-$Build.apk"
  $candidate='.\app\build\outputs\apk\release\app-release.apk'
  $result=& apksigner.bat verify --verbose --print-certs $candidate
  if ($LASTEXITCODE -or !($result -match "certificate SHA-256 digest: $expected")) {throw 'Signature failed'}
  if($AudioFixture){$out=Join-Path $private "SoulStride-$Build-LAB.apk"}
  $badging=& aapt.exe dump badging $candidate
  if ($LASTEXITCODE -or !$badging[0].StartsWith("package: name='com.soulstride.spiritualapp.preview' versionCode='$Build'")){throw 'Wrong package or version'}
  Add-Type -AssemblyName System.IO.Compression.FileSystem
  $zip=[IO.Compression.ZipFile]::OpenRead((Resolve-Path $candidate).Path)
  try{
    $reader=[IO.StreamReader]::new($zip.GetEntry('assets/index.android.bundle').Open(),[Text.Encoding]::ASCII)
    try{if(!$reader.ReadToEnd().Contains($origin)){throw 'Staging origin missing from the compiled bundle.'}}finally{$reader.Dispose()}
  }finally{$zip.Dispose()}
  $options=@()
  if($AudioFixture){$options+='--lab'}
  py.exe -3.12 -B "$root\scripts\inspect-preview.py" "$Build" --apk "$candidate" @options
  if($LASTEXITCODE){throw 'Release content, manifest or decoder gate failed.'}
  [IO.File]::Copy((Resolve-Path $candidate).Path,$out,$false)
  Get-FileHash "$out"
}

param([Parameter(Mandatory=$true)][ValidatePattern('^emulator-[0-9]{4,5}$')][string]$Serial,
      [Parameter(Mandatory=$true)][ValidatePattern('^[A-Za-z0-9_-]+$')][string]$Avd)
$ErrorActionPreference='Stop'
function Confirm-ExitCode {if($LASTEXITCODE){throw 'Android metrics tool failed'}}
$avdName=adb.exe -s $Serial emu avd name
Confirm-ExitCode
if($avdName[0] -cne $Avd){throw 'Wrong emulator'}
$emulated=adb.exe -s $Serial shell getprop ro.kernel.qemu
Confirm-ExitCode
if($emulated -ne '1'){throw 'Emulator only'}
$api="$env:ANDROID_HOME/platforms/android-36/android.jar"
$src=$PSScriptRoot
$debug=(Resolve-Path "$src/../../android/app/debug.keystore").Path
# Only the generated Expo debug identity is used for the separate test package.
$env:SS_ANDROID_DEFAULT_DEBUG=[IO.Path]::GetFileName((Resolve-Path "$src/../../android").Path)
$stage=Join-Path "$src/../../dist" ('metrics-'+[guid]::NewGuid())
[IO.Directory]::CreateDirectory($stage)|Out-Null
Push-Location $stage
try {
  javac.exe -encoding UTF-8 --release 8 -cp $api -d . "$src/Sample.java";Confirm-ExitCode
  d8.bat --lib $api --min-api 26 --output . app/soulstride/metrics/Sample.class;Confirm-ExitCode
  aapt.exe package -f -M "$src/AndroidManifest.xml" -I $api -F probe.apk;Confirm-ExitCode
  aapt.exe add probe.apk classes.dex;Confirm-ExitCode
  apksigner.bat sign --ks $debug --ks-pass env:SS_ANDROID_DEFAULT_DEBUG --out probe-signed.apk probe.apk;Confirm-ExitCode
  $manifest=aapt.exe dump badging probe-signed.apk
  Confirm-ExitCode
  if(!$manifest[0].StartsWith("package: name='app.soulstride.metrics'")){throw 'Unexpected test package'}
  adb.exe -s $Serial install -r -t probe-signed.apk
  Confirm-ExitCode
}finally{
  Pop-Location
  Remove-Item Env:SS_ANDROID_DEFAULT_DEBUG
}

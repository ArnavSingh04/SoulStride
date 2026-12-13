# PostgreSQL native concurrency rehearsal in a brand-new loopback-only cluster.
# No network database endpoint can be supplied.
$ErrorActionPreference='Stop'
$parent=(Resolve-Path -LiteralPath "$PSScriptRoot\..\node_modules").Path
$run='ss-pg-'+[Guid]::NewGuid().ToString('N')
$root=Join-Path $parent $run
$cluster=Join-Path $root 'cluster'
$port=Get-Random -Minimum 41000 -Maximum 49100
$bytes=New-Object byte[] 36
[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
$secret=[Convert]::ToBase64String($bytes)
New-Item -ItemType Directory -Path $root | Out-Null
$started=$false
try {
  $pwfile=Join-Path $root 'initial'
  Set-Content -LiteralPath $pwfile -Value $secret -Encoding Ascii
  & initdb.exe --no-sync -D $cluster -U soul_fixture --locale=C --encoding=UTF8 --auth=scram-sha-256 --pwfile=$pwfile
  if($LASTEXITCODE){throw 'Cannot prepare isolated cluster'}
  Remove-Item -LiteralPath $pwfile
  & pg_ctl.exe -D $cluster -l (Join-Path $root 'postgres.log') -o "-h 127.0.0.1 -p $port" -w start
  if($LASTEXITCODE){throw 'Disposable server did not start'}
  $started=$true
  $env:SS_RACE_PORT="$port"
  $env:SS_RACE_PASSWORD=$secret
  $env:SS_RACE_ROOT=$cluster
  & "$parent\.bin\tsx.cmd" "$PSScriptRoot\race.ts"
  if($LASTEXITCODE){throw 'Concurrency assertions failed'}
} finally {
  $env:SS_RACE_PASSWORD=$null
  $env:SS_RACE_PORT=$null
  $env:SS_RACE_ROOT=$null
  if($started) {
    & pg_ctl.exe -D $cluster -m fast -w stop
    if($LASTEXITCODE){throw 'Check isolated cluster status before removing artifacts'}
  }
  $resolved=(Resolve-Path -LiteralPath $root).Path
  if($resolved -ne "$parent\$run" -or (Get-Item -LiteralPath $resolved).Attributes -band [IO.FileAttributes]::ReparsePoint) {
    throw 'Unexpected fixture path'
  }
  Remove-Item -LiteralPath $resolved -Recurse -Force
}

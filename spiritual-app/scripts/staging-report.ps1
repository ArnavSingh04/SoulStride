# Read staging aggregates only. Invoke from spiritual-app on the release PC.
param([DateTimeOffset]$From)
$ErrorActionPreference='Stop'
$env:AWS_PROFILE='soulstride'
$env:AWS_REGION='ap-southeast-2'
$env:AWS_PAGER=''
if((aws sts get-caller-identity --query Account --output text) -ne '056235108029'){throw 'Wrong account'}
$d=Join-Path $env:LOCALAPPDATA SoulStride
$env:SS_TARGET='soulstride-staging'
$env:SS_STAGE_CONFIG=Join-Path $d 'staging-secrets/migration.json'
$now=[datetime]::UtcNow
$since=$now.AddHours(-1)
if($PSBoundParameters.ContainsKey('From')){
  if($From.UtcDateTime -lt $since -or $From.UtcDateTime -ge $now){throw 'Choose a deployment time within the last hour'}
  $since=$From.UtcDateTime
}
Write-Output ("UTC observation window {0:u} to {1:u}" -f $since,$now)
$alert=$false
$origin=Get-Content "$d/rail/origin" -Raw
if($origin -notmatch '^https://[a-z0-9]+\.execute-api\.ap-southeast-2\.amazonaws\.com$'){throw 'Invalid origin'}
$health=Invoke-RestMethod "$origin/health" -TimeoutSec 15 -MaximumRedirection 0
if(!$health.ok -or $health.schema -ne 1 -or !$health.guideIndexed){throw 'API health check failed'}
$fn='soulstride-staging-api'
foreach($metric in @('Duration','Errors','Throttles','Invocations')){
  $stats=aws cloudwatch get-metric-statistics --namespace AWS/Lambda --metric-name $metric --dimensions "Name=FunctionName,Value=$fn" --start-time $since.ToString('yyyy-MM-ddTHH:mm:ssZ') --end-time $now.ToString('yyyy-MM-ddTHH:mm:ssZ') --period 3600 --statistics Maximum Sum | ConvertFrom-Json
  if($LASTEXITCODE){throw "Cannot load $metric"}
  $total=($stats.Datapoints | Measure-Object -Property Sum -Sum).Sum
  $peak=($stats.Datapoints | Measure-Object -Property Maximum -Maximum).Maximum
  if($metric -eq 'Duration'){
    if($peak -ge 9000){$alert=$true}
    Write-Output "Maximum duration ms $peak"
  }else{
    Write-Output "$metric $total"
    if($total -and $metric -ne 'Invocations'){$alert=$true}
  }
}
# Handler responses still return successfully from Lambda. Count 5xx separately.
$start=([DateTimeOffset]$since).ToUnixTimeMilliseconds()
$errors=aws logs filter-log-events --log-group-name "/aws/lambda/$fn" --start-time $start --filter-pattern '%api\sstatus\s5\d\d|database\sconfiguration\sunavailable%' --query 'length(events)' --output text
if($LASTEXITCODE){throw 'Cannot check application failures'}
$errors=($errors | Measure-Object -Sum).Sum
Write-Output "HTTP 5xx or unavailable configuration $errors"
if([int]$errors -gt 0){$alert=$true}
Push-Location "$PSScriptRoot/../platform"
try{
  node --import tsx admin.ts report
  if($LASTEXITCODE){$alert=$true}
}finally{Pop-Location}
if($alert){throw 'Inspect staging warnings before wider rollout'}

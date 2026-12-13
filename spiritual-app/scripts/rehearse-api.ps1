# Health only. No requests to the public alias, no service cutover.
param([int]$Prior=1)
$ErrorActionPreference='Stop'
$env:AWS_PROFILE='soulstride'
$env:AWS_REGION='ap-southeast-2'
$env:AWS_PAGER=''
if((aws sts get-caller-identity --query Account --output text) -ne '056235108029'){throw 'Wrong AWS account'}
$name='soulstride-staging-api'
$alias='test-'+[Guid]::NewGuid().ToString('N')
$probe=Join-Path $env:TEMP "$alias.json"
$result=Join-Path $env:TEMP "$alias-response.json"
$current=aws lambda get-alias --function-name $name --name preview --query FunctionVersion --output text
if($LASTEXITCODE -or $Prior -lt 1 -or [int]$current -le $Prior){throw 'Invalid version pair'}
[IO.File]::WriteAllText($probe,'{"requestContext":{"http":{"method":"GET","path":"/health","sourceIp":"192.0.2.1"}},"headers":{}}')
$created=$false
try{
  aws lambda create-alias --function-name $name --name $alias --function-version $current | Out-Null
  if($LASTEXITCODE){throw 'Alias unavailable'}
  $created=$true
  foreach($version in @($current, "$Prior", $current)){
    aws lambda update-alias --function-name $name --name $alias --function-version $version | Out-Null
    if($LASTEXITCODE){throw 'Alias update failed'}
    $invocation=aws lambda invoke --function-name $name --qualifier $alias --payload "fileb://$probe" $result | ConvertFrom-Json
    if($LASTEXITCODE -or $invocation.FunctionError -or $invocation.ExecutedVersion -ne $version){throw 'Incorrect version'}
    $response=Get-Content -LiteralPath $result -Raw | ConvertFrom-Json
    $body=$response.body | ConvertFrom-Json
    if($response.statusCode -ne 200 -or !$body.ok -or !$body.guideIndexed -or $body.schema -ne 1){throw 'Staging health failure'}
    Write-Output "Staging version $version served schema 1 with indexed evidence"
  }
}finally{
  if($created){
    aws lambda delete-alias --function-name $name --name $alias
    if($LASTEXITCODE){throw "Check temporary alias $alias"}
  }
  Remove-Item -LiteralPath $probe,$result -ErrorAction SilentlyContinue
}
if((aws lambda get-alias --function-name $name --name preview --query FunctionVersion --output text) -ne $current){throw 'Public alias changed during test'}

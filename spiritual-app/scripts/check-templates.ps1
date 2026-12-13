# Local validation only. Use the release workstation's pinned toolset.
$ErrorActionPreference='Stop'
$d=Join-Path $env:LOCALAPPDATA 'SoulStride'
$g=Join-Path $d 'cfn-guard-3.4.0'
$guard=Join-Path $g 'cfn-guard.exe'
if(!(Test-Path -LiteralPath $guard)){throw 'Install CloudFormation Guard 3.4.0 as described in OPERATIONS.md'}
if((& $guard --version) -ne 'cfn-guard 3.4.0'){throw 'Unexpected Guard version'}
$env:AWS_EC2_METADATA_DISABLED='true'
$rules=@('s3_bucket_level_public_access_prohibited',
  's3_bucket_public_read_prohibited',
  's3_bucket_public_write_prohibited',
  's3_bucket_server_side_encryption_enabled',
  's3_bucket_versioning_enabled',
  's3_bucket_policy_no_wildcard_action',
  's3_bucket_policy_no_wildcard_principal',
  's3_bucket_ssl_requests_only',
  'cloudfront_viewer_policy_https')
$pin='7f7340c26ae5d5e8874651dbffeb12e0e9f505b6'
$out=Join-Path $g "rules-$pin"
New-Item -ItemType Directory -Force $out | Out-Null
foreach($rule in $rules){
  $domain=if($rule -like 's3_*'){'amazon_s3'}else{'cloudfront'}
  $path=Join-Path $out "$rule.guard"
  if(!(Test-Path -LiteralPath $path)){
    curl.exe -fsSL --retry 2 "https://raw.githubusercontent.com/aws-cloudformation/aws-guard-rules-registry/$pin/rules/aws/$domain/$rule.guard" -o "$path.part"
    if($LASTEXITCODE){throw "Rule unavailable $rule"}
    Move-Item -LiteralPath "$path.part" -Destination $path
  }
  if(!(Get-Content -LiteralPath $path -Raw)){throw "Rule empty $rule"}
}
Push-Location "$PSScriptRoot/.."
try{
  cfn-lint.exe -t infra/storage.yml platform/template.yml -r ap-southeast-2
  if($LASTEXITCODE){throw 'Local lint failed'}
  & $guard validate --rules $out --data infra/storage.yml --data platform/template.yml --show-summary pass,fail --output-format single-line-summary
  if($LASTEXITCODE){throw 'Guard failed'}
}finally{Pop-Location}

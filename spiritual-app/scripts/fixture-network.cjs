// Only app.config.js on an ephemeral CI machine can register this plugin.
// Limit Android's cleartext exception to the forwarded loopback address.
const {withAndroidManifest,withDangerousMod}=require('expo/config-plugins');
const fs=require('node:fs');
const path=require('node:path');
module.exports=function fixtureNetwork(config){
  config=withAndroidManifest(config,c=>{
    c.modResults.manifest.application[0].$['android:networkSecurityConfig']='@xml/fixture_network';
    return c;
  });
  return withDangerousMod(config,['android',async c=>{
    const res=path.join(c.modRequest.platformProjectRoot,'app/src/main/res/xml');
    fs.mkdirSync(res,{recursive:true});
    fs.writeFileSync(path.join(res,'fixture_network.xml'),
      '<network-security-config><base-config cleartextTrafficPermitted="false"/>'+
      '<domain-config cleartextTrafficPermitted="true"><domain includeSubdomains="false">127.0.0.1</domain></domain-config></network-security-config>');
    return c;
  }]);
};

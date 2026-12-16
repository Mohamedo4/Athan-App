(async()=>{
 try{
 if(navigator.globalPrivacyControl||navigator.doNotTrack==='1'||location.hostname!=='mohamedo4.github.io')return;
 const {url,key}=await (await fetch('hub/config.json')).json();
 if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)||!key.startsWith('sb_publishable_'))return;
 await fetch(url+'/rest/v1/rpc/icl_view',{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:'{}',referrerPolicy:'no-referrer'});
 }catch{}
})();

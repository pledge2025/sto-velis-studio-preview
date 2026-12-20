/* RC isolation, not a substitute for separate backend access controls. */
(function(root){'use strict';
const production="https://qyyhktywqxkggkntojqa.supabase.co";
function validate(c){const url=String(c?.url||'').trim().replace(/\/$/,'');const key=String(c?.key||'').trim();
 if(!url&&!key)return {staging:true,url:'',key:''};
 if(url===production||!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(url)||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(key))return {staging:true,url:'',key:'',configError:true};
 return {staging:true,url,key};}
if(typeof module!=='undefined')module.exports={validate};else root.STO_CONFIG=Object.freeze(validate(root.STO_CONFIG));
})(typeof window!=='undefined'?window:globalThis);

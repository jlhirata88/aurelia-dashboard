(()=>{
 if(location.origin!=='https://aurelia-workspace.urelia--rize----ntegrated--unar--ivilization--roject.workers.dev')return;
 const banner=document.createElement('div');
 banner.setAttribute('role','status');
 banner.style.cssText='position:fixed;bottom:0;right:0;z-index:1000;background:#102236;color:white;padding:8px 14px;font:14px system-ui;max-width:calc(100% - 115px)';
 document.body.append(banner);
 const logout=document.createElement('form');
 logout.method='POST';logout.action='/auth/logout';
 logout.style.cssText='position:fixed;bottom:0;left:0;z-index:1001';
 logout.innerHTML='<button style="background:#102236;color:white;font-size:13px;padding:8px">Sign out</button>';
 document.body.append(logout);
 document.body.style.paddingBottom='65px';
 const show=text=>banner.textContent=text;
 let revision,data,timer,busy=false,dirty=false,blocked=false;
 const endpoint='/api/workspace';
 async function flush(){
  if(busy||blocked||!dirty)return;
  busy=true;dirty=false;
  try{
   const res=await fetch(endpoint,{method:'PUT',redirect:'error',headers:{'Content-Type':'application/json'},body:JSON.stringify({revision,data})});
   if(res.status===409||res.status===413){
    blocked=true;
    show(res.status===409?'Newer version on another device. Download your edits before reloading. ':'Workspace too large. Download your edits. ');
    const link=document.createElement('a');
    link.style.color='white';link.textContent='Download';link.download='aurelia-unsaved.json';
    link.onclick=()=>{link.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}))};
    banner.append(link);return;
   }
   if(!res.ok)throw Error();
   const result=await res.json();
   if(result.revision!==revision+1)throw Error();
   revision=result.revision;
   if(!dirty)show('Saved to Cloudflare');
  }catch{
   dirty=true;show('Unsaved · Check connection and sign-in. Retrying…');
   clearTimeout(timer);timer=setTimeout(flush,5000);return;
  }finally{busy=false}
  if(dirty)flush();
 }
 function schedule(){
  dirty=true;if(blocked)return;
  show('Saving…');clearTimeout(timer);timer=setTimeout(flush,450);
 }
 addEventListener('beforeunload',e=>{if(dirty||busy||blocked){e.preventDefault();e.returnValue=true}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
 window.cloudReady=(async()=>{
  show('Opening private workspace…');
  try{
   const res=await fetch(endpoint,{cache:'no-store',redirect:'error'});
   if(!res.ok)throw Error();
   const snapshot=await res.json();
   if(!Number.isSafeInteger(snapshot.revision)||!snapshot.data)throw Error();
   ({revision,data}=snapshot);
   window.cloudStore={
    getItem:k=>data[k]??null,
    setItem(k,v){if(data[k]!==v){data[k]=v;schedule()}},
    removeItem(k){if(Object.hasOwn(data,k)){delete data[k];schedule()}}
   };
   show('Connected · Reload for updates');
   return true;
  }catch{show('Could not open private workspace. Sign in again and reload.');return false}
 })();
})();

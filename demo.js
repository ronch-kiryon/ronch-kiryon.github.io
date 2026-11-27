(function(){
const now=new Date().toISOString();const M='m-1',A='a-1';
const db={profiles:[{"id": "m-1", "name": "מנהל לדוגמה", "phone": "", "role": "manager", "active": true, "approved": true, "created_at": now}, {"id": "u-y", "name": "בעל האתר (דוגמה)", "phone": "", "is_owner": true, "role": "manager", "active": true, "approved": true, "created_at": now}, {"id": "u-d", "name": "נועה", "phone": "", "role": "employee", "active": true, "approved": true, "created_at": now}, {"id": "u0", "name": "דניאל", "phone": "", "role": "employee", "active": true, "approved": true, "created_at": now}, {"id": "u1", "name": "מאיה", "phone": "", "role": "employee", "active": true, "approved": true, "created_at": now}, {"id": "u3", "name": "שירה", "phone": "", "role": "employee", "active": true, "approved": true, "created_at": now}, {"id": "u4", "name": "איתי", "phone": "", "role": "employee", "active": true, "approved": true, "created_at": now}, {"id": "u5", "name": "תמר", "phone": "", "role": "employee", "active": true, "approved": true, "created_at": now}],
 settings:[{id:1,data:{days:[0,1,2,3,4,5],ev:2,m10:true,ms:true,msNeed:2,bake:true,mgrPhone:''}}],
 availability:[{"user_id": "u0", "week": "2026-12-06", "picks": {"0": ["off"], "1": ["off"], "2": ["off"], "3": ["e430"], "4": ["e430"], "5": ["off"], "6": ["mss"]}, "note": "", "created_at": now, "updated_at": now}, {"user_id": "u1", "week": "2026-12-06", "picks": {"0": ["e330"], "1": ["e330"], "2": ["off"], "3": ["off"], "4": ["e330"], "5": ["mor"], "6": ["mss"]}, "note": "", "created_at": now, "updated_at": now}, {"user_id": "u-y", "week": "2026-12-06", "picks": {"0": ["e430"], "1": ["e330"], "2": ["off"], "3": ["mor"], "4": ["off"], "5": ["off"], "6": ["off"]}, "note": "", "created_at": now, "updated_at": now}, {"user_id": "u3", "week": "2026-12-06", "picks": {"0": ["off"], "1": ["mor"], "2": ["mor"], "3": ["mor"], "4": ["mor"], "5": ["a630"], "6": ["off"]}, "note": "", "created_at": now, "updated_at": now}, {"user_id": "u4", "week": "2026-12-06", "picks": {"0": ["mor"], "1": ["mor"], "2": ["mor"], "3": ["mor"], "4": ["off"], "5": ["off"], "6": ["off"]}, "note": "", "created_at": now, "updated_at": now}, {"user_id": "u5", "week": "2026-12-06", "picks": {"0": ["off"], "1": ["off"], "2": ["off"], "3": ["e430"], "4": ["off"], "5": ["off"], "6": ["mss"]}, "note": "", "created_at": now, "updated_at": now}],
 availability_history:[],
 unlocks:[],leave_requests:[],
 schedules:[],published_schedules:[{week:"2026-12-06",cells:{"0":[{e:"u4",o:"m7",n:"איתי"},{e:"u1",o:"e330",n:"מאיה"}],"1":[{e:"u3",o:"m7",n:"שירה"},{e:"u1",o:"e430",n:"מאיה"}],"2":[{e:"u3",o:"m830",n:"שירה"},{e:"u0",o:"e330",n:"דניאל"}],"5":[{e:"u3",o:"a630",n:"שירה"}],"6":[{e:"u3",o:"mss",n:"שירה"}]},notes:{},published_at:now,updated_at:now}],manager_state:[]};
window.__db=db;
function Q(t){let filt=[],op='select',payload=null,single=false;
 const api={select(){return api},range(){return api},order(){return api},eq(k,v){filt.push([k,v]);return api},maybeSingle(){single=true;return api},
  upsert(p){op='upsert';payload=p;return api},insert(p){op='insert';payload=p;return api},update(p){op='update';payload=p;return api},delete(){op='delete';return api},
  then(res,rej){db[t]=db[t]||[];let r=db[t].filter(x=>filt.every(([k,v])=>x[k]===v));
   if(op==='upsert'||op==='insert'){const p={...payload,created_at:now,updated_at:now,id:payload.id||Math.random().toString(36).slice(2)};if(t==='schedules'||t==='published_schedules')db[t]=db[t].filter(x=>x.week!==p.week);if(t==='availability')db[t]=db[t].filter(x=>!(x.user_id===p.user_id&&x.week===p.week));if(t==='leave_requests')p.status=p.status||'pending';db[t].push(p)}
   if(op==='update')r.forEach(x=>Object.assign(x,payload));if(op==='delete')db[t]=db[t].filter(x=>!r.includes(x));
   return Promise.resolve({data:single?(r[0]||null):r,error:null}).then(res,rej)}};return api}
let cb;const uid=localStorage.getItem('fakeuid')||M;
window.supabase={createClient:()=>({from:Q,rpc:(n)=>{(window.__calls=window.__calls||[]).push(n);return Promise.resolve({error:null})},
 auth:{onAuthStateChange:f=>{cb=f;setTimeout(()=>f('SIGNED_IN',{user:{id:uid}}),10)},getSession:async()=>({data:{session:{user:{id:uid}}}}),signOut:async()=>{cb('SIGNED_OUT',null)},signInWithPassword:async()=>({error:null}),signUp:async()=>({data:{session:null},error:null}),resetPasswordForEmail:async()=>({error:null}),updateUser:async()=>({error:null})},
 channel:()=>({on(){return this},subscribe(){return this}}),removeChannel(){}})};
window.RONCH_CONFIG={url:'x',key:'y'};
})();

/* ---- demo-only: banner + quick role switcher (no real data, resets on reload) ---- */
document.addEventListener('DOMContentLoaded',function(){
  var who=localStorage.getItem('fakeuid')||'m-1';
  var bar=document.createElement('div');
  bar.setAttribute('style','position:sticky;top:0;z-index:50;background:#b3412e;color:#fff;padding:8px 12px;font:600 14px Assistant,Arial,sans-serif;display:flex;gap:8px;flex-wrap:wrap;align-items:center;direction:rtl');
  var b=function(id,l){return '<button data-demo="'+id+'" style="border:0;border-radius:8px;padding:6px 10px;font:inherit;cursor:pointer;background:'+(who===id?'#f6d34f':'#fff')+';color:#1d120c">'+l+'</button>'};
  bar.innerHTML='<span>גרסת ניסיון עם נתוני דוגמה. שום דבר כאן לא נשמר ולא משפיע על האתר האמיתי.</span>'+b('u-y','בעל האתר')+b('m-1','מנהל')+b('u3','עובדת (שירה)');
  document.body.insertBefore(bar,document.body.firstChild);
  bar.addEventListener('click',function(e){var t=e.target.closest('[data-demo]');if(!t)return;localStorage.setItem('fakeuid',t.dataset.demo);location.reload()});
});

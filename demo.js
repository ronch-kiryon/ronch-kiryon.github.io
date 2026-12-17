(function(){
const now=new Date().toISOString();const today=new Date(Date.now()+2*3600e3).toISOString().slice(0,10);
function sundayOf(k){const d=new Date(k+'T12:00:00Z');d.setUTCDate(d.getUTCDate()-d.getUTCDay());return d.toISOString().slice(0,10)}
const add=(k,n)=>{const d=new Date(k+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const W=sundayOf(today),W2=add(W,7),mon=today.slice(0,7);
const P=(id,name,role,extra)=>Object.assign({id,name,phone:'',role,active:true,approved:true,created_at:now},extra||{});
const db={profiles:[P('own','בעל האתר (דוגמה)','manager',{is_owner:true}),P('mgr','מנהל לדוגמה','manager'),P('u1','מאיה','employee'),P('u2','נועה','employee'),P('u3','דניאל','employee'),P('u4','איתי','employee')],
 settings:[{id:1,data:{days:[0,1,2,3,4,5],ev:2,m10:true,ms:true,msNeed:2,bake:true,mgrPhone:''}}],
 availability:[],availability_history:[],unlocks:[],leave_requests:[],off_exempt:[],manager_state:[],
 schedules:[],published_schedules:[],
 lates:[{id:'l1',user_id:'u1',day:mon+'-02',note:'20 דק',created_at:now},{id:'l2',user_id:'u3',day:mon+'-03',note:'',created_at:now},{id:'l3',user_id:'u3',day:mon+'-05',note:'',created_at:now},{id:'l4',user_id:'u3',day:mon+'-06',note:'',created_at:now},{id:'old',user_id:'u1',day:'2020-01-05',note:'',created_at:now}],
 swap_requests:[],swap_offers:[]};
const cellsFor=()=>{const c={};for(let d=0;d<7;d++)c[d]=[{e:'u1',o:'m7'},{e:'u2',o:'m830'},{e:'u3',o:'e330'}];c[3].push({e:'u4',o:'e430',t:'עד 19:00'});return c};
[W,W2,add(W,14)].forEach(w=>{db.published_schedules.push({week:w,cells:cellsFor(),notes:{},published_at:now});db.schedules.push({week:w,cells:cellsFor(),targets:{},notes:{},published:true,updated_at:now})});
try{const sv=sessionStorage.getItem('fakedb');if(sv)Object.assign(db,JSON.parse(sv))}catch(e){}
const persist=()=>{try{sessionStorage.setItem('fakedb',JSON.stringify(db))}catch(e){}};
window.__db=db;window.__W=W;window.__W2=W2;
function Q(t){let filt=[],op='select',payload=null,single=false;
 const api={select(){return api},range(){return api},order(){return api},eq(k,v){filt.push([k,v]);return api},maybeSingle(){single=true;return api},
  upsert(p){op='upsert';payload=p;return api},insert(p){op='insert';payload=p;return api},update(p){op='update';payload=p;return api},delete(){op='delete';return api},
  then(res,rej){db[t]=db[t]||[];let r=db[t].filter(x=>filt.every(([k,v])=>x[k]===v));let err=null;
   if(op==='upsert'||op==='insert'){const p={created_at:now,updated_at:now,id:Math.random().toString(36).slice(2),...payload};
     if(t==='swap_requests'){p.status='open';if(db.swap_requests.some(x=>x.status==='open'&&x.week===p.week&&x.day===p.day&&x.slot===p.slot&&x.requester===p.requester))err={message:'duplicate key value violates unique constraint "swap_one_open"'}}
     if(!err){if(t==='schedules'||t==='published_schedules')db[t]=db[t].filter(x=>x.week!==p.week);db[t].push(p)}}
   if(op==='update')r.forEach(x=>Object.assign(x,payload));if(op==='delete')db[t]=db[t].filter(x=>!r.includes(x));
   if(op!=='select')persist();
   return Promise.resolve({data:single?(r[0]||null):r,error:err}).then(res,rej)}};return api}
function rpc(n,a){(window.__calls=window.__calls||[]).push([n,a]);
 if(n==='mgr_decide_swap'){const r=db.swap_requests.find(x=>x.id===a.rid);if(!r||r.status!=='open')return Promise.resolve({error:{message:'swap not open'}});
  if(!a.approve){r.status='rejected';persist();return Promise.resolve({error:null})}
  const nm=db.profiles.find(p=>p.id===a.pick).name;[...db.published_schedules,...db.schedules].filter(x=>x.week===r.week).forEach(x=>{(x.cells[r.day]||[]).forEach(c=>{if(c.e===r.requester&&c.o===r.slot){c.e=a.pick;c.n=nm}})});
  r.status='approved';r.chosen=a.pick;persist();}
 return Promise.resolve({error:null})}
let cb;const uid=localStorage.getItem('fakeuid')||'mgr';
window.supabase={createClient:()=>({from:Q,rpc,
 auth:{onAuthStateChange:f=>{cb=f;setTimeout(()=>f('SIGNED_IN',{user:{id:uid}}),10)},getSession:async()=>({data:{session:{user:{id:uid}}}}),signOut:async()=>{cb('SIGNED_OUT',null)},signInWithPassword:async()=>({error:null}),signUp:async()=>({data:{session:null},error:null}),resetPasswordForEmail:async()=>({error:null}),updateUser:async()=>({error:null})},
 channel:()=>({on(){return this},subscribe(){return this}}),removeChannel(){}})};
window.RONCH_CONFIG={url:'x',key:'y'};
})();

document.addEventListener('DOMContentLoaded',function(){
  var who=localStorage.getItem('fakeuid')||'mgr';
  var bar=document.createElement('div');
  bar.setAttribute('style','position:sticky;top:0;z-index:50;background:#b3412e;color:#fff;padding:8px 12px;font:600 14px Assistant,Arial,sans-serif;display:flex;gap:8px;flex-wrap:wrap;align-items:center;direction:rtl');
  var b=function(id,l){return '<button data-demo="'+id+'" style="border:0;border-radius:8px;padding:6px 10px;font:inherit;cursor:pointer;background:'+(who===id?'#f6d34f':'#fff')+';color:#1d120c">'+l+'</button>'};
  bar.innerHTML='<span>גרסת ניסיון עם נתוני דוגמה. שום דבר כאן לא משפיע על האתר האמיתי.</span>'+b('mgr','מנהל')+b('u1','עובדת (מאיה)')+b('u4','עובד (איתי)')+b('u3','עובד (דניאל, 3 איחורים)')+'<button data-demo="reset" style="border:0;border-radius:8px;padding:6px 10px;font:inherit;cursor:pointer;background:#fff;color:#1d120c">איפוס הדוגמה</button>';
  document.body.insertBefore(bar,document.body.firstChild);
  bar.addEventListener('click',function(e){var t=e.target.closest('[data-demo]');if(!t)return;if(t.dataset.demo==='reset'){sessionStorage.removeItem('fakedb')}else localStorage.setItem('fakeuid',t.dataset.demo);location.reload()});
});

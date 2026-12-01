const initial=[{id:1,title:'Дижитал маркетинг',category:'Маркетинг',price:120000,desc:'Дижитал маркетингийн суурь ойлголт, зорилтот хэрэглэгч болон контент төлөвлөлтийг сур.',art:'01 / DIGITAL',visual:'DIGITAL MARKETING',cls:'a1'}];let courses=initial;try{let x=JSON.parse(localStorage.getItem('nova-courses'));if(Array.isArray(x))courses=x.filter(c=>!(/brand|брэнд/i.test(String(c.title||''))||/social media|сошиал медиа/i.test(String(c.title||'')))).map(c=>/дижитал маркетинг/i.test(String(c.title||''))?{...c,price:120000}:c)}catch{}const $=s=>document.querySelector(s),money=n=>Number(n).toLocaleString('en-US')+'₮',safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));function toast(t){let e=$('#toast');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2300)}function render(){let term=$('#search').value.toLowerCase(),cat=$('#category').value,shown=courses.filter(c=>(cat==='Бүгд'||c.category===cat)&&(c.title+' '+c.desc).toLowerCase().includes(term));$('#grid').innerHTML=shown.map(c=>`<article class="card"><div class="art ${c.cls||'a1'}"><small>${safe(c.art||'NOVA / COURSE')}</small><b>${safe(c.visual||c.title)}</b></div><div class="info"><span class="tags">${safe(c.category)} · Сургалт</span><h3>${safe(c.title)}</h3><p>${safe(c.desc)}</p><div class="foot"><b>${money(c.price)}</b><div class="course-actions"><button data-id="${c.id}">Хичээлүүд ↗</button><button class="buy-course-btn" data-buy-id="${c.id}">Худалдан авах</button></div></div></div></article>`).join('');$('#empty').hidden=shown.length>0;document.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{let c=courses.find(x=>x.id==b.dataset.id);$('#courseDetails').innerHTML=`<small>${safe(c.category)}</small><h2>${safe(c.title)}</h2><p>${safe(c.desc)}</p><h2>${money(c.price)}</h2><div class="course-detail-payment"><b>${money(c.price)}</b><span>Нэг удаагийн төлбөр</span></div><button class="btn" data-course-buy="${c.id}">Худалдан авах →</button><p class="payment-caption">Төлбөрийн хүсэлт илгээж, админаар баталгаажуулна. QPay холболт удахгүй.</p>`;$('#courseDetails').querySelector('[data-course-buy]').onclick=()=>{const selected=courses.find(x=>String(x.id)===String(c.id));$('#courseModal').close();if(selected)openPayment(selected)};$('#courseModal').showModal()})}function save(){localStorage.setItem('nova-courses',JSON.stringify(courses))}function adminRender(){$('#count').textContent=courses.length;$('#adminList').innerHTML=courses.map(c=>`<div class="admin-row"><span>${safe(c.title)} · ${money(c.price)}</span><button data-del="${c.id}">Устгах</button></div>`).join('');document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{courses=courses.filter(c=>c.id!=b.dataset.del);save();render();adminRender()})}$('#search').oninput=render;$('#category').onchange=render;$('#login').onclick=()=>$('#loginModal').showModal();$('#admin').onclick=()=>$('#adminLoginModal').showModal();
$('#adminLoginForm').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);if(!novaSupabase){$('#adminLoginError').textContent='Эхлээд Supabase тохируулна уу.';$('#adminLoginError').hidden=false;return;}try{const{data,error}=await novaSupabase.auth.signInWithPassword({email:String(f.get('email')).trim(),password:String(f.get('password'))});if(error)throw error;if(data.user?.app_metadata?.role!=='admin'){await novaSupabase.auth.signOut();throw new Error('Энэ бүртгэлд админ эрх олгоогүй байна.');}isNovaAdmin=true;$('#adminLoginError').hidden=true;$('#adminLoginModal').close();adminRender();$('#adminModal').showModal();e.target.reset();}catch(err){$('#adminLoginError').textContent=err.message||'Админ нэвтрэлт амжилтгүй.';$('#adminLoginError').hidden=false;}};$('#add').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);courses.push({id:Date.now(),title:f.get('title'),price:Number(f.get('price')),category:f.get('category'),desc:'Сургалтын мэдээлэл удахгүй нэмэгдэнэ.',art:'NOVA / NEW',visual:String(f.get('title')).toUpperCase(),cls:'a2'});save();render();adminRender();e.target.reset();toast('Demo сургалт нэмэгдлээ')};document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());document.querySelectorAll('dialog').forEach(d=>d.onclick=e=>{if(e.target===d)d.close()});render();


// ===== COURSE MODULES (browser demo) =====
const moduleKey='nova-modules', progressKey='nova-progress';
let modules=[];
try { modules=JSON.parse(localStorage.getItem(moduleKey))||[]; } catch {}
let progress={};
try { progress=JSON.parse(localStorage.getItem(progressKey))||{}; } catch {}
if(!modules.length){
  modules=[{"id":1,"courseId":1,"title":"Facebook пэйжийн тохиргоо ба удирдлага","lessons":[{"id":101,"title":"Пэйж нээх, тохиргоо хийх","video":"","material":""},{"id":102,"title":"Business хаяг үүсгэх, Owner нэмэх","video":"","material":""},{"id":103,"title":"Пэйж merge хийх (нэгтгэх)","video":"","material":""},{"id":104,"title":"Пэйж дээр админ нэмэх, хасах","video":"","material":""},{"id":105,"title":"Пэйж, аккаунт устгах, түр хаах","video":"","material":""},{"id":106,"title":"Пэйж хөгжүүлэхэд анхаарах зүйлс","video":"","material":""},{"id":107,"title":"Хаягаа баталгаажуулах notification ирсэн тохиолдолд яах вэ?","video":"","material":""},{"id":108,"title":"Пэйжийн постууд дээр Reaction дарсан хүмүүст пэйж Like дарах урилга явуулах","video":"","material":""},{"id":109,"title":"Пэйж нэр солих","video":"","material":""},{"id":110,"title":"Энгийн автомат хариулагч","video":"","material":""},{"id":111,"title":"Фэйсбүүк дээр азтан шалгаруулах","video":"","material":""},{"id":112,"title":"Instagram Professional хаяг нээж пэйжтэйгээ холбох, салгах","video":"","material":""},{"id":113,"title":"Пэйж, групп худалдаж авахдаа анхаарах зүйлс","video":"","material":""},{"id":114,"title":"Алдсан пэйж сэргээх","video":"","material":""}]},{"id":2,"courseId":1,"title":"Boost Adsmanager","lessons":[{"id":201,"title":"Boost гэж юу вэ?","video":"","material":""},{"id":202,"title":"Хаягаа бэлдэх, картаа холбох","video":"","material":""},{"id":203,"title":"Boost карт нэмэх, хасах","video":"","material":""},{"id":204,"title":"Бүүст хийхэд ямар контент тохиромжтой вэ?","video":"","material":""},{"id":205,"title":"Ads Manager Boost хийх Engagement","video":"","material":""},{"id":206,"title":"Ads Manager Boost хийх Message","video":"","material":""},{"id":207,"title":"Ads Manager Boost хийх Call","video":"","material":""},{"id":208,"title":"Business account үүсгэх, Owner нэмэх (Custom Audience үүсгэхэд шаардлагатай)","video":"","material":""},{"id":209,"title":"Boost Reject болдог шалтгаан","video":"","material":""},{"id":210,"title":"Бүүстээ сайн явж байгаа эсэхийг хэрхэн шалгах вэ?","video":"","material":""},{"id":211,"title":"Boost зарцуулалтын хязгаар тавих","video":"","material":""},{"id":212,"title":"Нэмэлт ad account үүсгэх","video":"","material":""},{"id":213,"title":"Ad Account алдсан эсэхээ шалгах","video":"","material":""},{"id":214,"title":"Ads Manager Boost устгах","video":"","material":""},{"id":215,"title":"Ads Manager Boost сунгах","video":"","material":""},{"id":216,"title":"Бүүстийн зардал хянах, задаргаа татах","video":"","material":""},{"id":217,"title":"Live Boost хийх","video":"","material":""}]}];
  localStorage.setItem(moduleKey,JSON.stringify(modules));
}
const saveModules=()=>localStorage.setItem(moduleKey,JSON.stringify(modules));
const saveProgress=()=>localStorage.setItem(progressKey,JSON.stringify(progress));
const lessonKey=(c,l)=>`${c}:${l}`;
async function showModules(course){
  let hasAccess=false;
  if(novaSupabase&&novaUser){
    const {data}=await novaSupabase.from('course_access').select('id').eq('user_id',novaUser.id).eq('course_id',String(course.id)).eq('is_active',true).limit(1);
    hasAccess=!!data?.length;
  }
  const list=modules.filter(m=>String(m.courseId)===String(course.id));
  const all=list.flatMap(m=>m.lessons||[]), done=all.filter(l=>progress[lessonKey(course.id,l.id)]).length;
  const pct=all.length?Math.round(done/all.length*100):0;
  $('#modulesContent').innerHTML=`<small>${safe(course.category)}</small><h2>${safe(course.title)} — Хичээлийн хөтөлбөр</h2>${hasAccess?`<p>Таны ахиц: <b>${pct}%</b> (${done}/${all.length} хичээл)</p><div class="progress-track"><span style="width:${pct}%"></span></div>`:`<div class="access-locked"><b>🔒 Хичээл үзэх эрх хараахан нээгдээгүй</b><p>Админ таны эрхийг зөвшөөрсний дараа видео болон материалын холбоос идэвхжинэ.</p>${!novaUser?'<p>Эхлээд бүртгүүлж эсвэл нэвтэрнэ үү.</p>':''}</div>`}`+
    (list.length?list.map(m=>`<section class="module-block"><h3>${safe(m.title)}</h3>${(m.lessons||[]).map(l=>`<article class="lesson"><label>${hasAccess?`<input type="checkbox" data-progress="${l.id}" ${progress[lessonKey(course.id,l.id)]?'checked':''}>`:'<span class="lesson-lock">🔒</span>'} ${safe(l.title)}</label><div class="lesson-links">${hasAccess&&l.video?`<a href="${safe(l.video)}" target="_blank" rel="noopener">▶ Видео үзэх</a>`:''}${hasAccess&&l.material?`<a href="${safe(l.material)}" target="_blank" rel="noopener" download>↓ Материал татах</a>`:''}${!hasAccess?'<span class="locked-label">Админы зөвшөөрөл хүлээж байна</span>':''}</div></article>`).join('')}</section>`).join(''):'<p>Хичээл удахгүй нэмэгдэнэ.</p>');
  $('#modulesContent').querySelectorAll('[data-progress]').forEach(el=>el.onchange=()=>{progress[lessonKey(course.id,el.dataset.progress)]=el.checked;saveProgress();showModules(course)});
  $('#modulesModal').showModal();
}
const originalRender=render;
render=function(){
  originalRender();
  document.querySelectorAll('#grid [data-id]').forEach(b=>{
    b.textContent='Хичээлүүд ↗';
    b.onclick=()=>{const c=courses.find(x=>String(x.id)===String(b.dataset.id));if(c)showModules(c)};
  });
  document.querySelectorAll('#grid [data-buy-id]').forEach(b=>{
    b.onclick=()=>{const c=courses.find(x=>String(x.id)===String(b.dataset.buyId));if(c)openPayment(c)};
  });
};
const originalAdminRender=adminRender;
adminRender=function(){
  originalAdminRender();
  if(isNovaAdmin)renderAccessAdmin();
  $('#moduleCourse').innerHTML=courses.map(c=>`<option value="${c.id}">${safe(c.title)}</option>`).join('');
  $('#moduleAdminList').innerHTML=modules.map(m=>`<div class="admin-row"><span>${safe(m.title)} · ${(m.lessons||[]).length} хичээл</span><button type="button" data-module-del="${m.id}">Устгах</button></div>${(m.lessons||[]).map(l=>`<div class="admin-row"><span>↳ ${safe(l.title)}</span><button type="button" data-lesson-edit="${l.id}" data-module-id="${m.id}">Засах</button></div>`).join()}`).join('');
  $('#moduleAdminList').querySelectorAll('[data-module-del]').forEach(b=>b.onclick=()=>{modules=modules.filter(m=>m.id!=b.dataset.moduleDel);saveModules();adminRender()});
  $('#moduleAdminList').querySelectorAll('[data-lesson-edit]').forEach(b=>b.onclick=()=>{
    const m=modules.find(x=>String(x.id)===b.dataset.moduleId), l=m?.lessons.find(x=>String(x.id)===b.dataset.lessonEdit);if(!m||!l)return;
    const f=$('#moduleForm');f.elements.courseId.value=m.courseId;f.elements.moduleTitle.value=m.title;f.elements.lessonTitle.value=l.title;f.elements.video.value=l.video||'';f.elements.material.value=l.material||'';f.elements.editId.value=l.id;
  });
};
async function renderAccessAdmin(){
 const host=$('#accessAdminList');if(!host)return;
 if(!novaSupabase||!isNovaAdmin){host.innerHTML='<p>Админ эрхтэй Supabase бүртгэлээр нэвтэрнэ үү.</p>';return;}
 host.innerHTML='<p>Хэрэглэгчдийн жагсаалт ачаалж байна…</p>';
 const {data:users,error}=await novaSupabase.from('profiles').select('id,full_name,phone,created_at').order('created_at',{ascending:false});
 if(error){host.innerHTML=`<p class="error">${safe(error.message)}</p>`;return;}
 const {data:access}=await novaSupabase.from('course_access').select('id,user_id,course_id,is_active');
 host.innerHTML=(users||[]).map(u=>{
   const options=courses.map(c=>`<option value="${safe(c.id)}">${safe(c.title)}</option>`).join('');
   const granted=(access||[]).filter(a=>a.user_id===u.id&&a.is_active).map(a=>String(a.course_id));
   return `<div class="access-admin-row"><div><b>${safe(u.full_name||'Нэргүй хэрэглэгч')}</b><small>${safe(u.phone||'')} · ${safe(u.id)}</small><small>Олгосон эрх: ${granted.length?granted.map(id=>safe(courses.find(c=>String(c.id)===id)?.title||id)).join(', '):'Байхгүй'}</small></div><div class="access-admin-controls"><select data-access-course="${u.id}">${options}</select><button type="button" data-grant-user="${u.id}">Зөвшөөрөх</button><button type="button" data-revoke-user="${u.id}">Цуцлах</button></div></div>`;
 }).join('')||'<p>Одоогоор бүртгэлтэй хэрэглэгч алга.</p>';
 host.querySelectorAll('[data-grant-user]').forEach(b=>b.onclick=async()=>{const userId=b.dataset.grantUser,courseId=host.querySelector(`[data-access-course="${userId}"]`).value;const{error}=await novaSupabase.from('course_access').upsert({user_id:userId,course_id:String(courseId),is_active:true,granted_by:novaUser.id},{onConflict:'user_id,course_id'});if(error){toast('Эрх олгоход алдаа: '+error.message);return;}toast('Хичээл үзэх эрх олголоо');renderAccessAdmin();});
 host.querySelectorAll('[data-revoke-user]').forEach(b=>b.onclick=async()=>{const userId=b.dataset.revokeUser,courseId=host.querySelector(`[data-access-course="${userId}"]`).value;const{error}=await novaSupabase.from('course_access').update({is_active:false}).eq('user_id',userId).eq('course_id',String(courseId));if(error){toast('Эрх цуцлахад алдаа: '+error.message);return;}toast('Хичээл үзэх эрх цуцлагдлаа');renderAccessAdmin();});
}
$('#moduleForm').onsubmit=e=>{
  e.preventDefault();const f=new FormData(e.target), courseId=Number(f.get('courseId'));
  let title=String(f.get('moduleTitle')).trim(), lessonTitle=String(f.get('lessonTitle')).trim();
  let m=modules.find(x=>x.courseId===courseId&&x.title===title);
  if(!m){m={id:Date.now(),courseId,title,lessons:[]};modules.push(m)}
  const editId=String(f.get('editId')||'');
  const lesson={id:editId?Number(editId):Date.now()+1,title:lessonTitle,video:String(f.get('video')||'').trim(),material:String(f.get('material')||'').trim()};
  const idx=m.lessons.findIndex(l=>String(l.id)===editId);
  if(idx>=0)m.lessons[idx]=lesson;else m.lessons.push(lesson);
  saveModules();adminRender();e.target.reset();toast('Модуль, хичээл хадгалагдлаа');
};

render();

// ===== GENERAL POST PUBLISHING (browser demo) =====
const postKey='nova-posts';
let posts=[];
try{posts=JSON.parse(localStorage.getItem(postKey))||[]}catch{}
const savePosts=()=>localStorage.setItem(postKey,JSON.stringify(posts));
function renderPosts(){
 const published=posts.filter(p=>p.status==='published');
 $('#postsGrid').innerHTML=published.map(p=>`<article class="post-card">${p.image?`<img src="${safe(p.image)}" alt="${safe(p.title)}" loading="lazy">`:''}<div class="post-copy"><h3>${safe(p.title)}</h3><p>${safe(p.body)}</p>${p.link?`<a href="${safe(p.link)}" target="_blank" rel="noopener">Дэлгэрэнгүй ↗</a>`:''}</div></article>`).join('');
 $('#postsEmpty').hidden=published.length>0;
}
const priorAdminRender=adminRender;
adminRender=function(){
 priorAdminRender();
 const host=$('#postAdminList');if(!host)return;
 host.innerHTML=posts.map(p=>`<div class="admin-row"><span>${safe(p.title)} <span class="post-admin-status">${p.status==='published'?'Нийтэлсэн':'Draft'}</span></span><span><button type="button" data-post-edit="${p.id}">Засах</button><button type="button" data-post-delete="${p.id}">Устгах</button></span></div>`).join('');
 host.querySelectorAll('[data-post-delete]').forEach(b=>b.onclick=()=>{posts=posts.filter(p=>String(p.id)!==b.dataset.postDelete);savePosts();renderPosts();adminRender();toast('Пост устгагдлаа')});
 host.querySelectorAll('[data-post-edit]').forEach(b=>b.onclick=()=>{const p=posts.find(x=>String(x.id)===b.dataset.postEdit);if(!p)return;const f=$('#postForm');f.elements.postTitle.value=p.title;f.elements.postBody.value=p.body;f.elements.postImage.value=p.image||'';f.elements.postLink.value=p.link||'';f.elements.postStatus.value=p.status;f.elements.postEditId.value=p.id;f.scrollIntoView({behavior:'smooth',block:'center'})});
};
$('#postForm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),id=String(f.get('postEditId')||'');const post={id:id||String(Date.now()),title:String(f.get('postTitle')).trim(),body:String(f.get('postBody')).trim(),image:String(f.get('postImage')||'').trim(),link:String(f.get('postLink')||'').trim(),status:String(f.get('postStatus')||'draft')};const i=posts.findIndex(p=>String(p.id)===id);if(i>=0)posts[i]=post;else posts.unshift(post);savePosts();renderPosts();adminRender();e.target.reset();toast(post.status==='published'?'Пост нийтлэгдлээ':'Draft хадгалагдлаа')};
renderPosts();


// ===== SUPABASE AUTH =====
let novaSupabase=null, novaUser=null, isNovaAdmin=false;
const authMsg=(message,error=false)=>{const el=document.querySelector('#authMessage');if(!el)return;el.textContent=message||'';el.classList.toggle('error',!!error)};
const authConfigured=()=>window.supabase&&window.NOVA_SUPABASE_URL&&!window.NOVA_SUPABASE_URL.includes('YOUR-PROJECT')&&window.NOVA_SUPABASE_ANON_KEY&&!window.NOVA_SUPABASE_ANON_KEY.includes('YOUR_SUPABASE');
function authMode(mode){const reg=mode==='register';$('#registerForm').hidden=!reg;$('#signInForm').hidden=reg;$('#showRegister').classList.toggle('active',reg);$('#showLogin').classList.toggle('active',!reg);$('#authTitle').textContent=reg?'Шинэ бүртгэл үүсгэх.':'Тавтай морил.';$('#authIntro').textContent=reg?'Мэдээллээ бөглөөд Nova Community-д нэгдээрэй.':'Бүртгэлтэй имэйл, нууц үгээрээ нэвтэрнэ үү.';$('#accountPanel').hidden=true;authMsg('')}
function updateAuthUI(user){novaUser=user||null;isNovaAdmin=user?.app_metadata?.role==='admin';const btn=$('#login');if(user){const name=user.user_metadata?.full_name||user.email||'Хэрэглэгч';btn.textContent=name.length>18?name.slice(0,16)+'…':name;$('#accountName').textContent=name+' — нэвтэрсэн';$('#accountPanel').hidden=false;$('#registerForm').hidden=true;$('#signInForm').hidden=true;$('#showRegister').hidden=true;$('#showLogin').hidden=true;$('#authTitle').textContent='Таны бүртгэл';$('#authIntro').textContent='Nova-Marketing-д тавтай морил.'}else{btn.textContent='Нэвтрэх';$('#accountPanel').hidden=true;$('#showRegister').hidden=false;$('#showLogin').hidden=false;authMode('register')}}
async function initNovaAuth(){if(!authConfigured()){$('#login').onclick=()=>{$('#loginModal').showModal();authMsg('Supabase холбохын тулд public/supabase-config.js файлд Project URL болон anon/publishable key оруулна уу.',true)};return}novaSupabase=window.supabase.createClient(window.NOVA_SUPABASE_URL,window.NOVA_SUPABASE_ANON_KEY);const{data:{session}}=await novaSupabase.auth.getSession();updateAuthUI(session?.user||null);novaSupabase.auth.onAuthStateChange((_e,s)=>updateAuthUI(s?.user||null));$('#login').onclick=()=>{$('#loginModal').showModal();if(novaUser){$('#registerForm').hidden=true;$('#signInForm').hidden=true;$('#accountPanel').hidden=false}else authMode('register')}}
$('#showRegister').onclick=()=>authMode('register');$('#showLogin').onclick=()=>authMode('login');
$('#registerForm').onsubmit=async e=>{e.preventDefault();if(!novaSupabase)return authMsg('Supabase тохиргоо хийгдээгүй байна.',true);const f=new FormData(e.currentTarget),fullName=String(f.get('fullName')).trim(),email=String(f.get('email')).trim(),phone=String(f.get('phone')).trim(),password=String(f.get('password'));if(password!==String(f.get('confirmPassword')))return authMsg('Нууц үг хоорондоо таарахгүй байна.',true);const b=e.currentTarget.querySelector('button[type=submit]');b.disabled=true;b.textContent='Бүртгэж байна…';try{const{data,error}=await novaSupabase.auth.signUp({email,password,options:{data:{full_name:fullName,phone}}});if(error)throw error;if(data.session){updateAuthUI(data.user);authMsg('Бүртгэл амжилттай. Тавтай морил!')}else authMsg('Бүртгэл үүслээ. Имэйл рүү илгээсэн баталгаажуулах холбоосыг нээнэ үү.')}catch(err){authMsg(err.message||'Бүртгэл үүсгэхэд алдаа гарлаа.',true)}finally{b.disabled=false;b.textContent='Бүртгүүлэх'}};
$('#signInForm').onsubmit=async e=>{e.preventDefault();if(!novaSupabase)return authMsg('Supabase тохиргоо хийгдээгүй байна.',true);const f=new FormData(e.currentTarget),b=e.currentTarget.querySelector('button[type=submit]');b.disabled=true;b.textContent='Нэвтэрч байна…';try{const{data,error}=await novaSupabase.auth.signInWithPassword({email:String(f.get('email')).trim(),password:String(f.get('password'))});if(error)throw error;updateAuthUI(data.user);authMsg('Амжилттай нэвтэрлээ.')}catch(err){authMsg(err.message||'Нэвтрэхэд алдаа гарлаа.',true)}finally{b.disabled=false;b.textContent='Нэвтрэх'}};
$('#logoutButton').onclick=async()=>{if(!novaSupabase)return;const{error}=await novaSupabase.auth.signOut();if(error)authMsg(error.message,true);else{updateAuthUI(null);authMode('register');authMsg('Системээс гарлаа.')}};
$('#resetPassword').onclick=async()=>{if(!novaSupabase)return authMsg('Supabase тохиргоо хийгдээгүй байна.',true);const email=$('#signInForm').elements.email.value.trim();if(!email)return authMsg('Эхлээд имэйл хаягаа оруулна уу.',true);const{error}=await novaSupabase.auth.resetPasswordForEmail(email,{redirectTo:location.origin});authMsg(error?error.message:'Нууц үг сэргээх холбоос имэйлээр илгээгдлээ.',!!error)};
initNovaAuth();


// ===== COURSE PAYMENT REQUESTS (manual review until QPay merchant is available) =====
let selectedPaymentCourse=null;
function paymentNotice(message,isError=false){
 const el=$('#paymentMessage');el.textContent=message||'';el.classList.toggle('error',!!isError);
}
async function openPayment(course){
 selectedPaymentCourse=course;
 $('#paymentCourseInfo').innerHTML=`<h3>${safe(course.title)}</h3><p class="payment-price">${money(course.price)}</p><p>Төлбөр төлөхийн тулд эхлээд бүртгэлээрээ нэвтэрнэ үү.</p>`;
 $('#paymentRequestForm').hidden=true;$('#myPaymentStatus').textContent='';paymentNotice('');
 $('#paymentModal').showModal();
 if(!novaUser){paymentNotice('Төлбөрийн хүсэлт илгээхийн өмнө бүртгүүлж эсвэл нэвтэрнэ үү.',true);return;}
 $('#paymentRequestForm').hidden=false;
 if(!novaSupabase){paymentNotice('Supabase тохиргоо хийгдээгүй тул төлбөрийн хүсэлт хадгалах боломжгүй.',true);return;}
 const {data,error}=await novaSupabase.from('payment_orders').select('id,status,created_at').eq('user_id',novaUser.id).eq('course_id',String(course.id)).order('created_at',{ascending:false}).limit(1);
 if(error){paymentNotice('Төлбөрийн хүсэлтийн хүснэгт үүсгээгүй байна. SQL тохиргоог ажиллуулна уу.',true);return;}
 if(data?.length){const row=data[0];$('#myPaymentStatus').textContent='Таны сүүлийн хүсэлтийн төлөв: '+({pending:'Шалгаж байна',paid:'Төлбөр баталгаажсан',rejected:'Татгалзсан'}[row.status]||row.status);}
}
$('#paymentRequestForm').onsubmit=async e=>{
 e.preventDefault();
 if(!novaUser||!novaSupabase||!selectedPaymentCourse)return paymentNotice('Нэвтрэх шаардлагатай.',true);
 const f=new FormData(e.currentTarget);
 const payload={user_id:novaUser.id,course_id:String(selectedPaymentCourse.id),course_title:selectedPaymentCourse.title,amount:Number(selectedPaymentCourse.price),reference:String(f.get('reference')).trim(),proof_url:String(f.get('proofUrl')||'').trim()||null,status:'pending'};
 const b=e.currentTarget.querySelector('button[type=submit]');b.disabled=true;b.textContent='Илгээж байна…';
 try{const{error}=await novaSupabase.from('payment_orders').insert(payload);if(error)throw error;paymentNotice('Төлбөрийн хүсэлт амжилттай илгээгдлээ. Админ шалгаж баталгаажуулна.');e.currentTarget.reset();$('#myPaymentStatus').textContent='Төлөв: Шалгаж байна';}
 catch(err){paymentNotice(err.message||'Хүсэлт илгээхэд алдаа гарлаа. SQL тохиргоо болон RLS policy-г шалгана уу.',true);}
 finally{b.disabled=false;b.textContent='Төлбөрийн хүсэлт илгээх';}
};

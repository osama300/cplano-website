const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
let english = false, current = 0, phase = 0, material = 0;
const t = pair => pair[Number(english)];
const materials = [
  [['الرخام والبورسلان','Stone & porcelain'],['نطابق عروق الألواح وألوانها مع العينة، ونراجع مقاسات القص وتوزيع الفواصل في مخططك.','We match veining and colour to your sample and check slab cuts and joints against the plan.'],'kitchen',34],
  [['الأثاث والمفروشات','Furniture'],['نراجع أبعاد القطع ومساحات الحركة، ونختار القماش والحشوات معك قبل التصنيع.','We check furniture dimensions and clearances, then agree on upholstery and filling with you.'],'lounge',8],
  [['الإضاءة','Lighting'],['نحدّد طول التعليق ودرجة حرارة اللون ونوع التحكّم حسب ارتفاع السقف واستخدام الغرفة.','We specify the drop, colour temperature and controls to suit the room and ceiling height.'],'lounge',27],
  [['المطابخ والخزائن','Kitchens & cabinetry'],['نراجع مقاسات الأجهزة والتقسيم الداخلي، ونوثّق لون الواجهات ونوع المفصلات وأسطح العمل.','We verify appliance sizes and storage layouts, then document finishes, hinges and worktops.'],'kitchen',59],
  [['تكسية الجدران','Wall finishes'],['ننسّق اتجاه العروق ومواقع الوصلات مع فتحات الكهرباء والإضاءة المخفية.','We coordinate grain and joint placement with sockets and concealed lighting.'],'suite',34],
  [['الأبواب والنوافذ','Doors & windows'],['نراجع جدول الفتحات واتجاه كل ضلفة، ونحدّد مواصفات الإطارات والزجاج والإكسسوارات.','We check each opening and swing direction and agree on frames, glazing and hardware.'],'lounge',0]
];
const scenes = [
  ['lounge',['صالة المعيشة','Living room'],[[28,27,2],[16,70,1],[42,78,0]]],
  ['kitchen',['المطبخ','Kitchen'],[[29,27,2],[42,46,3],[22,68,0]]],
  ['suite',['غرفة النوم','Bedroom'],[[36,30,4],[16,68,1],[49,42,2]]]
];
const stages = [
  [['التخطيط','Plan'],['أرسل نوع العقار ووجهة الشحن ومخططًا أو صورًا مرجعية. نراجع احتياجاتك ونحدّد ما يشمله التوريد والميزانية المتاحة.','Share your property type, destination and plans or references. We agree on priorities, scope and budget.'],['نطاق خدمة متفق عليه','Agreed scope of work']],
  [['الاختيار','Select'],['نقارن عروض المصانع ونرتّب جولات المعارض عند زيارتك. تختار العيّنات ونعتمد معك الألوان والمقاسات.','We compare quotes and can arrange showroom visits. You approve the samples, colours and measurements.'],['عيّنات وجدول مواصفات معتمد','Approved samples and specifications']],
  [['التصنيع','Produce'],['نربط أوامر الشراء بالعينات المعتمدة ونراقب مراحل الإنتاج. نعرض عليك أي تعديل مؤثر قبل تنفيذه.','We link orders to samples, track factory progress and ask you to approve any material changes.'],['أوامر شراء وتحديثات تصنيع','Purchase orders and production updates']],
  [['الفحص','Inspect'],['نفحص التشطيبات ونراجع الكميات والتغليف، ثم نجمع طلبات المصانع المختلفة تمهيدًا للشحن.','We check finishes, quantities and packaging, then consolidate orders from different factories.'],['تقرير فحص وقائمة تعبئة','Inspection report and packing list']],
  [['التسليم','Deliver'],['ننسّق الشحن حسب الوجهة وشروط العقد، ونتابع الاستلام ونوثّق أي ملاحظات تحتاج إلى معالجة بعد التسليم.','We coordinate freight under the agreed terms, follow delivery and document any after-sales issues.'],['مستندات الشحنة وسجل الاستلام','Shipping documents and receipt record']]
];
const questions = [
  [['هل يجب أن أسافر إلى الصين؟','Do I have to visit China?'],['يمكنك بدء الطلب عن بُعد ومراجعة الخيارات مع الفريق. وإذا رغبت بالزيارة نرتّب جولة معارض حسب المواد ووقت رحلتك.','You can start remotely. If you visit, we plan a showroom tour around your requirements and schedule.']],
  [['ما الذي أحتاجه لطلب عرض سعر؟','What should I send for a quote?'],['أرسل المدينة ونوع المشروع والمواد المطلوبة. يساعدنا مخطط أو جدول كميات أو صور مرجعية على تقديم خيارات أقرب لاحتياجك.','Send the city, project type and required items. Floor plans, a bill of quantities or reference photos help us narrow the options.']],
  [['كم تستغرق عملية التوريد؟','How long does sourcing take?'],['تختلف المدة حسب التخصيص والكميات ووجهة الشحن. نراجع جدول الإنتاج مع المصانع ونوضح لك المواعيد المتوقعة قبل التعاقد.','Timing depends on customisation, volume and destination. We check factory schedules and share estimates before you commit.']],
  [['هل تشمل الأسعار تكاليف الشحن؟','Is freight included?'],['يعتمد ذلك على شروط التسليم. نوضّح في العرض ما يشمله السعر وما تتحمّله أنت من شحن وتخليص ورسوم.','This depends on delivery terms. The quote clarifies who covers freight, clearance and duties.']]
];
const number = i => String(i+1).padStart(2,'0');
function showScene(index){
  const direction=Math.sign(index-current);
  current=(index+scenes.length)%scenes.length;
  all('.scene').forEach((el,i)=>{
    el.classList.toggle('active',i===current);
    el.inert=i!==current;
    if(direction && i===current && !matchMedia('(prefers-reduced-motion: reduce)').matches){
      el.animate([{clipPath:direction>0?'inset(0 0 0 95%)':'inset(0 95% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:790,easing:'cubic-bezier(.16,.76,.25,1)'});
    }
  });
  $('#num').textContent=number(current);
  $('.track div').style.transform='translateX('+current*100+'%)';
  $('.sceneName').textContent=t(scenes[current][1]);
}
function brief(id){
  if(Number.isInteger(id)) $('#choice'+id).checked=true;
  $('#brief').showModal();
}
function selectMaterial(i){
  material=i;
  const photo=$('.detail img');
  photo.src='assets/'+materials[i][2]+'.webp';
  photo.style.objectPosition=materials[i][3]+'% center';
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    photo.animate([{opacity:.55,transform:'scale(1.05)'},{opacity:1,transform:'scale(1)'}],{duration:540,easing:'ease-out'});
}
function showPhase(i){
  phase=i;
  $('.route').style.setProperty('--percent',((i+1)*20)+'%');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    $('#step').animate([{opacity:.3,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:360});
  all('#steps button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  $('#step').innerHTML='<p>'+t(stages[i][1])+'</p><strong>'+t(stages[i][2])+'</strong>';
}
function render(){
  const checked=all('#choices input').map(el=>el.checked);
  $('.stage').innerHTML=scenes.map(([src,title,pins])=>
    '<div class="scene"><img src="assets/'+src+'.webp" alt="'+t(['تصور تصميمي','Concept interior'])+' – '+t(title)+'">'+
    pins.map(([x,y,id])=>'<button class="pin" data-id="'+id+'" style="left:'+x+'%;--y:'+y+'%;top:var(--y)" aria-label="'+t(materials[id][0])+'"><i></i><span>'+t(materials[id][0])+'</span></button>').join('')+'</div>').join('');
  showScene(current);
  all('.pin').forEach(pin=>pin.onclick=()=>brief(Number(pin.dataset.id)));
  $('#catalog').innerHTML=materials.map(([title,desc],i)=>
    '<details name="material" '+(i===material?'open':'')+'><summary>'+t(title)+'</summary><p>'+t(desc)+'</p><button class="textLink">'+t(['أضف إلى طلبك','Add to brief'])+'</button></details>').join('');
  all('#catalog details').forEach((item,i)=>{
    item.ontoggle=()=>{if(item.open)selectMaterial(i)};
    item.querySelector('button').onclick=()=>brief(i);
  });
  $('#choices').innerHTML=materials.map(([name],i)=>'<label><input id="choice'+i+'" type="checkbox" '+(checked[i]?'checked':'')+'>'+t(name)+'</label>').join('');
  $('#steps').innerHTML=stages.map(([title],i)=>'<button><b>'+number(i)+'</b>'+t(title)+'</button>').join('');
  all('#steps button').forEach((b,i)=>b.onclick=()=>showPhase(i));
  showPhase(phase);
  $('#questions').innerHTML=questions.map(([q,a])=>'<details><summary>'+t(q)+'</summary><p>'+t(a)+'</p></details>').join('');
}
$('#prev').onclick=()=>showScene(current-1);
$('#next').onclick=()=>showScene(current+1);
all('.start').forEach(b=>b.onclick=()=>brief());
$('.close').onclick=()=>$('#brief').close();
function menu(open){
  $('#links').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',String(open));
}
$('#menu').onclick=()=>menu(!$('#links').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
$('#lang').onclick=()=>{
  english=!english;
  document.documentElement.lang=english?'en':'ar';
  document.documentElement.dir=english?'ltr':'rtl';
  document.title=t(['سي بلانو | توريد التشطيبات والأثاث من الصين','cPlano | Interior sourcing from China']);
  all('[data-en]').forEach(el=>{
    el.dataset.ar??=el.textContent;
    el.textContent=english?el.dataset.en:el.dataset.ar;
  });
  render();
  refreshLook();
  updateStudio();
  deliveryLink();
};
$('form').onsubmit=e=>{
  e.preventDefault();
  const values=new FormData(e.target);
  const items=materials.filter((_,i)=>$('#choice'+i).checked).map(([name])=>t(name));
  const subject=t(['طلب توريد','Sourcing enquiry'])+' – '+values.get('kind');
  const body=[subject,values.get('destination'),items.join(' / '),$('#tour').checked?[t(['زيارة معارض فوشان','Foshan showroom visit']),values.get('dates')].filter(Boolean).join(' – '):'',selectedLook===null?'':t(looks[selectedLook][0])+' — '+t(looks[selectedLook][1]),values.get('notes')].filter(Boolean).join('\r\n');
  location.href='mailto:info@cplano.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
};
render();

const looks=[
  [['نجدي معاصر','Najdi heritage'],['لياسة طينية، خشب داكن ونسيج السدو','Earthen plaster, dark timber and Sadu textiles'],['#ceaa82','#704627','#92302a']],
  [['هدوء طبيعي','Soft minimalism'],['كتان عاجي، بلوط فاتح وحجر ترافرتين','Ivory linen, pale oak and travertine'],['#f5ecda','#d5ae80','#c6b8a3']],
  [['فخامة عصرية','Modern opulence'],['رخام أسود، برونز مصقول وجلد عسلي','Black marble, brushed bronze and cognac leather'],['#433f3a','#c59959','#975832']]
];
let look=1,selectedLook=null;
function refreshLook(){
  all('[data-look]').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===look)));
  $('#recipe').textContent=t(looks[look][1]);
  $('#chips').innerHTML=looks[look][2].map(color=>'<i style="background:'+color+'"></i>').join('');
  $('#chosen').hidden=selectedLook===null;
  $('#chosen span').textContent=selectedLook===null?'':t(looks[selectedLook][0]);
}
all('[data-look]').forEach((el,i)=>el.onclick=()=>{
  look=i;
  refreshLook();
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    $('#chips').animate([{opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:420});
});
$('#saveLook').onclick=()=>{selectedLook=look;refreshLook();brief()};
$('#chosen button').onclick=()=>{selectedLook=null;refreshLook()};
$('#curtain').oninput=e=>$('.reveal').style.setProperty('--cut',e.target.value+'%');
let startPoint=null;
$('.stage').addEventListener('touchstart',e=>{startPoint=e.touches.length===1?e.touches[0]:null},{passive:true});
$('.stage').addEventListener('touchend',e=>{
  if(!startPoint)return;
  const dx=e.changedTouches[0].clientX-startPoint.clientX;
  const dy=e.changedTouches[0].clientY-startPoint.clientY;
  if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.5)showScene(current-Math.sign(dx));
  startPoint=null;
},{passive:true});
refreshLook();

if(typeof IntersectionObserver!=='undefined'){
  const quick=$('#quick');
  const observe=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.target.id==='home')quick.classList.toggle('away',entry.boundingClientRect.bottom<1);
      if(entry.target.id==='contact')quick.classList.toggle('end',entry.isIntersecting);
    }
    quick.inert=!quick.classList.contains('away')||quick.classList.contains('end');
  });
  observe.observe($('#home'));
  observe.observe($('#contact'));
}

// Source coordinates are percentages of each room photograph.
const rooms=[
  [[1,13,80,['قماش الأريكة','Sofa fabric']],[0,38,83,['رخام الطاولة','Table marble']],[4,56,52,['خشب الجدار','Wall panelling']]],
  [[0,39,71,['سطح رخامي','Marble island']],[3,53,14,['خزائن خشبية','Cabinetry']],[1,17,68,['جلد المقاعد','Leather seating']]],
  [[4,38,25,['كسوة حجرية','Stone wall']],[2,60,40,['مصباح معلّق','Pendant lamp']],[1,31,66,['نسيج السرير','Bed fabric']]]
];
let room=0,expanded=false;
const picks=rooms.map(()=>new Set([0,1,2]));
function updateStudio(animate=false){
  const photo=$('#space img');
  const src='assets/'+scenes[room][0]+'.webp';
  if(photo.getAttribute('src')!==src)photo.src=src;
  all('.roomTypes button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===room)));
  $('#unpack').textContent=expanded?t(['عرض الغرفة كاملة','Full room']):t(['استخرج الخامات','Reveal finishes']);
  $('#unpack').setAttribute('aria-expanded',String(expanded));
  $('#board').hidden=!expanded;
  $('#addParts').disabled=!picks[room].size;
  if(!expanded)return;
  $('#parts').innerHTML=rooms[room].map((part,i)=>'<button aria-pressed="'+picks[room].has(i)+'"><i></i>'+t(part[3])+'</button>').join('');
  const motion=animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const frame=motion?photo.getBoundingClientRect():null;
  all('#parts button').forEach((btn,i)=>{
    const [,x,y]=rooms[room][i],sample=btn.querySelector('i');
    sample.style.backgroundImage='url("'+src+'")';
    sample.style.backgroundPosition=((9*x-50)/8)+'% '+((5.0625*y-50)/4.0625)+'%';
    btn.onclick=()=>{
      const active=picks[room];
      if(active.has(i))active.delete(i);else active.add(i);
      btn.setAttribute('aria-pressed',String(active.has(i)));
      $('#addParts').disabled=!active.size;
    };
    if(motion){
      const dest=sample.getBoundingClientRect();
      const dx=frame.left+frame.width*x/100-dest.left-dest.width/2;
      const dy=frame.top+frame.height*y/100-dest.top-dest.height/2;
      sample.animate([{transform:'translate('+dx+'px,'+dy+'px) scale(.5)',opacity:0},{opacity:1,offset:.18},{transform:'none'}],{duration:850,delay:i*120,fill:'backwards',easing:'cubic-bezier(.16,.76,.25,1)'});
    }
  });
}
all('.roomTypes button').forEach((btn,i)=>btn.onclick=()=>{room=i;updateStudio(true)});
$('#unpack').onclick=()=>{expanded=!expanded;updateStudio(true)};
$('#addParts').onclick=()=>{
  $('select[name=kind]').selectedIndex=room;
  for(const i of picks[room])$('#choice'+rooms[room][i][0]).checked=true;
  const notes=$('textarea[name=notes]');
  const line=all('.roomTypes button')[room].textContent+' – '+[...picks[room]].map(i=>t(rooms[room][i][3])).join(' / ');
  if(!notes.value.includes(line)&&notes.value.length+line.length<500)notes.value=[notes.value,line].filter(Boolean).join('\n');
  brief();
};
$('#tour').onchange=()=>{$('#visitTime').hidden=!$('#tour').checked};
$('#plan').onclick=()=>{$('#tour').checked=true;$('#tour').onchange();brief()};
function deliveryLink(){
  const title=t(['ملاحظة على شحنة','Delivery issue']);
  const message=t(['رقم الطلب: \nرقم الطرد: \nتاريخ الاستلام: \nالملاحظة: ','Order reference: \nPackage number: \nReceived on: \nIssue: ']);
  $('#report').href='mailto:info@cplano.com?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(message);
}
const lensInput=$('.lensBox input');
function magnify(x,y){
  const box=$('.lensBox');
  box.style.setProperty('--lx',x+'%');
  box.style.setProperty('--ly',y+'%');
  $('.lens').style.backgroundPosition=((10*x-50)/9)+'% '+((5*y-50)/4)+'%';
}
function moveLens(e){
  const rect=lensInput.getBoundingClientRect();
  const x=Math.min(100,Math.max(0,100*(e.clientX-rect.left)/rect.width));
  const y=Math.min(100,Math.max(0,100*(e.clientY-rect.top)/rect.height));
  lensInput.value=Math.round(x);
  magnify(x,y);
}
lensInput.onpointermove=moveLens;
lensInput.onpointerdown=e=>{e.preventDefault();lensInput.focus({preventScroll:true});moveLens(e)};
lensInput.oninput=()=>magnify(Number(lensInput.value),50);
deliveryLink();
updateStudio();

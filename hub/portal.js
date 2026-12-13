(async () => {
  const {id,node,t,day,dateText}=hub;
  const portal=id('portal'), accounts=id('accounts');
  let config, token='', email='', staff=false, pending=null, posts=[],session=0;
  try {
    config=await (await fetch('./hub/config.json',{cache:'no-store'})).json();
  } catch { return; }
  if (!config.url || !config.key) return;
  const status = message=>{id('portal-status').textContent=message;};
  async function api(path,method='GET',data,anonymous=false){
    const headers={apikey:config.key,'Content-Type':'application/json'};
    if(token && !anonymous)headers.Authorization='Bearer '+token;
    const res=await fetch(config.url+path,{method,headers,body:JSON.stringify(data),cache:'no-store'});
    if(!res.ok){
      if(res.status===401 && token && !anonymous) logout();
      throw new Error('Request failed');
    }
    const text=await res.text();
    return text?JSON.parse(text):null;
  }
  const db=(path,...args)=>api('/rest/v1/icl_'+path,...args);
  const error=()=>t('Could not confirm the change. Check your connection or sign in again.','تعذر تأكيد التغيير. تحقق من الاتصال أو سجل الدخول مجددًا.');
  function action(label,fn){
    const button=node('button',label);
    button.type='button';
    button.onclick=async()=>{
      button.disabled=true;
      try {await fn();} catch {status(error());}
      finally {button.disabled=false;}
    };
    return button;
  }
  function makeForm(title,inputs,submit,fn){
    const form=node('form');
    form.append(node('h3',title));
    for(const [key,caption,type='text',required=true] of inputs){
      const label=node('label',caption);
      const field=node(Array.isArray(type)?'select':type==='textarea'?'textarea':'input');
      field.name=key;field.required=required;
      if(Array.isArray(type))for(const option of type)field.add(new Option(option,option));
      else if(type!=='textarea')field.type=type;
      if(type==='number'){field.min='0';field.step='0.01';}
      if(type==='text'||type==='textarea')field.maxLength=type==='text'?160:2000;
      label.append(field);form.append(label);
    }
    const send=node('button',submit),feedback=node('p');
    feedback.setAttribute('role','status');send.className='cta';
    form.append(send,feedback);
    form.onsubmit=async e=>{
      e.preventDefault();
      if(send.disabled)return;
      send.disabled=true;
      feedback.textContent=t('Working…','جارٍ التنفيذ…');
      try{
        const result=await fn(Object.fromEntries(new FormData(form)));
        feedback.textContent=result||'';
        if(result)form.reset();
      }catch{feedback.textContent=error();}
      finally{send.disabled=false;}
    };
    return form;
  }
  function questions(){
    const form=makeForm(t('Private message to center staff','رسالة خاصة لإدارة المركز'),[
      ['kind',t('Request','الطلب'),[t('Question','سؤال'),t('Meeting','لقاء')]],
      ['body',t('Message','الرسالة'),'textarea'],
      ['contact',t('Email or phone for a reply · optional for questions','وسيلة التواصل · اختيارية للأسئلة'),'text',false]
    ],t('Send privately','إرسال خاص'),async data=>{
      const kind=form.elements.kind.selectedIndex?'meeting':'question';
      await db('inbox','POST',{...data,kind},true);
      return t('Received by the center.','استلم المركز الرسالة.');
    });
    form.elements.kind.onchange=()=>{form.elements.contact.required=!!form.elements.kind.selectedIndex;};
    form.prepend(node('p',t('Leave contact blank to ask without giving your name. Only center staff can read this message.','يمكن إرسال سؤال دون ذكر الاسم أو بيانات الاتصال. يقرأ الرسالة موظفو المركز فقط.')));
    id('questions').replaceChildren(form);
  }
  async function loadPosts(){
    posts=await db('posts?select=*&order=created.desc','GET',undefined,true);
    hub.setPosts(posts);
    id('answers').replaceChildren();id('funding').replaceChildren();
    document.querySelectorAll('[data-center-post]').forEach(el=>el.remove());
    const images=[];
    for(const post of posts){
      const box=node('article');box.dataset.centerPost=post.kind;
      box.append(node('h3',post.title),node('p',post.body));
      if(post.kind==='answer')id('answers').append(box);
      if(post.kind==='prayer')id('dates').after(box);
      if(post.kind==='material' && /^https:\/\//.test(post.body)){
        const link=node('a',post.title+' ↗');
        link.href=post.body;link.target='_blank';link.rel='noopener noreferrer';
        box.replaceChildren(link);id('school').querySelector('h2').after(box);
      }
      if(post.kind==='school')id('school').querySelector('h2').after(box);
      if(post.kind==='fund'){
        const meter=node('progress');meter.max=post.goal;meter.value=post.raised;
        box.append(meter,node('p','$'+post.raised+' / $'+post.goal));
        id('funding').append(box);
      }
      if(post.kind==='photo' && /^https:\/\//.test(post.body))images.push({url:post.body,alt:post.title});
    }
    window.dispatchEvent(new CustomEvent('icl-gallery',{detail:images}));
  }
  function logout(){
    if(token)api('/auth/v1/logout?scope=local','POST',{}).catch(()=>{});
    session++;token='';email='';staff=false;pending=null;
    login();
  }
  function login(){
    status('');
    portal.replaceChildren(node('p',t('Use your email to receive a one-time sign-in code. Closing this page ends your session.','أدخل بريدك لتلقي رمز الدخول. تنتهي الجلسة بإغلاق الصفحة.')));
    if(pending)portal.append(node('p','RSVP · '+pending.title));
    const request=makeForm(t('Email sign-in','تسجيل الدخول'),[['email',t('Email address','البريد الإلكتروني'),'email']],t('Send code','إرسال الرمز'),async data=>{
      await api('/auth/v1/otp','POST',{email:data.email,create_user:true});
      email=data.email;
      const verify=makeForm(t('Check your inbox','تحقق من بريدك'),[['code',t('One-time code','رمز الدخول')]],t('Sign in','دخول'),async values=>{
        const auth=await api('/auth/v1/verify','POST',{email,token:values.code.trim(),type:'email'});
        token=auth.access_token;email=auth.user?.email||email;
        const version=++session;
        setTimeout(()=>{if(version===session)logout();},Math.min(auth.expires_in||3600,3600)*1000);
        await dashboard();
      });
      portal.replaceChildren(verify,action(t('Start over','البدء من جديد'),login));
    });
    portal.append(request);
  }
  function adminPanel(inbox,records){
    const editor=node('details');
    editor.append(node('summary','Publish to the website'));
    let editing=null;
    const publish=makeForm('Public content',[
      ['kind','Section',['notice','event','prayer','school','material','answer','fund','photo']],
      ['title','Title, approved question or image description'],
      ['body','Public text, approved answer or HTTPS photo or material URL','textarea'],
      ['starts','Event date and time on this device','datetime-local'],
      ['goal','Goal in USD','number'],['raised','Raised in USD','number']
    ],'Publish',async data=>{
      if(['material','photo'].includes(data.kind) && !/^https:\/\//.test(data.body))throw Error();
      if(!confirm('Publish this content publicly?'))return;
      await db(editing?'posts?id=eq.'+editing.id:'posts',editing?'PATCH':'POST',{...data,kind:editing?.kind||data.kind,starts:data.starts?new Date(data.starts).toISOString():null});
      await loadPosts(); await dashboard();
    });
    function fields(){
      const kind=publish.elements.kind.value;
      for(const key of ['starts','goal','raised']){
        const field=publish.elements[key];
        field.disabled=field.parentElement.hidden=kind!==(key==='starts'?'event':'fund');
      }
    }
    publish.elements.kind.onchange=fields;fields();publish.elements.goal.min='0.01';
    editor.append(publish,action('Clear editor',()=>dashboard()));
    for(const item of posts){
      const row=node('p',item.kind+' · '+item.title+' ');
      row.append(action('Edit',()=>{
        editing=item;
        for(const name of ['kind','body','title','goal','raised'])publish.elements[name].value=item[name]??'';
        publish.elements.kind.disabled=true;
        if(item.starts){
          const d=new Date(item.starts);
          publish.elements.starts.value=new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16);
        }
        fields();publish.querySelector('button').textContent='Save changes';
        publish.elements.title.focus();
      }),action('Remove',async()=>{
        if(!confirm('Remove this public item and any linked RSVPs?'))return;
        await db('posts?id=eq.'+item.id,'DELETE');
        await loadPosts();await dashboard();
      }));
      editor.append(row);
    }
    portal.append(editor);
    for(const item of inbox){
      const box=node('details');
      box.append(node('summary',item.kind+' · '+(item.contact||'No contact supplied')),node('p',item.body));
      if(item.kind==='enrollment'){
        for(const entry of records.filter(r=>r.enrollment===item.id)){
          const row=node('p',entry.recorded+' · '+entry.category+' · '+entry.note+' ');
          row.append(action('Remove entry',async()=>{
            if(!confirm('Remove this entry?'))return;
            await db('records?id=eq.'+entry.id,'DELETE');await dashboard();
          }));box.append(row);
        }
        const entry=makeForm('Add an entry visible to this parent',[
          ['category','Category',['Attendance','Payment','Enrollment']],['recorded','Date','date'],['note','Details']
        ],'Save entry',async data=>{await db('records','POST',{...data,enrollment:item.id});await dashboard();});
        entry.elements.recorded.value=day(new Date());box.append(entry);
      }else{
        box.append(action('Delete message',async()=>{
          if(!confirm('Delete this message?'))return;
          await db('inbox?id=eq.'+item.id,'DELETE');await dashboard();
        }));
      }
      portal.append(box);
    }
  }
  async function dashboard(){
    const version=session;
    portal.replaceChildren(action(t('Sign out','خروج'),logout));
    status('');
    try{
      const [role,inbox,records]=await Promise.all([
        db('staff?select=user_id'),db('inbox?select=*&order=created.desc'),db('records?select=*&order=recorded.desc')
      ]);
      if(version!==session)return;
      staff=role.length>0;
      portal.append(node('p',email));
      if(pending){
        const event=pending;
        const joined=inbox.find(item=>item.event_id===event.id);
        portal.append(node('h3',event.title),action(joined?t('Cancel my RSVP','إلغاء الحضور'):t('Confirm RSVP','تأكيد الحضور'),async()=>{
          if(joined)await db('inbox?id=eq.'+joined.id,'DELETE');
          else await db('inbox','POST',{kind:'rsvp',body:event.title,event_id:event.id,contact:email});
          pending=null;await dashboard();status(t('RSVP updated.','تم التحديث.'));
        }));
      }
      if(staff){adminPanel(inbox,records);return;}
      for(const item of inbox){
        if(item.kind==='rsvp')portal.append(node('p','RSVP · '+item.body));
        if(item.kind!=='enrollment')continue;
        portal.append(node('h3',item.body));
        for(const record of records.filter(r=>r.enrollment===item.id))portal.append(node('p',record.recorded+' · '+record.category+' · '+record.note));
      }
      portal.append(makeForm(t('Link a student to this account','طلب ربط طالب بالحساب'),[
        ['body',t('Student and guardian names for staff verification','اسما الطالب وولي الأمر للتحقق')]
      ],t('Request staff verification','طلب التحقق'),async data=>{
        await db('inbox','POST',{...data,kind:'enrollment',contact:email});await dashboard();status(t('Request received. Staff will verify your registration.','تم استلام الطلب لمراجعة التسجيل.'));
      }));
    }catch{if(version===session){status(error());portal.append(action('Retry',dashboard));}}
  }
  window.addEventListener('join-event',e=>{
    pending=e.detail;accounts.showModal();if(token)dashboard();else login();
  });
  accounts.addEventListener('close',()=>{pending=null;});
  accounts.addEventListener('beforetoggle',e=>{if(e.newState==='open' && token && !pending)dashboard();});
  questions();login();
  await loadPosts().catch(()=>status(error()));
})();

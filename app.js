const menuBtn=document.getElementById('menuBtn'),nav=document.getElementById('nav');
menuBtn.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const modal=document.getElementById('modal');
document.getElementById('loginBtn').addEventListener('click',()=>modal.classList.add('show'));
document.getElementById('closeModal').addEventListener('click',()=>modal.classList.remove('show'));
modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('show')});
document.querySelectorAll('.enroll').forEach(b=>b.addEventListener('click',()=>{document.getElementById('modalTitle').textContent='كورس '+b.dataset.course;modal.classList.add('show')}));
document.getElementById('demoLogin').addEventListener('click',()=>{document.getElementById('loginNote').textContent='تم فتح المعاينة التجريبية. الحسابات الفعلية غير مفعلة بعد.'});
const questions=[
 {q:'ما الهدف الأساسي من تنظيم البيانات قبل تحليلها؟',a:['زيادة حجم البيانات','تسهيل فهم البيانات واكتشاف الأنماط','حذف كل القيم الرقمية'],c:1},
 {q:'أي مقياس يُستخدم غالبًا لوصف مركز البيانات؟',a:['المتوسط الحسابي','المدى فقط','حجم العينة'],c:0},
 {q:'ما المقصود بالسجل الطبي؟',a:['ملف منظم لمعلومات المريض ورعايته','جدول حضور الموظفين','فاتورة مشتريات'],c:0}
];let qi=0,chosen=null,score=0;
const qEl=document.getElementById('question'),aEl=document.getElementById('answers'),countEl=document.getElementById('qCount'),feedback=document.getElementById('feedback'),next=document.getElementById('nextBtn');
function render(){chosen=null;next.disabled=true;feedback.textContent='اختر إجابة للمتابعة';countEl.textContent=`${qi+1} / ${questions.length}`;qEl.textContent=questions[qi].q;aEl.innerHTML='';questions[qi].a.forEach((answer,i)=>{const b=document.createElement('button');b.className='answer';b.textContent=answer;b.onclick=()=>select(i,b);aEl.appendChild(b)});next.textContent=qi===questions.length-1?'عرض النتيجة':'السؤال التالي'}
function select(i,btn){if(chosen!==null)return;chosen=i;const correct=questions[qi].c;[...aEl.children].forEach((el,j)=>{if(j===correct)el.classList.add('correct');else if(j===i)el.classList.add('wrong');el.disabled=true});if(i===correct){score++;feedback.textContent='إجابة صحيحة! أحسنت.'}else feedback.textContent='ليست الإجابة الصحيحة. راجع الشرح.';next.disabled=false}
next.onclick=()=>{if(chosen===null)return;if(qi<questions.length-1){qi++;render()}else{qEl.textContent=`انتهى الاختبار! نتيجتك ${score} من ${questions.length}`;aEl.innerHTML='<p class="muted">هذا اختبار تجريبي قصير، وسيتم ربط النتائج بحساب الطالب في مرحلة الخادم.</p>';feedback.textContent='يمكنك إعادة المحاولة';next.textContent='إعادة الاختبار';next.disabled=false;next.onclick=()=>{qi=0;score=0;next.onclick=advance;render()}}};
function advance(){if(chosen===null)return;if(qi<questions.length-1){qi++;render()}else{qEl.textContent=`انتهى الاختبار! نتيجتك ${score} من ${questions.length}`;aEl.innerHTML='<p class="muted">هذا اختبار تجريبي قصير، وسيتم ربط النتائج بحساب الطالب في مرحلة الخادم.</p>';feedback.textContent='يمكنك إعادة المحاولة';next.textContent='إعادة الاختبار';next.onclick=()=>{qi=0;score=0;next.onclick=advance;render()}}}
next.onclick=advance;render();

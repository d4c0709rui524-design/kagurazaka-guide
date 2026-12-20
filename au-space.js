/* ACTION U 仕事スペースとの接続（閲覧数・お問い合わせの送信）。
   消さないでください。各ページの </body> の直前に <script src="au-space.js" defer></script> の1行が必要です。 */
(()=>{if(window.auInquiry)return;
const U='https://script.google.com/macros/s/AKfycbzUsyL8uuY3N9mdf8Lu1Lci7eH_6qMKy-xjRzuB12aiiugXFnrdE97I8VHAxF4-_3eh/exec';
const go=(o,x)=>fetch(U,{method:'POST',body:JSON.stringify({s:'kagura',...o}),...x});
let n=1;try{n=sessionStorage.auvKagura?0:1;sessionStorage.auvKagura=1}catch(e){}
if(location.protocol==='https:'&&!navigator.webdriver&&!/bot|crawl|spider|headless/i.test(navigator.userAgent))go({t:'v',n},{mode:'no-cors',keepalive:true}).catch(()=>{});
window.auInquiry=d=>Promise.race([go({t:'q',...d}).then(r=>r.text()).then(t=>{if(t.trim()!=='ok')throw Error('ng')}),new Promise((_,f)=>setTimeout(()=>f(Error('timeout')),20000))]);
const form=document.getElementById('cform'),done=document.getElementById('cdone');if(!form||!done)return;
const T={en:['Send inquiry','Sending…','Your inquiry has been sent','Could not send','Thank you. The reply will come to the email address you entered.','Please try again, or send the text below another way.'],
ja:['送信する','送信中…','送信しました','送信できませんでした','お問い合わせありがとうございます。ご入力のメールアドレスにお返事します。','もう一度お試しいただくか、下の文章を別の方法で送ってください。'],
ko:['보내기','보내는 중…','문의가 전송되었습니다','전송하지 못했습니다','감사합니다. 입력하신 이메일 주소로 답변드립니다.','다시 시도하시거나 아래 내용을 다른 방법으로 보내 주세요.'],
zh:['发送咨询','正在发送…','咨询已发送','发送失败','感谢您的咨询。我们会回复到您填写的邮箱。','请重试，或用其他方式发送以下内容。'],
zht:['送出諮詢','正在送出…','諮詢已送出','無法送出','感謝您的諮詢。我們會回覆到您填寫的電子郵件。','請再試一次，或用其他方式傳送以下內容。'],
fr:['Envoyer la demande','Envoi…','Votre demande a été envoyée','Échec de l’envoi','Merci. La réponse arrivera à l’adresse e-mail indiquée.','Réessayez, ou envoyez le texte ci-dessous par un autre moyen.'],
es:['Enviar consulta','Enviando…','Tu consulta se ha enviado','No se pudo enviar','Gracias. La respuesta llegará al correo que indicaste.','Inténtalo de nuevo o envía el texto de abajo por otro medio.']};
const tx=i=>(T[document.documentElement.dataset.l]||T.en)[i],btn=form.querySelector('.send');
const label=()=>{if(btn&&btn.textContent!==tx(0))btn.textContent=tx(0)};label();
new MutationObserver(()=>setTimeout(label,0)).observe(document.documentElement,{attributes:true,attributeFilter:['data-l']});
const v=id=>(document.getElementById(id)?.value||'').trim();
/* 元の処理が入力を確かめて文章を作ったあとに、その文章を送る */
form.addEventListener('submit',()=>setTimeout(async()=>{
 const pre=done.querySelector('pre');if(done.hidden||!pre)return;
 const h=done.querySelector('h3'),p=done.querySelector('p'),rest=[...done.querySelectorAll('.acts,.addr')],show=(a,b)=>{h.textContent=a;p.textContent=b};
 rest.forEach(x=>x.hidden=true);rest.forEach(x=>x.style.display='none');show(tx(1),'');
 const text=pre.textContent,to=/Inquiry to ACTION U/.test(text)?'ACTION U':'神楽広研',kind=(text.match(/Type: (.*?) \/ /)||[])[1]||'';
 try{await auInquiry({kind:to+(kind?'：'+kind:''),name:v('c-name'),org:v('c-org'),mail:v('c-mail'),text});show(tx(2),tx(4));const m=document.getElementById('c-msg');if(m)m.value=''}
 catch(e){show(tx(3),tx(5));rest.forEach(x=>{x.hidden=false;x.style.display=''})}
},0))})();

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const liga=(a,t)=>{a.href=`https://wa.me/5535992270099?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"},OLA="Olá! Vi o site da BOXGYM e quero treinar aí. Como funciona?";
$$("[data-wa]").forEach(a=>liga(a,OLA));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.7);const c=$("#caixa").getBoundingClientRect();$(".wa").classList.toggle("off",scrollY<t*.8||c.top<innerHeight*.6&&c.bottom>innerHeight*.75)};addEventListener("scroll",rola,{passive:true});rola();
// entradas
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.2,rootMargin:"0px 0px -6% 0px"});$$("[data-v],[data-p]").forEach(e=>io.observe(e));
// hora de Itajubá
const H={bps:{0:[8,12],1:[5,24],2:[5,24],3:[5,24],4:[5,24],5:[5,24],6:[8,16]},pq:{1:[6,22],2:[6,22],3:[6,22],4:[6,22],5:[6,22],6:[8,12]}},NM=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const agora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));return[["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),+p.hour+p.minute/60]};
const est=u=>{const[d,t]=agora(),h=H[u][d];if(h&&t>=h[0]&&t<h[1])return[true,`até as ${h[1]==24?"23h59":h[1]+"h"} de hoje`];if(h&&t<h[0])return[false,`abre hoje às ${h[0]}h`];let k=1;while(!H[u][(d+k)%7])k++;const n=(d+k)%7;return[false,`abre ${k==1?"amanhã":NM[n]} às ${H[u][n][0]}h`]};
const hora=()=>{const[d]=agora(),[on,s]=est("bps");$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent="BPS "+s;$(".fatos .luz").classList.toggle("sim",on);
$$("[data-u]").forEach(a=>{const[o,x]=est(a.dataset.u);$(".luz",a).classList.toggle("sim",o);$("[data-st]",a).textContent=(o?"Aberta agora, ":"Fechada agora, ")+x;$$("[data-d]",a).forEach(g=>g.classList.toggle("hoje",g.dataset.d.split(",").includes(""+d)))})};hora();setInterval(hora,20000);
// a caixa das desculpas
const R={tarde:()=>"Na BPS, de segunda a sexta, dá para treinar até as 23h59.",cedo:()=>"A BPS abre às 5h, de segunda a sexta.",domingo:()=>"A BPS abre no domingo, das 8h às 12h.",direto:()=>"As duas unidades têm vestiário, chuveiro e armários.",aparelho:()=>"As duas unidades têm personal trainer.",segunda:()=>{const[d]=agora();return d==1?"Hoje já é segunda. Pode começar.":`Hoje é ${NM[d]}, e a BPS abre todos os dias.`}};
const cubo=$(".cubo"),pp=$("[data-papeis]"),bt=$("[data-fecha]"),resp=$("[data-resp]"),bs=$$("[data-ds]");let q=[],fechada=false;
const desenha=()=>{bs.forEach(b=>{b.setAttribute("aria-pressed",q.includes(b.dataset.ds));b.disabled=fechada});cubo.classList.toggle("fechada",fechada);bt.disabled=!q.length;bt.textContent=fechada?"Abrir de novo":"Fechar a caixa";
$$("i",pp).forEach(p=>{const n=q.indexOf(p.dataset.k);n<0?p.remove():p.style.setProperty("--n",q.length-1-n)});
const t=q.map(k=>`"${$(`[data-ds="${k}"]`).textContent}"`),l=t.length>1?t.slice(0,-1).join(", ")+" e "+t.at(-1):t[0];liga($("[data-envia]"),q.length?`Olá! No site da BOXGYM eu encaixotei ${q.length>1?"estas desculpas":"esta desculpa"}: ${l}. Quero começar a treinar. Como funciona?`:OLA)};
bs.forEach(b=>b.onclick=()=>{const k=b.dataset.ds;if(q.includes(k)){q=q.filter(x=>x!=k);resp.textContent=q.length?"Essa saiu da caixa.":"A caixa está vazia. Por enquanto."}else{q.push(k);const p=document.createElement("i");p.dataset.k=k;p.textContent=b.textContent;p.style.setProperty("--g",[-2.5,1.8,-1.2,2.6,-1.8,1.2][bs.indexOf(b)]+"deg");pp.append(p);resp.textContent=R[k]()}desenha()});
bt.onclick=()=>{fechada=!fechada;resp.textContent=fechada?(q.length>1?`${q.length} desculpas encaixotadas. Agora é só treinar.`:"Desculpa encaixotada. Agora é só treinar."):"Caixa aberta. Cuidado com o que sai dela.";desenha();const c=$(".cena");if(fechada&&c.getBoundingClientRect().top<60)c.scrollIntoView({block:"start"})};desenha();
// mapa
const rt=$("[data-rota]"),MP=[["Av.%20BPS%2C%20974%2C%20Itajub%C3%A1%20MG",rt.href],["HHR7%2BFJJ%20Itajub%C3%A1%20MG","https://www.google.com/maps/search/?api=1&query=HHR7%2BFJJ%20Itajub%C3%A1%20MG"]];
$$("[data-m]").forEach((b,i)=>b.onclick=()=>{$$("[data-m]").forEach(x=>x.setAttribute("aria-pressed",x==b));rt.href=MP[i][1];$(".mapa iframe").src=`https://maps.google.com/maps?q=${MP[i][0]}&z=16&hl=pt-BR&output=embed`});

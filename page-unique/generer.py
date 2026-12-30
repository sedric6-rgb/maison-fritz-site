HEAD='<title>Maisons Fritz | Construction et rénovation au Congo</title><meta name="description" content="Construction de maisons, rénovation, travaux du bâtiment, VEFA et gestion immobilière à Pointe-Noire et Brazzaville."><meta property="og:title" content="Maisons Fritz | Construction et rénovation au Congo"><meta property="og:description" content="Construction, rénovation et tous travaux du bâtiment à Pointe-Noire et Brazzaville. Demandez votre devis sur WhatsApp."><meta property="og:url" content="https://sedric6-rgb.github.io/maison-fritz-site/"><meta property="og:site_name" content="Maisons Fritz"><meta property="og:image" content="https://sedric6-rgb.github.io/maison-fritz-site/partage-2.jpg"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Maisons Fritz, votre maison clés en main au Congo"><meta name="twitter:card" content="summary_large_image"><meta property="og:type" content="website"><meta name="theme-color" content="#17426f">'
import base64,re,glob,json
from playwright.sync_api import sync_playwright
R="/home/claude/maison-fritz-site/"
b64=lambda f:base64.b64encode(open(f,"rb").read()).decode()
P=["index","construction","renovation","metiers","vefa","agence-immobiliere","realisations","galerie","equipe","conseils","devis"]
pages={}
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={"width":390,"height":844})
    for u in P:
        g.goto(f"http://localhost:3113/{u}.html");g.wait_for_timeout(400);pages[u]=g.inner_html("main")
        if u=="index":
            header=g.evaluate("document.querySelector('header').outerHTML");bar=g.evaluate("document.querySelector('.mobile-bar').outerHTML");foot=g.evaluate("document.querySelector('footer').outerHTML")
            g.click(".burger");menu=g.evaluate("document.querySelector('.menu').outerHTML")
    g.goto("http://localhost:3113/devis.html?type=rdv");g.wait_for_selector("[name=date]");rdv=g.inner_html("main");b.close()
form=lambda h:re.search(r'<form.*?</form>',h,re.S)[0]
extra=lambda h:h.split("</select></label>",1)[1]
css=open(R+"src/app/globals.css").read().replace('url("/fonts/VraimentRichesDisplay.woff2") format("woff2")',f'url(data:font/woff2;base64,{b64(R+"public/fonts/VraimentRichesDisplay.woff2")})')
arch=[f for f in glob.glob(R+"node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2")][0]
css=f'@font-face{{font-family:"Archivo Variable";font-weight:100 900;src:url(data:font/woff2;base64,{b64(arch)})}}'+css+"[data-p][hidden]{display:none}"
main="".join(f'<div data-p="{"" if u=="index" else u}" {"" if u=="index" else "hidden"}>{h}</div>' for u,h in pages.items())
body=header+menu.replace('class="menu"','class="menu" hidden',1)+f'<main id="contenu">{main}</main>'+foot+bar+f'<template id="rdv">{form(rdv)}</template>'
body=re.sub(r' (srcset|sizes)="[^"]*"',"",body)
body=re.sub(r'<canvas[^>]*>','<canvas aria-hidden="true">',body);body=re.sub(r'(class="cl-(?:defile|visite))[^"]*"',r'\1"',body)
for n in("noir","blanc"): body=body.replace(f'/logo/logo-{n}.png',f'data:image/png;base64,{b64(R+f"public/logo/logo-{n}.png")}')
body=body.replace('"/photos/','"photos/')
body=re.sub(r'href="/([^"/]*)"',r'href="#/\1"',body)
st=re.findall(r'\{ label: "([^"]+)", text: "([^"]+)"',open(R+"src/components/House.tsx").read())
js="const ST="+json.dumps(st,ensure_ascii=False)+r"""
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const menu=$('.menu'),burger=$('.burger');menu.style.display='none';menu.hidden=false;
const setMenu=o=>{menu.style.display=o?'flex':'none';burger.textContent=o?'Fermer':'Menu';burger.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''};
burger.onclick=()=>setMenu(menu.style.display==='none');
const devis=$('[data-p=devis]'),forms={devis:$('form',devis),rdv:$('#rdv').content.firstElementChild};
function useForm(k,projet){const cur=$('form',devis)||$('.sent',devis);if(!cur)return;if(cur!==forms[k])cur.replaceWith(forms[k]);const f=forms[k];const r=$$('[name=kind]',f);r[0].checked=k==='devis';r[1].checked=k==='rdv';if(projet)f.projet.value=projet}
Object.entries(forms).forEach(([k,f])=>{const r=$$('[name=kind]',f);r[0].onchange=()=>useForm('devis',f.projet.value);r[1].onchange=()=>useForm('rdv',f.projet.value);
f.onsubmit=e=>{e.preventDefault();const L={projet:'Projet',ville:'Ville et quartier',surface:'Surface',budget:'Budget',delai:'Délai',date:'Date souhaitée',moment:'Moment',lieu:'Rendez-vous',nom:'Nom',tel:'Téléphone',details:'Détails'};const d=new FormData(f);
const t=['Bonjour Maisons Fritz, je souhaite '+(k==='rdv'?'un rendez-vous':'un devis')+'.',''].concat(Object.keys(L).filter(x=>(d.get(x)||'').trim()).map(x=>L[x]+' : '+(x==='date'?new Date(d.get(x)+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}):d.get(x)))).join('\n');
const s=document.createElement('div');s.className='sent';s.innerHTML='<h2>Il reste une étape : envoyer le message</h2><p>Votre demande est prête. Appuyez sur le bouton, puis sur Envoyer dans WhatsApp.</p><pre></pre><div class="actions"><a class="btn btn-yellow" target="_blank" rel="noopener">Ouvrir WhatsApp</a></div>';$('pre',s).textContent=t;$('a',s).href='https://wa.me/242065934379?text='+encodeURIComponent(t);f.replaceWith(s);s.scrollIntoView({block:'center'})}});
function go(path){let [p,q]=path.replace(/^\//,'').split('?');if(p==='gestion-immobiliere')p='agence-immobiliere';const t=$$('[data-p]').find(x=>x.dataset.p===p)||$('[data-p=""]');$$('[data-p]').forEach(x=>x.hidden=x!==t);const s=new URLSearchParams(q||'');if(p==='devis')useForm(s.get('type')==='rdv'?'rdv':'devis',s.get('projet'));$$('.nav-desk a,.menu nav a').forEach(a=>a.getAttribute('href')==='#/'+p?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));setMenu(false);window.scrollTo({top:0,behavior:'instant'})}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const h=a.getAttribute('href')||'';if(h.startsWith('#/')){e.preventDefault();go(h.slice(1))}else if(h.startsWith('#')){e.preventDefault();const t=document.getElementById(h.slice(1));t&&t.scrollIntoView()}});
$$('form[data-intro]').forEach(f=>f.onsubmit=e=>{e.preventDefault();const t=[f.dataset.intro,''].concat([...new FormData(f)].filter(x=>x[1].trim()).map(x=>x[0]+' : '+x[1])).join('\n');window.open('https://wa.me/242065934379?text='+encodeURIComponent(t),'_blank','noopener')});
const house=$('.house'),map=[5,0,1,2,3,4],layers=$$('.layer',house),btns=$$('.stages button',house),play=$('.textlink',house);let timer;
function stage(n){layers.forEach((l,i)=>{l.classList.toggle('is-built',n>=map[i]);l.classList.toggle('is-now',n===map[i])});btns.forEach((b,i)=>b.setAttribute('aria-pressed',i===n));$('.house-text',house).textContent=ST[n][1];const b=btns[n];b.parentNode.scrollTo({left:b.offsetLeft-60})}
const stop=()=>{clearInterval(timer);timer=0;play.textContent='Voir la maison se construire'};
btns.forEach((b,i)=>b.onclick=()=>{stop();stage(i)});
play.onclick=()=>{if(timer)return stop();let n=0;stage(0);play.textContent='Mettre en pause';timer=setInterval(()=>{n++;stage(n);if(n>=5)stop()},1300)};
$$('.ba').forEach(b=>{$('input',b).oninput=e=>b.style.setProperty('--p',e.target.value+'%')});
"""+open(R+"src/lib/couloir3d.js").read().replace("export function","function")+r"""
$$('[data-couloir]').forEach(couloir);
const lireLien=()=>{if(location.hash.startsWith('#/'))go(location.hash.slice(1))};addEventListener('hashchange',lireLien);lireLien();
"""
open("/home/claude/apercu/index.html","w").write(f'<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">{HEAD}<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icone-192.png"><link rel="apple-touch-icon" href="icone-192.png"><style>:root{{color-scheme:light}}{css}</style></head><body>{body}<script>{js}</script><script>{open(R+"public/assistant.js").read()}</script><script>{open(R+"page-unique/horsligne.js").read()}</script></body></html>')
import shutil,os,hashlib
A="/home/claude/apercu/";shutil.rmtree(A+"photos",ignore_errors=True);shutil.copytree(R+"public/photos",A+"photos",ignore=shutil.ignore_patterns("*.txt"))
for f in("manifest.webmanifest","icone-192.png","icone-512.png"):shutil.copy(R+"page-unique/"+f,A)
PH=sorted("photos/"+f for f in os.listdir(A+"photos"))
v=hashlib.sha1(open(A+"index.html","rb").read()).hexdigest()[:10]
open(A+"sw.js","w").write(open(R+"page-unique/sw.js").read().replace("__VERSION__",v).replace("__PHOTOS__",json.dumps(PH)))
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={"width":390,"height":844});er=[];g.on("pageerror",lambda e:er.append(str(e)))
    g.goto("file:///home/claude/apercu/index.html");g.screenshot(path="/home/claude/shots/ap1.png")
    for u in P[1:]:
        g.click(".burger");g.click(f'.menu a[href="#/{u}"]');h=g.locator("[data-p]:visible h1").inner_text();print(u,"|",h,g.evaluate("document.documentElement.scrollWidth"))
    g.click(".brand");g.click("text=Prendre rendez-vous");g.wait_for_selector("[name=date]:visible")
    g.locator("form:visible [name=projet][value=Rénovation]").check(force=True);g.fill("[name=ville]","PN");g.fill("[name=date]","2027-01-12");g.fill("[name=nom]","T");g.fill("[name=tel]","06");g.click("form:visible button[type=submit]");print(g.inner_text("pre"))
    g.click(".brand");g.click("button:has-text('Murs')");g.wait_for_timeout(600);g.screenshot(path="/home/claude/shots/ap2.png")
    g.click("text=Voir la maison se construire");g.wait_for_timeout(8500);print(g.inner_text(".house-text"));print(er);b.close()

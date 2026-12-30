/* Visite 3D légère : deux photos du même couloir projetées sur le volume de la pièce (WebGL, sans bibliothèque).
   data-couloir="defile" : la rénovation avance avec le défilement. data-couloir="visite" : on se déplace au doigt. */
export function couloir(racine) {
  const mode = racine.dataset.couloir, toile = racine.querySelector("canvas"), imgs = racine.querySelectorAll("img");
  const gl = toile.getContext("webgl", { antialias: false, alpha: false, preserveDrawingBuffer: true });
  const calme = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const etat = { d: mode === "visite" ? 0.6 : 0, lacet: 0, front: 0, pret: false }, but = { ...etat, front: mode === "visite" ? 11 : 0 };
  let boucle = 0, fini = false, L = {};
  const nettoyages = [];
  const ecoute = (c, e, f, o) => { c.addEventListener(e, f, o); nettoyages.push(() => c.removeEventListener(e, f, o)); };

  if (gl) {
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pg = gl.createProgram();
    gl.attachShader(pg, sh(gl.VERTEX_SHADER, "attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}"));
    gl.attachShader(pg, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform sampler2D av,ap;uniform vec4 cadre;uniform float d,lacet,front,ronds;
const float F=1045.;
vec2 uv(vec3 p,vec2 fuite){vec2 q=fuite+F*vec2(p.x,-p.y)/p.z;return clamp(q/vec2(1086.,1448.),.002,.998);}
void main(){
 vec2 q=cadre.xy+v*cadre.zw;vec3 r=vec3((q.x-607.)/F,(510.-q.y)/F,1.);
 float c=cos(lacet),s=sin(lacet);r=vec3(r.x*c+r.z*s,r.y,r.z*c-r.x*s);
 float tx=(r.x>0.?.58:-.755)/r.x,ty=(r.y>0.?1.26:-1.5)/r.y,tz=(9.17-d)/r.z;
 float t=min(min(abs(tx),abs(ty)),tz);vec3 p=vec3(0.,0.,d)+r*t;
 vec3 a=texture2D(av,uv(p,vec2(620.,497.))).rgb,b=texture2D(ap,uv(p,vec2(607.,510.))).rgb;
 float z=p.z+.3*sin(p.y*3.+p.x*4.)*smoothstep(9.1,8.,p.z);
 vec3 o=mix(b,a,smoothstep(front-.12,front,z));
 o+=vec3(1.,.76,.1)*.8*exp(-pow((z-front)*7.,2.))*step(.05,front)*smoothstep(9.17,8.9,p.z);
 if(ronds>0.&&p.y<-1.49)for(int i=0;i<3;i++){float k=length(p.xz-vec2(-.09,2.6+float(i)*1.7)),w=.006*t;
  o=mix(o,vec3(1.),ronds*(smoothstep(.2+w,.2,k)*smoothstep(.155-w,.155,k)+.3*smoothstep(.16,.16-w,k)));}
 gl_FragColor=vec4(o,1.);}`));
    gl.linkProgram(pg); gl.useProgram(pg);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pg, 0, "a"); gl.vertexAttribPointer(gl.getAttribLocation(pg, "a"), 2, gl.FLOAT, false, 0, 0);
    ["av", "ap", "cadre", "d", "lacet", "front", "ronds"].forEach((n) => { L[n] = gl.getUniformLocation(pg, n); });
    gl.uniform1i(L.av, 0); gl.uniform1i(L.ap, 1);
    const charger = (img, i) => new Promise((ok, non) => { const f = () => {
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]].forEach(([k, val]) => gl.texParameteri(gl.TEXTURE_2D, k, val)); ok(); };
      if (img.complete && img.naturalWidth) f(); else { img.addEventListener("load", f, { once: true }); img.addEventListener("error", non, { once: true }); } });
    Promise.all([charger(imgs[0], 0), charger(imgs[1], 1)]).then(() => { if (fini) return; etat.pret = true; racine.classList.add("est-3d"); taille(); }).catch(() => {});
  }

  function dessiner() {
    if (!etat.pret || !toile.width) return;
    const a = toile.width / toile.height; let w = 1086, h = 1448, x = 0, y = 0;
    if (a < 0.75) { w = h * a; x = Math.min(1086 - w, Math.max(0, 607 - w * 0.52)); } else { h = w / a; y = Math.min(1448 - h, Math.max(0, 510 - h * 0.4)); }
    gl.viewport(0, 0, toile.width, toile.height);
    gl.uniform4f(L.cadre, x, y, w, h); gl.uniform1f(L.d, etat.d); gl.uniform1f(L.lacet, etat.lacet); gl.uniform1f(L.front, etat.front); gl.uniform1f(L.ronds, mode === "visite" ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function taille() { const k = Math.min(devicePixelRatio || 1, 1.75), w = Math.round(toile.clientWidth * k), h = Math.round(toile.clientHeight * k); if (w && h && (toile.width !== w || toile.height !== h)) { toile.width = w; toile.height = h; } dessiner(); }
  const ro = new ResizeObserver(taille); ro.observe(toile); nettoyages.push(() => ro.disconnect());
  function animer() { // se rapproche doucement du but, puis s'arrête pour économiser la batterie
    boucle = 0; let bouge = false;
    for (const [k, v] of [["d", 0.075], ["lacet", 0.14], ["front", mode === "visite" ? 0.05 : 0.2]]) { const e = but[k] - etat[k]; if (Math.abs(e) > 0.002) { etat[k] += calme && k !== "front" ? e : e * v; bouge = true; } else etat[k] = but[k]; }
    dessiner(); if (bouge && !fini) boucle = requestAnimationFrame(animer);
  }
  const relancer = () => { if (!boucle) boucle = requestAnimationFrame(animer); };

  if (mode === "defile") {
    const textes = [...racine.querySelectorAll("[data-etape]")], jauge = racine.querySelector(".cl-jauge i"), etiq = racine.querySelector(".cl-etiq");
    const defile = () => {
      const r = racine.getBoundingClientRect(), course = r.height - innerHeight; if (course <= 0 || r.top > innerHeight || r.bottom < 0) return;
      const p = Math.min(1, Math.max(0, -r.top / course)), u = Math.min(1, Math.max(0, (p - 0.14) / 0.62));
      but.front = u ? 0.7 + 9.8 * u * u * (3 - 2 * u) : 0; but.d = calme ? 0 : p * 1.7;
      const n = Math.min(textes.length - 1, Math.floor(p * textes.length * 0.999)); textes.forEach((t, i) => t.classList.toggle("on", i === n));
      if (jauge) jauge.style.transform = `scaleX(${p})`; const apres = u > 0.55; etiq.textContent = apres ? "Après, image de projet" : "Avant"; etiq.classList.toggle("apres", apres);
      if (!etat.pret) racine.classList.toggle("est-apres", apres);
      relancer();
    };
    ecoute(window, "scroll", defile, { passive: true }); ecoute(window, "resize", defile); defile();
  } else {
    let pas = 0, x0 = null, l0 = 0, bougeX = 0;
    const [reculer, avancer, bascule] = racine.querySelectorAll("button"), D = [0.6, 2, 3.7, 5.3];
    const limite = () => 0.1 + 0.07 * but.d;
    const aller = (n) => { pas = Math.min(3, Math.max(0, n)); but.d = D[pas]; but.lacet = 0; reculer.disabled = pas === 0; avancer.disabled = pas === 3; racine.classList.add("touche"); relancer(); };
    ecoute(avancer, "click", () => aller(pas + 1)); ecoute(reculer, "click", () => aller(pas - 1));
    ecoute(bascule, "click", () => { const avant = but.front > 1; but.front = avant ? 0 : 11; bascule.setAttribute("aria-pressed", String(avant)); bascule.textContent = avant ? "Voir après travaux" : "Voir avant travaux"; racine.classList.toggle("est-avant", avant); relancer(); });
    ecoute(toile, "pointerdown", (e) => { x0 = e.clientX; l0 = but.lacet; bougeX = 0; toile.setPointerCapture?.(e.pointerId); });
    ecoute(toile, "pointermove", (e) => { if (x0 === null) return; bougeX = Math.max(bougeX, Math.abs(e.clientX - x0)); but.lacet = Math.min(limite(), Math.max(-limite(), l0 - (e.clientX - x0) / toile.clientWidth)); racine.classList.add("touche"); relancer(); });
    const lacher = (e) => { if (x0 !== null && e.type === "pointerup" && bougeX < 8) aller(pas === 3 ? 0 : pas + 1); x0 = null; };
    ecoute(toile, "pointerup", lacher); ecoute(toile, "pointercancel", lacher);
    reculer.disabled = true; but.front = 11; etat.front = 11;
  }
  return () => { fini = true; cancelAnimationFrame(boucle); nettoyages.forEach((f) => f()); };
}

"use strict";
{
const C = window.INVITATION, $ = id => document.getElementById(id);
const el = (tag, texte, classe) => { const e = document.createElement(tag); if (texte != null) e.textContent = texte; if (classe) e.className = classe; return e; };
const mettre = (id, t) => { $(id).textContent = t; };
const debut = new Date(C.debut);
const deNoms = (/^[aeiouyhéèêàâîïôû]/i.test(C.noms) ? "d'" : "de ") + C.noms;
const dateLongue = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Ouagadougou" }).format(debut);
const Date1 = dateLongue[0].toUpperCase() + dateLongue.slice(1);
const wa = (numero, texte) => "https://wa.me/" + String(numero).replace(/\D/g, "") + "?text=" + encodeURIComponent(texte);

/* Textes */
mettre("logo", C.mariee[0] + " & " + C.marie[0]);
mettre("mariee", C.mariee); mettre("marie", C.marie);
mettre("date", Date1 + ", " + C.ville); mettre("mot", C.mot); mettre("jour", Date1);
$("fond").src = $("photo").src = C.photo; $("photo").alt = C.photoDescription;
mettre("pli-noms", C.mariee + " & " + C.marie); mettre("cachet", C.mariee[0] + "&" + C.marie[0]); mettre("sceau", C.mariee[0] + "&" + C.marie[0]); $("pli-photo").src = C.photo;
mettre("limite", C.reponseAvant); mettre("pied-noms", C.noms); mettre("pied-date", Date1 + ", " + C.ville);
$("demo").hidden = !C.demo;
$("contact").href = wa(C.whatsapp, "Bonjour, j'ai une question sur le mariage " + deNoms + ".");
if (C.signature.whatsapp) {
  const a = el("a", C.signature.texte); a.href = wa(C.signature.whatsapp, "Bonjour, je voudrais une invitation comme celle " + deNoms + ".");
  a.target = "_blank"; a.rel = "noopener noreferrer"; $("signature").append(a);
} else mettre("signature", C.signature.texte);
if (!C.signature.texte) document.querySelector(".signe").hidden = true;

/* Lien personnalisé : index.html?invite=Tante Fatou */
const invite = (new URLSearchParams(location.search).get("invite") || "").trim().slice(0, 60);
if (invite) { mettre("pour", "Une invitation pour " + invite); mettre("pli-pour", "Pour " + invite); $("nom").value = invite; }

/* Prénoms longs : l'écriture rétrécit pour tenir sur l'écran */
function ajuster() {
  [[document.querySelector("h1"), document.querySelector(".mots")], [$("pli-noms"), document.querySelector(".carte")], [$("pli-pour"), document.querySelector(".poche")]].forEach(([t, cadre]) => {
    t.style.fontSize = "";
    const s = getComputedStyle(cadre), place = (cadre.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight)) * (cadre.className === "mots" && !matchMedia("(max-width:1100px) and (orientation:portrait)").matches ? .52 : 1);
    const r = document.createRange(); r.selectNodeContents(t);
    const large = r.getBoundingClientRect().width;
    if (place > 0 && large > place) t.style.fontSize = Math.floor(parseFloat(getComputedStyle(t).fontSize) * place / large) + "px";
  });
}
ajuster(); addEventListener("resize", ajuster); document.fonts.ready.then(ajuster); addEventListener("load", ajuster);

/* Listes */
const versMaps = lieu => "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(lieu);
C.programme.forEach(p => {
  const li = el("li"), d = el("div"), aide = el("div", null, "aide");
  d.append(el("h3", p.titre), el("p", p.lieu, "ou"), el("p", p.detail));
  if (p.contact) { const t = el("p", null, "guide"); t.append(el("b", p.contact.nom), " " + p.contact.accueil + "\u00a0: ", el("span", p.contact.numero)); d.append(t); }
  if (p.recherche) { const a = el("a", "Itinéraire", "btn plein"); a.href = versMaps(p.recherche); a.target = "_blank"; a.rel = "noopener noreferrer"; a.setAttribute("aria-label", "Itinéraire vers " + p.lieu); aide.append(a); }
  if (p.contact) { const a = el("a", "Appeler " + p.contact.nom, "btn contour"); a.href = "tel:" + p.contact.numero.replace(/[^+\d]/g, ""); aide.append(a); }
  if (aide.childElementCount) d.append(aide);
  li.append(el("b", p.heure), d); $("etapes").append(li);
});
mettre("tenue-titre", C.tenue.titre); mettre("tenue-texte", C.tenue.texte);
C.tenue.couleurs.forEach(c => { const li = el("li"), p = el("p"); li.style.setProperty("--c", c.code); p.append(el("b", c.nom), c.pour); li.append(p); $("tissus").append(li); });
C.histoire.forEach(m => { const f = el("article"), d = el("div"), i = el("img"); i.src = m.image; i.alt = ""; d.append(el("b", m.annee), el("h3", m.titre), el("p", m.texte)); f.append(i, d); $("moments").append(f); });
if (!C.histoire.length) { $("histoire").hidden = true; document.querySelector('nav a[href="#histoire"]').hidden = true; }

/* Lieu */
mettre("lieu-nom", C.lieu.nom); mettre("lieu-adresse", C.lieu.adresse); mettre("lieu-repere", C.lieu.repere);
const q = encodeURIComponent(C.lieu.recherche);
$("itineraire").href = versMaps(C.lieu.recherche);
$("carte").src = "https://www.google.com/maps?q=" + q + "&z=14&hl=fr&output=embed";

/* Cadeaux */
async function copier(texte) {
  try { await navigator.clipboard.writeText(texte); return true; } catch {
    const t = el("textarea", texte); t.className = "vh"; document.body.append(t); t.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch {} t.remove(); return ok;
  }
}
C.cadeaux.forEach(c => {
  const d = el("div"), g = el("div"), l = el("div", null, "liens");
  g.append(el("span", c.service + ", au nom de " + c.titulaire), el("strong", c.numero));
  if (/^https:\/\//.test(c.lien)) { const a = el("a", "Payer avec " + c.service, "btn mangue"); a.href = c.lien; a.target = "_blank"; a.rel = "noopener noreferrer"; l.append(a); }
  const b = el("button", "Copier le numéro", "btn contour"); b.type = "button"; b.setAttribute("aria-label", "Copier le numéro " + c.service);
  b.addEventListener("click", async () => {
    const ok = await copier(c.numero.replace(/\s/g, ""));
    b.textContent = ok ? "Numéro copié" : "Copie impossible"; mettre("annonce", b.textContent);
    setTimeout(() => { b.textContent = "Copier le numéro"; }, 2500);
  });
  l.append(b); d.append(g, l); $("comptes").append(d);
});

/* Compte à rebours : seul le chiffre qui change bouge */
const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
const cases = ["jours", "heures", "minutes", "secondes"].map(n => { const d = el("div"), dt = el("dt"), dd = el("dd"); d.append(dt, dd); $("compte").append(d); return { n, dt, dd }; });
function rebours() {
  const t = Math.floor((debut - Date.now()) / 1000), m = Math.floor(t / 60);
  if (t < 0) { $("compte").hidden = true; return; }
  [Math.floor(m / 1440), Math.floor(m / 60) % 24, m % 60, t % 60].forEach((v, i) => {
    const { n, dt, dd } = cases[i];
    if (dd.textContent === String(v)) return;
    const premier = !dd.textContent;
    dd.textContent = v; dt.textContent = v < 2 ? n.slice(0, -1) : n;
    if (!premier && !calme) dd.animate([{ transform: "translateY(-45%)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 320, easing: "cubic-bezier(.2,.8,.3,1)" });
  });
}
rebours(); setInterval(rebours, 1000);

/* Agenda (.ics : iPhone, Android, ordinateur) */
$("agenda").addEventListener("click", () => {
  const f = d => new Date(d).toISOString().replace(/[-:]|\.\d{3}/g, ""), s = t => t.replace(/([\\,;])/g, "\\$1");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Invitation//FR", "BEGIN:VEVENT", "UID:" + f(C.debut) + "@invitation", "DTSTAMP:" + f(Date.now()), "DTSTART:" + f(C.debut), "DTEND:" + f(C.fin), "SUMMARY:" + s("Mariage " + deNoms), "LOCATION:" + s(C.programme[0].lieu), "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = el("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "mariage.ics"; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
});

/* Réponse */
const form = $("formulaire"), CLE = "reponses-" + C.debut + C.noms;
const lire = () => { try { const r = JSON.parse(localStorage.getItem(CLE)); return Array.isArray(r) ? r : []; } catch { return []; } };
let idReponse = null;
const erreur = (champs, id, t) => { mettre(id, t); champs.forEach(c => t ? c.setAttribute("aria-invalid", "true") : c.removeAttribute("aria-invalid")); };
const radios = [...form.elements.vient];
const vientOK = () => form.elements.vient.value !== "";
radios.forEach(r => r.addEventListener("change", () => { $("bloc-nombre").hidden = r.value === "non"; erreur(radios, "err-vient", ""); }));
$("nom").addEventListener("input", () => { if ($("nom").value.trim()) erreur([$("nom")], "err-nom", ""); });
const nouvelId = () => [...crypto.getRandomValues(new Uint8Array(16))].map(o => o.toString(16).padStart(2, "0")).join("");
/* Envoi au tableau en ligne. En cas d'échec, la réponse part par WhatsApp. */
async function envoyer(r) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 20000);
  try {
    const rep = await fetch(C.listeEnLigne, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ ...r, site_web: $("site_web").value }), signal: c.signal });
    return rep.ok && (await rep.json()).ok === true;
  } catch { return false; } finally { clearTimeout(t); }
}
form.addEventListener("submit", async e => {
  e.preventDefault();
  if ($("envoyer").disabled) return;
  const nom = $("nom").value.trim();
  erreur([$("nom")], "err-nom", nom ? "" : "Écrivez votre nom pour que les mariés sachent qui répond.");
  erreur(radios, "err-vient", vientOK() ? "" : "Choisissez l'une des deux réponses.");
  if (!nom) return $("nom").focus();
  if (!vientOK()) return radios[0].focus();
  const vient = form.elements.vient.value === "oui";
  const r = { id: idReponse || (idReponse = nouvelId()), nom, vient, nombre: vient ? Number($("nombre").value) : 0, message: $("message").value.trim() };
  let enregistre = false;
  if (C.listeEnLigne) {
    $("envoyer").disabled = true; mettre("envoyer", "Envoi en cours…");
    enregistre = await envoyer(r);
    $("envoyer").disabled = false; mettre("envoyer", "Envoyer ma réponse");
  } else try { localStorage.setItem(CLE, JSON.stringify([...lire().filter(x => x.id !== r.id), r])); } catch {}
  mettre("merci-titre", vient ? "Merci, " + nom + " !" : "Merci d'avoir répondu, " + nom);
  mettre("merci-texte", enregistre ? "Votre réponse est enregistrée. Les mariés la voient dans leur liste."
    : (C.listeEnLigne ? "L'enregistrement n'a pas fonctionné. " : "Dernière étape. ") + "Envoyez votre réponse aux mariés sur WhatsApp. Le message est déjà écrit.");
  mettre("merci-wa", enregistre ? "Prévenir aussi sur WhatsApp" : "Envoyer sur WhatsApp");
  $("merci-wa").className = "btn large " + (enregistre ? "contour" : "plein");
  $("merci-wa").href = wa(C.whatsapp, (vient ? "Bonjour, c'est " + nom + ". Je serai au mariage " + deNoms + ". Nombre de personnes : " + r.nombre + "." : "Bonjour, c'est " + nom + ". Je ne pourrai pas être au mariage " + deNoms + ".") + (r.message ? "\n\n" + r.message : ""));
  $("sceau").hidden = !vient;
  form.hidden = true; $("merci").hidden = false; $("merci").focus();
  if (vient) pluie(50);
});
$("modifier").addEventListener("click", () => { form.hidden = false; $("merci").hidden = true; $("nom").focus(); });

/* Pétales de bougainvillier : ils s'écartent au passage du doigt ou de la souris */
const doigt = { x: -999, y: -999 };
addEventListener("pointermove", e => { doigt.x = e.clientX; doigt.y = e.clientY; }, { passive: true });
const toile = $("petales"), ctx = toile.getContext("2d");
let petales = [], anime = 0, avant = 0, surAccueil = true;
const hasard = (a, b) => a + Math.random() * (b - a);
const petale = y => ({ x: hasard(0, innerWidth), y, r: hasard(7, 15), a: hasard(0, 6), va: hasard(-1.4, 1.4), vy: hasard(38, 95), p: hasard(0, 6), c: ["#e0488c", "#c92a72", "#ff8fb5", "#f7a823"][Math.floor(hasard(0, 4))] });
function dessiner(t) {
  const dt = Math.min((t - avant) / 1000, .05), d = Math.min(devicePixelRatio || 1, 2); avant = t;
  if (toile.width !== Math.round(innerWidth * d) || toile.height !== Math.round(innerHeight * d)) { toile.width = Math.round(innerWidth * d); toile.height = Math.round(innerHeight * d); }
  ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, innerWidth, innerHeight);
  petales = petales.filter(p => p.y < innerHeight + 30);
  if (surAccueil && petales.length < 16 && Math.random() < .06) petales.push(petale(-20));
  petales.forEach(p => {
    p.y += p.vy * dt; p.a += p.va * dt; p.x += Math.sin(p.y / 60 + p.p) * 26 * dt;
    const ex = p.x - doigt.x, ey = p.y - doigt.y, loin = Math.hypot(ex, ey);
    if (loin < 110 && loin > 1) { const f = (110 - loin) * 5 * dt; p.x += ex / loin * f; p.y += ey / loin * f * .6; p.a += f * .06; }
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.scale(1, .45 + .55 * Math.abs(Math.sin(p.y / 70 + p.p)));
    ctx.fillStyle = p.c; ctx.beginPath(); ctx.moveTo(0, p.r); ctx.bezierCurveTo(-p.r * 1.2, 0, -p.r * .6, -p.r, 0, -p.r * 1.1); ctx.bezierCurveTo(p.r * .6, -p.r, p.r * 1.2, 0, 0, p.r); ctx.fill(); ctx.restore();
  });
  anime = surAccueil || petales.length ? requestAnimationFrame(dessiner) : 0;
}
function pluie(n) {
  if (calme) return;
  for (let i = 0; i < n; i++) petales.push({ ...petale(hasard(-innerHeight * .7, -10)), vy: hasard(170, 330) });
  if (!anime) { avant = performance.now(); anime = requestAnimationFrame(dessiner); }
}

/* Lettre : on la passe si le lien mène déjà à une rubrique */
const ouverture = $("ouverture"), reste = [document.querySelector(".tete"), $("contenu"), document.querySelector("footer"), $("barre")];
const fermeture = o => { reste.forEach(e => { e.inert = o; }); document.documentElement.classList.toggle("ferme", o); };
function ouvrirLettre() {
  if (ouverture.classList.contains("ouverte")) return;
  ouverture.classList.add("ouverte");
  setTimeout(() => { document.body.classList.add("entree"); fermeture(false); pluie(60); }, calme ? 0 : 2300);
  setTimeout(() => { ouverture.hidden = true; }, calme ? 0 : 3300);
}
if (location.hash) { ouverture.hidden = true; pluie(0); }
else { fermeture(true); $("ouvrir").focus({ preventScroll: true }); }
$("ouvrir").addEventListener("click", ouvrirLettre);
$("lettre").addEventListener("click", ouvrirLettre);

/* En-tête transparent sur l'accueil, barre rapide ensuite */
let surReponse = false;
new IntersectionObserver(es => {
  surAccueil = es[0].isIntersecting; document.body.classList.toggle("sur-accueil", surAccueil);
  if (surAccueil && ouverture.hidden) pluie(0);
  $("barre").classList.toggle("visible", !surAccueil && !surReponse);
}, { rootMargin: "-64px 0px 0px" }).observe($("accueil"));
new IntersectionObserver(es => { surReponse = es[0].isIntersecting; $("barre").classList.toggle("visible", !surAccueil && !surReponse); }, { rootMargin: "0px 0px -20%" }).observe($("reponse"));

/* Mouvement au défilement */
const etapes = [...document.querySelectorAll(".etapes li")];
if (calme) etapes.forEach(e => e.classList.add("passee"));
else {
  const photos = [...document.querySelectorAll("#moments img")];
  let prevu = false, attente = [];
  const defiler = () => {
    prevu = false;
    const h = innerHeight, repere = h * .62;
    if (scrollY < h) $("accueil").style.setProperty("--y", scrollY + "px");
    const f = $("fil").getBoundingClientRect();
    if (f.top < h * 1.5 && f.bottom > -h) {
      const hauts = etapes.map(e => e.getBoundingClientRect().top);
      $("fil").style.setProperty("--p", Math.min(1, Math.max(0, (repere - f.top) / f.height)));
      etapes.forEach((e, i) => e.classList.toggle("passee", hauts[i] + 16 < repere));
    }
    if (attente.length) {
      const fin = scrollY + h >= document.documentElement.scrollHeight - 4;
      const vus = attente.filter(e => fin || e.getBoundingClientRect().top < h * .88);
      vus.forEach(e => e.classList.add("la"));
      if (vus.length) attente = attente.filter(e => !vus.includes(e));
    }
    const rects = photos.map(p => p.getBoundingClientRect());
    photos.forEach((p, i) => { const r = rects[i]; if (r.bottom > 0 && r.top < h) p.style.setProperty("--v", (((r.top + r.height / 2) / h - .5) * -16).toFixed(1) + "%"); });
  };
  const demander = () => { if (!prevu) { prevu = true; requestAnimationFrame(defiler); } };
  addEventListener("scroll", demander, { passive: true }); addEventListener("resize", demander); addEventListener("load", demander);
  const guetter = (choix, classe) => document.querySelectorAll(choix).forEach(e => { e.classList.add(classe); attente.push(e); });
  guetter("main h2", "ecrit");
  guetter("#moments article", "devoile");
  guetter(".tissus li", "deroule");
  guetter(".lisiere", "tisse");
  guetter("#carte", "situe");
  guetter(".histoire .mot, .etapes li>div, .comptes>div, #formulaire>*, .pied>*", "arrive");
  defiler();
}

/* Menu mobile */
const menu = $("menu"), burger = $("burger");
const ouvrir = o => { menu.classList.toggle("ouvert", o); burger.setAttribute("aria-expanded", o); if (o) { $("fermer").focus(); } };
const estOuvert = () => menu.classList.contains("ouvert");
burger.addEventListener("click", () => ouvrir(true));
$("fermer").addEventListener("click", () => { ouvrir(false); burger.focus(); });
menu.addEventListener("click", e => { if (e.target.closest("a")) ouvrir(false); });
document.addEventListener("click", e => { if (estOuvert() && !menu.contains(e.target) && !burger.contains(e.target)) ouvrir(false); });
document.addEventListener("keydown", e => {
  if (!estOuvert()) return;
  if (e.key === "Escape") { ouvrir(false); burger.focus(); }
  if (e.key === "Tab") {
    const f = [...menu.querySelectorAll("button,a:not([hidden])")], a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
});

/* Rubrique en cours */
const liens = [...menu.querySelectorAll("a")];
const vue = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) liens.forEach(l => l.hash === "#" + e.target.id ? l.setAttribute("aria-current", "location") : l.removeAttribute("aria-current")); }), { rootMargin: "-45% 0px -50%" });
document.querySelectorAll("main section").forEach(s => vue.observe(s));
}

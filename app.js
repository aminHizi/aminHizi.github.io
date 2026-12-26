{
const S = window.SITE;
const $ = (q, el = document) => el.querySelector(q);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const phone = matchMedia("(max-width:640px)");

/* ---------- icons ---------- */
const svg = d => `<svg viewBox="0 0 64 64" aria-hidden="true">${d}</svg>`;
const ICONS = {
  showreel: svg(`<path fill="#2a1020" d="M6 26h52v26a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6z"/><path fill="#fffdfa" d="M5 14 55 4l2 10L7 25z"/><path fill="#2a1020" d="m14 12 9-2 3 11-9 2zM32 9l9-2 3 11-9 2zM49 5l6-1 2 10-5 1z"/><path fill="#ffb02e" d="m26 33 16 9-16 9z"/>`),
  projects: svg(`<path fill="#c98000" d="M5 14a4 4 0 0 1 4-4h15l6 7h25a4 4 0 0 1 4 4v10H5z"/><path fill="#fffdfa" d="M13 20h38v20H13z"/><path fill="#12a295" d="M17 24h14v10H17zM34 24h13v10H34z"/><path fill="#ffb02e" d="M4 31h56l-3 21a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4z"/><path fill="#ffd27d" d="M4 31h56l-.5 3h-55z"/>`),
  about: svg(`<path fill="#2a1020" d="M27 3h10v12H27z"/><rect x="10" y="11" width="44" height="49" rx="5" fill="#fffdfa"/><path fill="#12a295" d="M10 16a5 5 0 0 1 5-5h34a5 5 0 0 1 5 5v5H10z"/><circle cx="32" cy="34" r="8" fill="#e98a63"/><path fill="#2a1020" d="M23 33c0-13 18-13 18 0-4 0-7-2-9-5-2 3-5 5-9 5z"/><path fill="#d92f2f" d="M17 55c0-15 30-15 30 0z"/>`),
  resume: svg(`<path fill="#fffdfa" d="M11 4h30l13 13v43H11z"/><path fill="#d8c5bd" d="M41 4l13 13H41z"/><path fill="#d92f2f" d="M18 14h16v7H18z"/><path fill="#2a1020" d="M18 28h28v3H18zM18 36h28v3H18zM18 44h28v3H18zM18 52h17v3H18z"/>`),
  contact: svg(`<rect x="4" y="13" width="56" height="40" rx="5" fill="#fffdfa"/><path fill="#d8c5bd" d="m5 50 21-19h12l21 19a5 5 0 0 1-4 3H9a5 5 0 0 1-4-3z"/><path fill="#12a295" d="M5 16a5 5 0 0 1 4-3h46a5 5 0 0 1 4 3L35 38a5 5 0 0 1-6 0z"/><circle cx="54" cy="14" r="8" fill="#d92f2f"/>`),
  wallpaper: svg(`<rect x="4" y="9" width="56" height="46" rx="4" fill="#fffdfa"/><path fill="#4fbbe0" d="M9 14h46v36H9z"/><circle cx="42" cy="25" r="6" fill="#fff0a8"/><path fill="#3f9a6b" d="M9 41c10-13 17-13 26 0 6-7 12-7 20 0v9H9z"/><path fill="#1f6350" d="M9 46c16-5 30-5 46 0v4H9z"/>`),
  trash: svg(`<path fill="#d8c5bd" d="M12 20h40l-4 36a5 5 0 0 1-5 4H21a5 5 0 0 1-5-4z"/><path fill="#fffdfa" d="M12 20h13l3 40h-7a5 5 0 0 1-5-4z"/><path fill="#6d5363" d="M23 27h3l2 26h-3zM38 27h3l-2 26h-3z"/><path fill="#fffdfa" d="M8 13h48v7H8zM24 6h16v7h-4V10h-8v3h-4z"/>`),
};

/* ---------- videos ---------- */
const TONES = [["#ffb02e","#ff8a3c","#2a1020"],["#12a295","#0b7d77","#fffdfa"],["#ffc9c0","#ff9d90","#2a1020"],["#d93c3c","#b32a35","#fffdfa"],["#7fd0e6","#52b4d2","#2a1020"],["#4c1a34","#6d2947","#ffd08f"]];
const leader = (n, i = 0) => {
  const [a, b, c] = TONES[i % TONES.length];
  return `<svg class="leader" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="${a}" d="M-400-400h1200v1200H-400z"/><path fill="${b}" d="M160 90V-400h640V330z"/><path stroke="${c}" stroke-width="1.5" d="M-400 90H800M160-400V800"/><g fill="none" stroke="${c}" stroke-width="4"><circle cx="160" cy="90" r="70"/><circle cx="160" cy="90" r="58"/></g><text x="160" y="116" font-size="72" fill="${c}">${n}</text></svg>`;
};
const player = (item, title, n, i) => {
  const v = item.video || "", cls = `player${item.vertical ? " vertical" : ""}`;
  const yt = v.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{6,})/);
  const vm = v.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  const src = yt ? `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0` : vm ? `https://player.vimeo.com/video/${vm[1]}` : "";
  if (!v) return `<div class="${cls}">${item.poster ? `<img src="${esc(item.poster)}" alt="${esc(title)}">` : leader(n, i)}</div>`;
  if (src) return `<div class="${cls}"><iframe src="${src}" title="${esc(title)}" allow="fullscreen; picture-in-picture; encrypted-media" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
  return `<div class="${cls}"><video src="${esc(v)}" ${item.poster ? `poster="${esc(item.poster)}"` : ""} controls playsinline preload="metadata"></video></div>`;
};
const isFile = v => v && !/youtu|vimeo/.test(v);
const thumb = (p, i) => p.poster ? `<img src="${esc(p.poster)}" alt="" loading="lazy">`
  : isFile(p.video) ? `<video src="${esc(p.video)}#t=1" muted playsinline preload="metadata"></video>` : leader(i + 1, i);

/* ---------- what goes inside each window ---------- */
const tags = list => `<ul class="tags">${list.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;
const jobs = list => list.map(j => `<div class="job"><span>${esc(j.dates)}</span><div><h3>${esc(j.title)}</h3><p>${esc(j.place)}</p>${j.text ? `<p class="note">${esc(j.text)}</p>` : ""}</div></div>`).join("");
const SCENES = { sunset: "Sunset", day: "Daytime", night: "Night" };

const APPS = {
  showreel: { title: "Showreel", w: 860, h: 528, flush: true, html: () => player(S.showreel, "Showreel", 3, 3) },

  projects: { title: "Projects", w: 860, h: 600,
    html: () => `<div class="chips"></div><div class="grid"></div>`,
    ready(el) {
      const cats = ["All", ...new Set(S.projects.map(p => p.category).filter(Boolean))];
      let cat = "All";
      const draw = () => {
        $(".chips", el).innerHTML = cats.map(c => `<button aria-pressed="${c === cat}">${esc(c)}</button>`).join("");
        $(".grid", el).innerHTML = S.projects.map((p, i) => cat === "All" || p.category === cat
          ? `<button class="card" data-open="project/${esc(p.id)}"><span class="pic">${thumb(p, i)}</span><b>${esc(p.title)}</b><small>${esc([p.category, p.year].filter(Boolean).join(", "))}</small></button>` : "").join("");
      };
      $(".chips", el).onclick = e => {
        const i = [...e.currentTarget.children].indexOf(e.target.closest("button"));
        if (i < 0) return;
        cat = cats[i]; draw(); $(".chips", el).children[i].focus();
      };
      draw();
    } },

  about: { title: "About me", w: 700, h: 470, html: () => `<div class="about">
    ${S.about.photo ? `<img class="photo" src="${esc(S.about.photo)}" alt="${esc(S.name)}">`
      : `<svg class="photo" viewBox="0 0 200 250" role="img" aria-label="Your photo goes here"><path fill="#12a295" d="M0 0h200v250H0z"/><circle cx="150" cy="60" r="80" fill="#2fb8aa"/><path fill="#d93c3c" d="M18 250c0-90 164-90 164 0z"/><path fill="#d1734e" d="M82 140h36v42c-10 12-26 12-36 0z"/><ellipse cx="100" cy="112" rx="40" ry="46" fill="#e98a63"/><path fill="#2a1020" d="M56 116c-8-74 96-74 88 0-10-6-16-18-18-30-18 10-44 10-54 4-2 12-8 20-16 26z"/></svg>`}
    <div><h2>${esc(S.name)}</h2><p class="note">${esc([S.role, S.location].filter(Boolean).join(", "))}</p>${S.about.text.map(t => `<p>${esc(t)}</p>`).join("")}${tags(S.about.skills)}</div></div>` },

  resume: { title: "Resume", w: 660, h: 600, html: () => `<div class="cv"><div><h2>${esc(S.name)}</h2><p>${esc(S.role)}</p></div>
    <section><h3>Experience</h3>${jobs(S.experience)}</section>
    <section><h3>Education</h3>${jobs(S.education)}</section>
    <section><h3>Languages</h3>${tags(S.languages)}</section>
    ${S.cv ? `<div><a class="btn main" href="${esc(S.cv)}" download>Download as PDF</a></div>` : ""}</div>` },

  contact: { title: "Contact", w: 540, h: 600,
    html: () => `<h2>Send me a message</h2><form><label for="c-name">Your name<input id="c-name" autocomplete="name" required></label><label for="c-msg">Message<textarea id="c-msg" required></textarea></label><div><button class="btn main">Write the email</button></div><p class="note" role="status">${S.email ? `Opens your email app, addressed to ${esc(S.email)}.` : "The email address is coming soon."}</p></form>
      <div class="links">${S.links.map(l => l.url ? `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>` : `<span>${esc(l.label)} (link coming soon)</span>`).join("")}</div>`,
    ready(el) {
      $("form", el).onsubmit = e => {
        e.preventDefault();
        if (!S.email) { $(".note", el).textContent = "No email address has been added yet, so nothing was sent."; return; }
        location.href = `mailto:${S.email}?subject=${encodeURIComponent("Message from " + $("#c-name").value)}&body=${encodeURIComponent($("#c-msg").value)}`;
      };
    } },

  wallpaper: { title: "Wallpaper", w: 540, h: 310,
    html: () => `<h2>Pick a time of day</h2><div class="scenes">${Object.entries(SCENES).map(([k, t]) => `<button data-set="${k}"><i data-scene="${k}"></i>${t}</button>`).join("")}</div>`,
    ready(el) {
      const mark = () => el.querySelectorAll("[data-set]").forEach(b => b.setAttribute("aria-pressed", b.dataset.set === document.documentElement.dataset.scene));
      $(".scenes", el).onclick = e => { const b = e.target.closest("[data-set]"); if (b) { setScene(b.dataset.set); mark(); } };
      mark();
    } },

  trash: { title: "Trash", w: 440, h: 420,
    html: () => `<ul class="files">${S.trash.map(f => `<li>${esc(f)}</li>`).join("")}</ul><button class="btn main">Empty trash</button>`,
    ready(el) { $(".btn", el).onclick = () => { $(".body", el).innerHTML = `<h2>All gone</h2><p>Only the good versions are left.</p>`; el.focus(); }; } },
};
Object.keys(APPS).forEach(k => APPS[k].icon = ICONS[k]);

const setScene = s => {
  document.documentElement.dataset.scene = s;
  try { localStorage.setItem("scene", s); } catch {}
};
try { const s = localStorage.getItem("scene"); if (SCENES[s]) setScene(s); } catch {}

const appFor = id => {
  if (Object.hasOwn(APPS, id)) return APPS[id];
  const i = S.projects.findIndex(p => "project/" + p.id === id), p = S.projects[i];
  if (!p) return null;
  const near = d => S.projects[(i + d + S.projects.length) % S.projects.length];
  const facts = [["Client", p.client], ["My role", p.role], ["Tools", p.tools], ["Year", p.year]].filter(f => f[1]);
  return { title: p.title, icon: ICONS.showreel, w: 760, h: 700, flush: true, html: () => `${player(p, p.title, i + 1, i)}
    <div class="info"><h2>${esc(p.title)}</h2><p>${esc(p.text)}</p>${p.tech ? `<div class="tech"><h3>How it works</h3><p>${esc(p.tech)}</p></div>` : ""}<dl>${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    ${p.link || p.post ? `<div class="row start">${p.link ? `<a class="btn main" href="${esc(p.link)}" target="_blank" rel="noopener">See the code</a>` : ""}${p.post ? `<a class="btn" href="${esc(p.post)}" target="_blank" rel="noopener">Read my post</a>` : ""}</div>` : ""}
    ${S.projects.length > 1 ? `<div class="next"><button class="btn" data-swap="project/${esc(near(-1).id)}">Previous</button><button class="btn" data-swap="project/${esc(near(1).id)}">Next project</button></div>` : ""}</div>` };
};

/* ---------- window manager ---------- */
const open = new Map();          // id -> window element
let z = 10, active = null, count = 0;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const area = () => ({ w: innerWidth, h: innerHeight - $("#bar").offsetHeight });
const place = (el, x, y) => {
  const a = area();
  el.style.left = clamp(x, 90 - el.offsetWidth, a.w - 150) + "px";
  el.style.top = clamp(y, 0, Math.max(0, a.h - 44)) + "px";
};
const setHash = id => { try { history.replaceState(null, "", id ? "#" + id : location.pathname + location.search); } catch {} };

function drawTabs() {
  $("#tabs").innerHTML = [...open].map(([id, el]) => `<button data-tab="${esc(id)}" class="${id === active ? "on" : ""}" aria-label="${esc(el.app.title)}" aria-pressed="${id === active}">${el.app.icon}<span>${esc(el.app.title)}</span></button>`).join("");
}
function focusWin(id) {
  if (id && active === id) return;
  active = id;
  open.forEach((el, k) => el.classList.toggle("on", k === id));
  if (id) open.get(id).style.zIndex = ++z;
  setHash(id); drawTabs();
}
function focusTop() {
  const top = [...open].filter(([, el]) => !el.hidden).sort((a, b) => b[1].style.zIndex - a[1].style.zIndex)[0];
  focusWin(top ? top[0] : null);
  if (top) top[1].focus({ preventScroll: true });
}
function quiet(el) {
  el.querySelectorAll("video").forEach(v => v.pause());
  el.querySelectorAll("iframe").forEach(f => { f.src = f.src; });
}
function openWin(id, at) {
  const old = open.get(id);
  if (old) { old.hidden = false; focusWin(id); old.focus({ preventScroll: true }); return; }
  const app = appFor(id);
  if (!app) return;
  const el = document.createElement("section");
  el.className = "win"; el.tabIndex = -1; el.app = app;
  el.setAttribute("role", "dialog"); el.setAttribute("aria-label", app.title);
  el.innerHTML = `<header class="top">${app.icon}<b>${esc(app.title)}</b>
    <button data-do="min" aria-label="Minimise"><svg viewBox="0 0 16 16"><path d="M3 12h10"/></svg></button>
    <button data-do="max" class="m" aria-label="Maximise"><svg viewBox="0 0 16 16"><path d="M3 3h10v10H3z"/></svg></button>
    <button data-do="close" class="x" aria-label="Close"><svg viewBox="0 0 16 16"><path d="m3 3 10 10M13 3 3 13"/></svg></button></header>
    <div class="body${app.flush ? " flush" : ""}">${app.html()}</div>`;
  const a = area(), w = Math.min(app.w, a.w - 24), h = Math.min(app.h, a.h - 24), step = (count++ % 5) * 26;
  el.style.width = w + "px"; el.style.height = h + "px";
  $("#windows").append(el);
  if (at) place(el, at.x, at.y);
  else place(el, clamp((a.w - w) / 2 + step, 0, a.w - w), clamp((a.h - h) / 2.4 + step, 0, a.h - h));
  open.set(id, el);
  app.ready?.(el);
  focusWin(id); el.focus({ preventScroll: true });
}
function closeWin(id) {
  open.get(id)?.remove(); open.delete(id);
  if (active === id) active = null;
  focusTop(); drawTabs();
  if (!active) $(`#icons [data-open="${id.split("/")[0].replace(/^project$/, "projects")}"]`)?.focus({ preventScroll: true });
}
function minWin(id) { const el = open.get(id); quiet(el); el.hidden = true; active = null; focusTop(); }
const idOf = el => [...open].find(([, w]) => w === el)?.[0];

$("#windows").addEventListener("pointerdown", e => {
  const el = e.target.closest(".win"); if (!el) return;
  focusWin(idOf(el));
  const bar = e.target.closest(".top");
  if (!bar || e.target.closest("button") || e.button || el.classList.contains("max") || phone.matches) return;
  const dx = e.clientX - el.offsetLeft, dy = e.clientY - el.offsetTop;
  const move = ev => place(el, ev.clientX - dx, ev.clientY - dy);
  const stop = () => { bar.removeEventListener("pointermove", move); };
  bar.setPointerCapture(e.pointerId);
  bar.addEventListener("pointermove", move);
  bar.addEventListener("pointerup", stop, { once: true });
  bar.addEventListener("pointercancel", stop, { once: true });
});
$("#windows").addEventListener("focusin", e => { const el = e.target.closest(".win"); if (el) focusWin(idOf(el)); });
$("#windows").addEventListener("dblclick", e => { if (e.target.closest(".top") && !e.target.closest("button")) e.target.closest(".win").classList.toggle("max"); });

const menu = show => { $("#menu").hidden = !show; $("#start").setAttribute("aria-expanded", show); if (show) $("#menu button").focus(); };
document.addEventListener("click", e => {
  const t = e.target.closest("button"), inMenu = e.target.closest("#menu");
  if (t?.id === "start") return menu($("#menu").hidden);
  if (!$("#menu").hidden) menu(false);
  if (!t) return;
  const el = t.closest(".win"), d = t.dataset;
  if (d.open) openWin(d.open);
  else if (d.swap) {                       // previous / next reuse the same spot
    const at = { x: el.offsetLeft, y: el.offsetTop }, max = el.classList.contains("max"), size = [el.style.width, el.style.height];
    open.get(idOf(el)).remove(); open.delete(idOf(el)); active = null;
    const had = open.has(d.swap); openWin(d.swap, at);
    if (!had) { const n = open.get(d.swap); [n.style.width, n.style.height] = size; n.classList.toggle("max", max); }
  }
  else if (d.tab) d.tab === active ? minWin(d.tab) : openWin(d.tab);
  else if (d.do === "close") closeWin(idOf(el));
  else if (d.do === "min") minWin(idOf(el));
  else if (d.do === "max") el.classList.toggle("max");
});
document.addEventListener("keydown", e => {
  if (e.key !== "Escape" || document.fullscreenElement) return;
  if (!$("#menu").hidden) { menu(false); $("#start").focus(); }
  else if (active) closeWin(active);
});
addEventListener("resize", () => open.forEach(el => { if (!el.hidden && !phone.matches) place(el, el.offsetLeft, el.offsetTop); }));
addEventListener("hashchange", () => { const id = decodeURIComponent(location.hash.slice(1)); if (id && id !== active) openWin(id); });

/* ---------- fill the desktop ---------- */
document.title = `${S.name} | Portfolio`;
$("#name").textContent = S.name;
$("#role").textContent = S.role;
if (isFile(S.showreel.video) && !matchMedia("(prefers-reduced-motion:reduce)").matches)
  $("#reel").innerHTML = `<video src="${esc(S.showreel.video)}" muted loop autoplay playsinline></video>`;
const names = Object.keys(APPS);
$("#icons").innerHTML = names.map((k, i) => `<button class="icon" data-open="${k}" style="--col:${i < 4 ? 0 : 1};--n:${i % 4}">${ICONS[k]}<span>${APPS[k].title}</span></button>`).join("");
$("#menu").innerHTML = names.map(k => `<button data-open="${k}">${ICONS[k]}${APPS[k].title}</button>`).join("");
const tick = () => { $("#clock").textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); };
tick(); setInterval(tick, 5000);
if (location.hash) openWin(decodeURIComponent(location.hash.slice(1)));
}

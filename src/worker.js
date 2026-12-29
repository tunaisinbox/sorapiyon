// Cloudflare Worker: 天舞宙 profile
// Data lives in KV (binding: PROFILE_KV, key: "profile") so news/links
// can be updated without touching code or pushing to GitHub quickly.
// Fallback data is used when KV is empty.

const FALLBACK = {
  name: "天舞宙",
  reading: "sorapiyo",
  tagline: "",
  gender: "",
  age: "",
  details: "",
  links: [
    { label: "X @sorapiyochan", url: "https://x.com/sorapiyochan", icon: "https://unavatar.io/twitter/sorapiyochan" },
    { label: "X サブ @sorapiyo_sub", url: "https://x.com/sorapiyo_sub", icon: "https://unavatar.io/twitter/sorapiyo_sub" },
    { label: "TikTok @sorapiyo_zeta", url: "https://tiktok.com/@sorapiyo_zeta", icon: "https://unavatar.io/tiktok/sorapiyo_zeta" },
    { label: "Zeta @tenma_sora", url: "https://zeta-ai.io/@tenma_sora", icon: "https://www.google.com/s2/favicons?domain=zeta-ai.io&sz=64" },
  ],
  likes: [],
  dislikes: [],
  hitokoto: "野生の一般通過変態不審者",
  news: [{ date: "2026-12-30", title: "ホームページを作りました" }],
};

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));

function render(p) {
  const news = (p.news || [])
    .map((n) => `<li><time>${esc(n.date)}</time><span>${esc(n.title)}</span></li>`)
    .join("");
  const links = (p.links || [])
    .map((l) => {
      let host = "";
      try { host = new URL(l.url).hostname; } catch (_) {}
      const iconSrc = l.icon || (host
        ? `https://unavatar.io/${esc(host)}` : "");
      const icon = iconSrc
        ? `<img src="${esc(iconSrc)}" alt="" width="22" height="22" loading="lazy" style="border-radius:50%">`
        : "";
      return `<a href="${esc(l.url)}">${icon}${esc(l.label)}</a>`;
    })
    .join("");
  const list = (arr) => (arr || []).map((a) => `<li>${esc(a)}</li>`).join("");
  return `<!doctype html>
<html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.name)}</title>
<link rel="preload" as="video" href="https://cdn-nekobox.cc.cd/files/shibuya">
<style>
  *{box-sizing:border-box;-webkit-user-select:none;user-select:none} html{scroll-snap-type:y mandatory;scroll-behavior:smooth}
  body{margin:0;min-height:100vh;color:#eef2ff;
  font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif;
  background:radial-gradient(1200px 800px at 80% -10%,#1b2a52,transparent),
  linear-gradient(160deg,#060b1a,#0a1230 55%,#060b1a);}
  .bg-video{position:fixed;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;pointer-events:none}
  .bg-shade{position:fixed;inset:0;z-index:-1;
  background:linear-gradient(180deg,rgba(6,11,26,.45),rgba(6,11,26,.78))}
  .topbar{position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:5;
  display:flex;align-items:center;gap:12px;padding:14px 18px 14px 26px;border-radius:999px;
  background:rgba(120,150,210,.14);backdrop-filter:blur(10px) saturate(1.8) brightness(1.15);
  -webkit-backdrop-filter:blur(10px) saturate(1.8) brightness(1.15);
  border:1px solid rgba(255,255,255,.35);
  box-shadow:0 8px 32px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.18)}
  .logo{font-weight:700;letter-spacing:.06em;margin-right:10px;white-space:nowrap}
  .topnav{display:flex;gap:2px}
  .topnav a{color:#dbe6ff;text-decoration:none;font-size:14px;padding:9px 18px;border-radius:999px;white-space:nowrap;
  transition:background .3s,color .3s}
  .topnav a:first-child{background:rgba(138,180,255,.22);color:#fff}
  .topnav a:hover{background:rgba(255,255,255,.12)}
  @media (max-width:640px){.logo{display:none}.topbar{top:12px;padding:6px}}
  main{max-width:760px;margin:0 auto;padding:0 24px 64px}
  .hero{scroll-snap-align:start;min-height:100svh;display:flex;flex-direction:column;justify-content:center}
  .block{scroll-snap-align:start;min-height:100svh;display:flex;flex-direction:column;justify-content:center;padding:80px 0}
  h1{font-size:clamp(44px,9vw,84px);letter-spacing:.08em;margin:0;font-weight:600}
  .reading{color:#9db4e8;letter-spacing:.35em;margin-top:10px}
  .scroll-cue{margin-top:48px;color:#cfe0ff;letter-spacing:.5em;font-size:12px}
  .scroll-cue span{display:block;margin-top:6px;letter-spacing:.2em;color:#8ab4ff}
  .card{margin-top:40px;padding:28px;border-radius:20px;
  background:rgba(120,150,210,.12);border:1px solid rgba(255,255,255,.3);
  backdrop-filter:blur(12px) saturate(180%) brightness(1.12);-webkit-backdrop-filter:blur(12px) saturate(180%) brightness(1.12);
  box-shadow:0 24px 60px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.18)}
  h2{font-size:13px;letter-spacing:.3em;color:#8ab4ff;margin:0 0 16px;font-weight:600}
  ul{list-style:none;margin:0;padding:0} li{padding:10px 0;border-top:1px solid rgba(160,190,255,.14)}
  li:first-child{border-top:0} time{color:#8ab4ff;margin-right:16px;font-variant-numeric:tabular-nums}
  .acts li span{color:#8ab4ff;margin-right:16px}
  nav{display:flex;gap:12px;flex-wrap:wrap;margin-top:40px}
  nav a{color:#eef2ff;text-decoration:none;padding:12px 20px;border-radius:999px;
  background:rgba(120,150,210,.12);border:1px solid rgba(255,255,255,.3);
  backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
  nav a{transition:transform .45s cubic-bezier(.34,1.56,.64,1),border-color .3s,background .3s}
  nav a:hover{border-color:#8ab4ff;transform:scale(1.05)}
  nav a:active{transform:scale(.96)}
  .card{position:relative;overflow:hidden}
  .card::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(115deg,transparent 30%,rgba(255,255,255,.09) 45%,transparent 60%);
  background-size:250% 100%;animation:shimmer 7s ease-in-out infinite}
  @keyframes shimmer{0%{background-position:120% 0}55%,100%{background-position:-120% 0}}
  .topbar,.card,nav a{--mx:50%;--my:0%}
  .topbar::before,.card::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:radial-gradient(220px circle at var(--mx) var(--my),rgba(255,255,255,.28),transparent 65%)}
  .topbar{position:fixed;transition:transform .5s cubic-bezier(.34,1.8,.64,1)}
  .topbar:active{transform:translateX(-50%) scale(1.04,.96)}
  nav a:active{transform:scale(1.08,.94)}
  .topbar:active,.card:active{box-shadow:0 14px 44px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.5),inset 0 -1px 0 rgba(255,255,255,.35)}
  .topbar:hover{transform:translateX(-50%) scale(1.02)}
  nav a{display:inline-flex;align-items:center;gap:8px}
  nav img{border-radius:4px}
  footer{margin-top:56px;color:#7d90bd;font-size:13px;letter-spacing:.12em}
  @media (max-width:640px){
    .topnav{gap:14px}
    main{padding:0 16px 48px}
    h1{font-size:52px}
    .card{padding:20px;margin-top:24px}
    nav{gap:8px}
    nav a{padding:10px 14px;font-size:14px}
  }
  #loader{position:fixed;inset:0;z-index:10;display:grid;place-items:center;
  background:#060b1a;transition:opacity .8s ease}
  #loader.done{opacity:0;pointer-events:none}
  #loader .name{font-size:28px;letter-spacing:.35em;color:#eef2ff}
  #loader .bar{width:160px;height:2px;margin:20px auto 0;background:rgba(138,180,255,.25);overflow:hidden}
  #loader .bar i{display:block;height:100%;width:40%;background:#8ab4ff;animation:slide 1.1s ease-in-out infinite}
  @keyframes slide{0%{transform:translateX(-100%)}100%{transform:translateX(400%)}}
</style></head><body>
<div id="loader"><div><div class="name">${esc(p.name)}</div><div class="bar"><i></i></div></div></div>
<video class="bg-video" id="bgv" autoplay muted loop playsinline preload="auto" src="https://cdn-nekobox.cc.cd/files/shibuya"></video>
<div class="bg-shade"></div>
<header class="topbar"><span class="logo">mio🐾nekobox.jp</span>
<nav class="topnav"><a href="/">ホーム</a><a href="https://nekobox.jp">nekobox.jp</a><a href="https://sns.nekobox.jp/tunabox/">SNS</a></nav></header>
<main>
  <div class="hero"><h1>${esc(p.name)}</h1>
  <div class="reading">${esc(p.reading)}</div>
  <div class="scroll-cue">SCROLL<span>⌄⌄⌄</span></div></div>
  <div class="block">
    <section class="card"><h2>お知らせ</h2><ul>${news}</ul></section>
    ${p.hitokoto ? `<section class="card"><h2>一言</h2><p>${esc(p.hitokoto)}</p></section>` : ""}
    <section class="card"><h2>好きなもの</h2><ul>${list(p.likes)}</ul></section>
    <section class="card"><h2>嫌いなもの</h2><ul>${list(p.dislikes)}</ul></section>
  </div>
  <div class="block"><section class="card"><h2>SNS</h2><nav>${links}</nav></section>
  <footer>© ${esc(p.name)}</footer></div>
</main>
<script>
  const v = document.getElementById("bgv"), l = document.getElementById("loader");
  const done = () => l.classList.add("done");
  v.addEventListener("canplay", done, { once: true });
  const play = () => v.play().catch(() => {});
  play();
  v.addEventListener("ended", () => { v.currentTime = 0; play(); });
  addEventListener("scroll", () => {
    const y = Math.min(scrollY / 600, 1);
    v.style.filter = "blur(" + (y * 14) + "px) brightness(" + (1 - y * .35) + ")";
  }, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && v.paused) play();
  });
  document.addEventListener("contextmenu", (e) => e.preventDefault());
  document.querySelectorAll(".topbar,.card,nav a").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
      el.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
    });
  });
  setTimeout(done, 4000);
</script></body></html>`;
}


const b64url = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)))
  .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const b64urlDecode = (str) => {
  str = str.replace(/-/g, "+").replace(/_/g, "/");
  while (str.length % 4) str += "=";
  return Uint8Array.from(atob(str), (c) => c.charCodeAt(0));
};
async function signToken(env) {
  const payload = b64url(new TextEncoder().encode(JSON.stringify({ exp: Date.now() + 30 * 60 * 1000 })));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.ADMIN_PASSWORD),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return payload + "." + b64url(sig);
}
async function verifyToken(env, token) {
  try {
    if (!env.ADMIN_PASSWORD || !token) return false;
    const [payload, sig] = token.split(".");
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.ADMIN_PASSWORD),
      { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
    const ok = await crypto.subtle.verify("HMAC", key, b64urlDecode(sig), new TextEncoder().encode(payload));
    if (!ok) return false;
    const data = JSON.parse(new TextDecoder().decode(b64urlDecode(payload)));
    return data.exp > Date.now();
  } catch (_) { return false; }
}
const cleanList = (v) => (Array.isArray(v) ? v : []).slice(0, 50)
  .map((x) => String(x || "").trim().slice(0, 100)).filter(Boolean);
const cleanNews = (v) => (Array.isArray(v) ? v : []).slice(0, 100).map((n, i) => ({
  id: String(n?.id || ("n" + Date.now() + "-" + i)).slice(0, 60),
  date: String(n?.date || "").trim().slice(0, 20),
  title: String(n?.title || "").trim().slice(0, 200),
  body: String(n?.body || "").trim().slice(0, 2000),
})).filter((n) => n.title || n.body);

function adminPage(token, profile) {
  return `<!doctype html>
<html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>admin</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;color:#eef2ff;background:#060b1a;min-height:100vh;
  font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif}
  main{max-width:640px;margin:0 auto;padding:0 0 80px}
  .topbar{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:12px;
  padding:14px 16px;background:rgba(6,11,26,.82);backdrop-filter:blur(14px);
  border-bottom:1px solid rgba(160,190,255,.14)}
  .topbar .spacer{flex:1}
  .icon-btn{width:40px;height:40px;border-radius:50%;border:0;background:transparent;color:#eef2ff;
  font-size:20px;cursor:pointer;display:grid;place-items:center}
  .icon-btn:active{background:rgba(138,180,255,.16)}
  .pill{padding:9px 20px;border-radius:999px;border:0;background:#2b4c9b;color:#fff;
  font-weight:700;cursor:pointer;font-size:15px}
  .pill:disabled{opacity:.45}
  .pill.ghost{background:rgba(16,26,54,.6);border:1px solid rgba(160,190,255,.3)}
  section{padding:20px 16px}
  label{display:block;margin-top:18px;color:#8ab4ff;font-size:13px;letter-spacing:.18em}
  input,textarea{width:100%;margin-top:8px;padding:12px;border-radius:12px;
  border:1px solid rgba(160,190,255,.3);background:rgba(16,26,54,.55);color:#eef2ff;font:inherit}
  .hint{color:#9db4e8;font-size:13px;line-height:1.7}
  .msg{margin-top:14px;color:#a8c8ff;min-height:1.4em}
  [hidden]{display:none!important}
  .post{display:flex;gap:12px;padding:16px;border-bottom:1px solid rgba(160,190,255,.12);position:relative}
  .avatar{width:44px;height:44px;border-radius:50%;flex:none;object-fit:cover;background:#16264f}
  .post-main{flex:1;min-width:0}
  .post-head{display:flex;align-items:baseline;gap:8px}
  .post-name{font-weight:700}
  .post-date{color:#8ea3cc;font-size:13px}
  .post-title{margin-top:3px;font-size:16px;line-height:1.55;overflow-wrap:anywhere}
  .post-body{margin-top:5px;color:#d7e2fb;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere}
  .post a{color:#8ab4ff}
  .dots{margin-left:auto}
  .menu{position:absolute;top:48px;right:12px;z-index:6;min-width:170px;padding:6px;
  border-radius:16px;background:rgba(13,22,48,.97);border:1px solid rgba(160,190,255,.22);
  box-shadow:0 16px 44px rgba(0,0,0,.5)}
  .menu button{display:block;width:100%;text-align:left;padding:11px 14px;border:0;border-radius:10px;
  background:transparent;color:#eef2ff;font-size:15px;cursor:pointer}
  .menu button:active{background:rgba(138,180,255,.16)}
  .menu button.danger{color:#ff8fa3}
  .empty{padding:44px 16px;text-align:center;color:#8ea3cc}
  .compose{position:fixed;inset:0;z-index:10;background:#060b1a;display:flex;flex-direction:column}
  .compose-body{flex:1;overflow:auto;padding:18px 16px}
  .compose-row{display:flex;gap:12px}
  .compose-fields{flex:1;min-width:0}
  .compose-fields input,.compose-fields textarea{border:0;background:transparent;padding:6px 0;margin:0;border-radius:0;outline:none}
  .compose-fields .c-title{font-size:19px;font-weight:600}
  .compose-fields .c-body{font-size:17px;line-height:1.65;min-height:150px;resize:vertical}
  .compose-fields input::placeholder,.compose-fields textarea::placeholder{color:#7286ad}
  .toolbar{display:flex;align-items:center;gap:6px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));
  border-top:1px solid rgba(160,190,255,.14);background:rgba(6,11,26,.92)}
  .tool{height:40px;min-width:44px;padding:0 12px;border-radius:999px;border:0;background:transparent;
  color:#8ab4ff;font-size:16px;font-weight:700;cursor:pointer}
  .tool:active{background:rgba(138,180,255,.16)}
  .toolbar input[type=date]{width:auto;margin:0;padding:8px 10px;border:0;background:transparent;color:#8ab4ff}
  .profile-box{border-top:1px solid rgba(160,190,255,.14)}
</style></head><body><main>
<div id="editorView">
  <div class="topbar">
    <button class="icon-btn" id="logout" type="button" aria-label="ログアウト">×</button>
    <strong>お知らせ</strong>
    <span class="spacer"></span>
    <button class="pill" id="newPost" type="button">ポストする</button>
  </div>
  <div id="timeline"></div>
  <section class="profile-box">
    <strong>プロフィール</strong>
    <label>名前<input id="pName"></label>
    <label>読み<input id="pReading"></label>
    <label>年齢<input id="pAge" placeholder="自由に書いてね"></label>
    <label>性別<input id="pGender" placeholder="自由に書いてね"></label>
    <label>詳細<textarea id="pDetails" rows="5" placeholder="自己紹介など"></textarea></label>
    <label>一言<input id="hitokoto"></label>
    <label>好きなもの（1行に1つ）<textarea id="likes" rows="3"></textarea></label>
    <label>嫌いなもの（1行に1つ）<textarea id="dislikes" rows="3"></textarea></label>
    <div style="margin-top:20px"><button class="pill ghost" id="saveProfile" type="button">保存</button></div>
    <div class="msg" id="saveMsg"></div>
  </section>
</div>

<div class="compose" id="composeView" hidden>
  <div class="topbar">
    <button class="icon-btn" id="composeClose" type="button" aria-label="閉じる">×</button>
    <span class="spacer"></span>
    <button class="pill" id="composeSave" type="button">ポストする</button>
  </div>
  <div class="compose-body">
    <div class="compose-row">
      <img class="avatar" src="https://unavatar.io/twitter/sorapiyochan" alt="">
      <div class="compose-fields">
        <input class="c-title" id="cTitle" placeholder="タイトル">
        <textarea class="c-body" id="cBody" placeholder="いまどうしてる？"></textarea>
      </div>
    </div>
    <div class="msg" id="composeMsg"></div>
  </div>
  <div class="toolbar">
    <button class="tool" id="boldBtn" type="button" aria-label="太字">B</button>
    <button class="tool" id="linkBtn" type="button">リンク</button>
    <span class="spacer" style="flex:1"></span>
    <input type="date" id="cDate" aria-label="日付">
  </div>
</div>

<script>window.__ADMIN__ = ${JSON.stringify({ token, profile }).replace(/</g, "\\u003c")};</script>
<script>
let token = window.__ADMIN__.token, profile = window.__ADMIN__.profile, editingId = null, lastField = null;
const $ = (id) => document.getElementById(id);
const NL = String.fromCharCode(10);
document.addEventListener("focusin", (e) => {
  if (e.target.matches("#cTitle,#cBody")) lastField = e.target;
});
function richInto(el, text) {
  el.textContent = "";
  const re = /\\*\\*([^*]+)\\*\\*|\\[([^\\]]+)\\]\\((https?:\\/\\/[^\\s)]+)\\)/g;
  let last = 0, m;
  while ((m = re.exec(text || ""))) {
    el.append(document.createTextNode(text.slice(last, m.index)));
    if (m[1] !== undefined) { const b = document.createElement("strong"); b.textContent = m[1]; el.append(b); }
    else { const a = document.createElement("a"); a.href = m[3]; a.textContent = m[2]; a.target = "_blank"; a.rel = "noreferrer"; el.append(a); }
    last = m.index + m[0].length;
  }
  el.append(document.createTextNode((text || "").slice(last)));
}
async function saveAll() {
  const payload = { news: profile.news || [], name: $("pName").value.trim(),
    reading: $("pReading").value.trim(), age: $("pAge").value.trim(), gender: $("pGender").value.trim(),
    details: $("pDetails").value.trim(), hitokoto: $("hitokoto").value.trim(),
    likes: $("likes").value.split(NL).map((x) => x.trim()).filter(Boolean),
    dislikes: $("dislikes").value.split(NL).map((x) => x.trim()).filter(Boolean) };
  const r = await fetch("/api/admin/save", { method: "POST",
    headers: { "content-type": "application/json", authorization: "Bearer " + token },
    body: JSON.stringify(payload) });
  if (!r.ok) return false;
  profile = (await r.json()).profile;
  return true;
}
function closeMenus() { document.querySelectorAll(".menu").forEach((m) => m.remove()); }
document.addEventListener("click", (e) => { if (!e.target.closest(".menu,.dots")) closeMenus(); });
function renderTimeline() {
  const box = $("timeline"); box.textContent = "";
  const news = profile.news || [];
  if (!news.length) { const d = document.createElement("div"); d.className = "empty"; d.textContent = "まだ投稿がありません"; box.append(d); }
  news.forEach((n) => {
    const post = document.createElement("article"); post.className = "post";
    const img = document.createElement("img"); img.className = "avatar";
    img.src = "https://unavatar.io/twitter/sorapiyochan"; img.alt = "";
    const main = document.createElement("div"); main.className = "post-main";
    const head = document.createElement("div"); head.className = "post-head";
    const name = document.createElement("span"); name.className = "post-name"; name.textContent = "天舞宙";
    const date = document.createElement("span"); date.className = "post-date"; date.textContent = n.date || "";
    const dots = document.createElement("button"); dots.type = "button"; dots.className = "icon-btn dots";
    dots.textContent = "…"; dots.setAttribute("aria-label", "メニュー");
    dots.onclick = () => {
      const was = post.querySelector(".menu"); closeMenus(); if (was) return;
      const menu = document.createElement("div"); menu.className = "menu";
      const edit = document.createElement("button"); edit.type = "button"; edit.textContent = "編集";
      edit.onclick = () => { closeMenus(); openCompose(n); };
      const del = document.createElement("button"); del.type = "button"; del.className = "danger"; del.textContent = "削除";
      del.onclick = async () => {
        closeMenus();
        if (!confirm("この投稿を削除しますか？")) return;
        profile.news = (profile.news || []).filter((x) => x !== n);
        if (await saveAll()) renderTimeline();
        else { $("saveMsg").textContent = "削除できませんでした。ログインし直してください。"; }
      };
      menu.append(edit, del); post.append(menu);
    };
    head.append(name, date, dots);
    const title = document.createElement("div"); title.className = "post-title"; richInto(title, n.title || "");
    main.append(head, title);
    if (n.body) { const body = document.createElement("div"); body.className = "post-body"; richInto(body, n.body); main.append(body); }
    post.append(img, main); box.append(post);
  });
  $("pName").value = profile.name || "";
  $("pReading").value = profile.reading || "";
  $("pAge").value = profile.age || "";
  $("pGender").value = profile.gender || "";
  $("pDetails").value = profile.details || "";
  $("hitokoto").value = profile.hitokoto || "";
  $("likes").value = (profile.likes || []).join(NL);
  $("dislikes").value = (profile.dislikes || []).join(NL);
}
function todayStr() {
  const t = new Date(), pad = (x) => String(x).padStart(2, "0");
  return t.getFullYear() + "-" + pad(t.getMonth() + 1) + "-" + pad(t.getDate());
}
function openCompose(n) {
  editingId = n ? (n.id || null) : null;
  $("cTitle").value = n ? (n.title || "") : "";
  $("cBody").value = n ? (n.body || "") : "";
  $("cDate").value = n && n.date ? n.date.replaceAll(".", "-").slice(0, 10) : todayStr();
  $("composeSave").textContent = n ? "保存する" : "ポストする";
  $("composeMsg").textContent = "";
  $("composeView").hidden = false;
  setTimeout(() => $(n ? "cBody" : "cTitle").focus(), 50);
}
$("newPost").onclick = () => openCompose(null);
$("composeClose").onclick = () => { $("composeView").hidden = true; };
$("composeSave").onclick = async () => {
  const title = $("cTitle").value.trim(), body = $("cBody").value.trim();
  if (!title && !body) { $("composeMsg").textContent = "タイトルか本文を書いてね。"; return; }
  const post = { id: editingId || ("n" + Date.now()),
    date: ($("cDate").value || todayStr()).replaceAll("-", "."), title, body };
  const news = profile.news || [];
  const idx = editingId ? news.findIndex((x) => x.id === editingId) : -1;
  if (idx >= 0) news[idx] = post; else news.unshift(post);
  profile.news = news;
  $("composeSave").disabled = true;
  const ok = await saveAll();
  $("composeSave").disabled = false;
  if (!ok) { $("composeMsg").textContent = "保存できませんでした。ログインし直してください。"; return; }
  $("composeView").hidden = true; renderTimeline();
};
function wrapSelection(before, after, placeholder) {
  const el = lastField || $("cBody");
  const a = el.selectionStart ?? el.value.length, b = el.selectionEnd ?? a;
  const sel = el.value.slice(a, b) || placeholder;
  el.value = el.value.slice(0, a) + before + sel + after + el.value.slice(b);
  el.focus(); el.setSelectionRange(a + before.length, a + before.length + sel.length);
}
$("boldBtn").onclick = () => wrapSelection("**", "**", "太字");
$("linkBtn").onclick = () => {
  const url = prompt("リンク先URL", "https://"); if (!url) return;
  wrapSelection("[", "](" + url + ")", "リンク");
};
$("logout").onclick = () => { location.href = "/"; };
$("saveProfile").onclick = async () => {
  $("saveMsg").textContent = "保存中…";
  $("saveMsg").textContent = (await saveAll()) ? "保存しました。" : "保存できませんでした。ログインし直してください。";
  renderTimeline();
};
renderTimeline();
</script>
</main></body></html>`;
}


function checkBasicAuth(request, env) {
  const header = request.headers.get("authorization") || "";
  if (!header.startsWith("Basic ") || !env.ADMIN_PASSWORD) return false;
  try {
    const [user, pass] = atob(header.slice(6)).split(/:(.*)/s).slice(0, 2);
    return user === (env.ADMIN_USER || "admin") && pass === env.ADMIN_PASSWORD;
  } catch (_) { return false; }
}
const richHtml = (text) => esc(text || "")
  .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
  .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
    '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
function newsPage(profile) {
  const posts = (profile.news || []).map((n) => `
    <article class="post">
      <img class="avatar" src="https://unavatar.io/twitter/sorapiyochan" alt="">
      <div class="main">
        <div class="head"><span class="name">${esc(profile.name || "天舞宙")}</span>
        <span class="date">${esc(n.date || "")}</span></div>
        <div class="title">${richHtml(n.title)}</div>
        ${n.body ? `<div class="body">${richHtml(n.body)}</div>` : ""}
      </div>
    </article>`).join("");
  return `<!doctype html>
<html lang="ja" class="dark" style="color-scheme:dark"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>お知らせ | ${esc(profile.name || "天舞宙")}</title>
<style>
  *{box-sizing:border-box;-webkit-user-select:none;user-select:none}
  body{margin:0;color:#eef2ff;background:linear-gradient(160deg,#060b1a,#0a1230 55%,#060b1a);min-height:100vh;
  font-family:system-ui,-apple-system,"Hiragino Sans",sans-serif}
  main{position:relative;z-index:1;max-width:640px;margin:0 auto;padding-bottom:80px;
  background:rgba(6,11,26,.45);min-height:100vh}
  .bg-video{position:fixed;inset:0;width:100%;height:100%;object-fit:cover;z-index:0;pointer-events:none}
  .bg-shade{position:fixed;inset:0;z-index:0;pointer-events:none;
  background:linear-gradient(180deg,rgba(6,11,26,.45),rgba(6,11,26,.78))}
  .topbar{position:sticky;top:0;display:flex;align-items:center;gap:12px;padding:14px 16px;
  background:rgba(6,11,26,.82);backdrop-filter:blur(14px);border-bottom:1px solid rgba(160,190,255,.14)}
  .topbar a{color:#eef2ff;text-decoration:none;font-size:20px;width:40px;height:40px;display:grid;place-items:center}
  .post{display:flex;gap:12px;padding:16px;border-bottom:1px solid rgba(160,190,255,.12)}
  .avatar{width:44px;height:44px;border-radius:50%;flex:none;object-fit:cover;background:#16264f}
  .main{flex:1;min-width:0}
  .head{display:flex;gap:8px;align-items:baseline}
  .name{font-weight:700}.date{color:#8ea3cc;font-size:13px}
  .title{margin-top:3px;font-size:16px;line-height:1.55;overflow-wrap:anywhere}
  .body{margin-top:5px;color:#d7e2fb;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere}
  a{color:#8ab4ff}
  .empty{padding:44px 16px;text-align:center;color:#8ea3cc}
</style></head><body>
<video class="bg-video" src="https://cdn-nekobox.cc.cd/files/shibuya-h264.mp4" autoplay muted loop playsinline webkit-playsinline preload="auto"></video>
<div class="bg-shade"></div>
<main>
  <div class="topbar"><a href="/" aria-label="戻る">←</a><strong>お知らせ</strong></div>
  ${posts || '<div class="empty">まだ投稿がありません</div>'}
</main></body></html>`;
}

export default {
  async fetch(request, env) {
    const url0 = new URL(request.url);
    if (url0.pathname === "/api/verify-necaptcha" && request.method === "POST") {
      const { token } = await request.json().catch(() => ({}));
      if (!env.NECAPTCHA_SECRET) return new Response("secret not set", { status: 500 });
      const r = await fetch("https://secure.nekobox.jp/api/verify", {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ site: "sorapiyo", secret: env.NECAPTCHA_SECRET, token }),
      });
      const ok = (await r.json().catch(() => ({}))).ok;
      if (!ok) return new Response("認証してください", { status: 403 });
      return new Response("ok", { headers: { "set-cookie": "necaptcha_ok=1; Path=/; Max-Age=3600; SameSite=Lax" } });
    }
    const url = new URL(request.url);
    let profile = FALLBACK;
    try {
      const raw = env.PROFILE_KV ? await env.PROFILE_KV?.get("profile") : null;
      if (raw) profile = { ...FALLBACK, ...JSON.parse(raw) };
    } catch (_) { /* fall back silently */ }

    if (url.pathname === "/news") {
      return new Response(newsPage(profile), {
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=60" },
      });
    }
    if (url.pathname === "/admin") {
      if (!checkBasicAuth(request, env)) {
        const realm = "admin-" + Date.now().toString(36);
        return new Response("Authentication required", {
          status: 401,
          headers: { "www-authenticate": `Basic realm="${realm}", charset="UTF-8"`,
            "cache-control": "no-store" },
        });
      }
      return new Response(adminPage(await signToken(env), profile), {
        headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
      });
    }
    if (url.pathname === "/api/admin/login" && request.method === "POST") {
      let data = {};
      try { data = await request.json(); } catch (_) {}
      const ok = !!env.ADMIN_PASSWORD &&
        data.user === (env.ADMIN_USER || "admin") && data.pass === env.ADMIN_PASSWORD;
      if (!ok) return Response.json({ error: "unauthorized" }, { status: 401 });
      return Response.json({ token: await signToken(env), profile },
        { headers: { "cache-control": "no-store" } });
    }
    if (url.pathname === "/api/admin/save" && request.method === "POST") {
      const token = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
      if (!checkBasicAuth(request, env) && !(await verifyToken(env, token))) {
        return Response.json({ error: "unauthorized" }, { status: 401 });
      }
      let data = {};
      try { data = await request.json(); } catch (_) {}
      profile = { ...profile,
        name: String(data.name || profile.name || "").trim().slice(0, 60),
        reading: String(data.reading || "").trim().slice(0, 60),
        age: String(data.age || "").trim().slice(0, 60),
        gender: String(data.gender || "").trim().slice(0, 60),
        details: String(data.details || "").trim().slice(0, 2000),
        hitokoto: String(data.hitokoto || "").trim().slice(0, 200),
        likes: cleanList(data.likes),
        dislikes: cleanList(data.dislikes),
        news: cleanNews(data.news),
      };
      await env.PROFILE_KV?.put("profile", JSON.stringify(profile));
      return Response.json({ profile }, { headers: { "cache-control": "no-store" } });
    }
    if (url.pathname === "/api/profile") {
      return Response.json(profile, {
        headers: { "cache-control": "public, max-age=60" },
      });
    }
    if (url.pathname === "/" || url.pathname === "/index.html") {
      if (request.method === "POST") {
        return Response.redirect(url.origin + "/", 303);
      }
      if (env.ASSETS) return env.ASSETS.fetch(request);
      return new Response(render(profile), {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "public, max-age=60",
        },
      });
    }
    return new Response("Not found", { status: 404 });
  },
};

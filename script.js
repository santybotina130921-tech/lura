(function () {
var $ = function (i) { return document.getElementById(i); };
var RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
var KEY = "laura-adviento-2026", seen = [], cur = 0, now = new Date();
try { seen = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
var grid = $("grid"), dlg = $("dlg");

function unlocked(n) {
  if (DESBLOQUEAR_TODO || location.hash === "#probar") return true;
  var y = now.getFullYear(), m = now.getMonth();
  if (y > 2026) return true;
  if (y < 2026 || m < 11) return false;
  return now.getDate() >= n;
}
function toast(t) {
  var o = $("toast"); o.textContent = t; o.classList.add("on");
  clearTimeout(toast.t); toast.t = setTimeout(function () { o.classList.remove("on"); }, 3200);
}

/* ---- cielo ---- */
var sky = $("sky"), g = sky.getContext("2d"), SW, SH, S = [], px = 0, py = 0, sh = [];
function size() {
  SW = sky.width = innerWidth; SH = sky.height = innerHeight; S = [];
  for (var i = 0; i < 300; i++) S.push({ x: Math.random() * SW, y: Math.random() * SH, z: .3 + Math.random() * 1.2, t: Math.random() * 6 });
}
function meteor() { sh.push({ x: Math.random() * SW * .7, y: Math.random() * SH * .35, vx: 9, vy: 4.5, l: 45 }); }
function frame() {
  g.clearRect(0, 0, SW, SH);
  S.forEach(function (s) {
    s.t += .03;
    g.globalAlpha = .45 + .45 * Math.sin(s.t);
    g.fillStyle = s.z > 1 ? "#ffe9a8" : "#fff";
    var x = (s.x - px * s.z * 24 + SW) % SW, y = (s.y - py * s.z * 24 + SH) % SH;
    g.beginPath(); g.arc(x, y, s.z * .9, 0, 6.3); g.fill();
    if (s.z > 1.35) { g.strokeStyle = g.fillStyle; g.lineWidth = 1; g.beginPath(); g.moveTo(x - 6, y); g.lineTo(x + 6, y); g.moveTo(x, y - 6); g.lineTo(x, y + 6); g.stroke(); }
  });
  sh = sh.filter(function (m) {
    m.x += m.vx; m.y += m.vy; m.l--;
    g.globalAlpha = Math.max(m.l / 40, 0); g.strokeStyle = "#fff"; g.lineWidth = 2;
    g.beginPath(); g.moveTo(m.x, m.y); g.lineTo(m.x - m.vx * 7, m.y - m.vy * 7); g.stroke();
    return m.l > 0;
  });
  if (!RM) requestAnimationFrame(frame);
}
size(); addEventListener("resize", size);
addEventListener("pointermove", function (e) { px = e.clientX / SW - .5; py = e.clientY / SH - .5; });
frame();
if (!RM) setInterval(function () { if (!document.hidden) meteor(); }, 5000);

/* ---- progreso y constelación ---- */
function pt(i) {
  var t = i / 24 * 6.2832, s = Math.sin(t);
  return [150 + 128 * s * s * s, 110 - 7.5 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))];
}
function constel() {
  var h = "", i, a, b, on = function (n) { return seen.indexOf(n) > -1; };
  for (i = 0; i < 24; i++) {
    a = pt(i); b = pt((i + 1) % 24);
    h += '<line class="ln' + (on(i + 1) && on(((i + 1) % 24) + 1) ? " on" : "") + '" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/>';
  }
  for (i = 0; i < 24; i++) {
    a = pt(i);
    h += '<circle class="st' + (on(i + 1) ? " on" : "") + '" cx="' + a[0] + '" cy="' + a[1] + '" r="5.5"><title>Día ' + (i + 1) + '</title></circle>';
  }
  $("con").innerHTML = h;
  $("bar").style.width = seen.length / 24 * 100 + "%";
  $("pt").textContent = "⭐ " + seen.length + " de 24 estrellas encontradas";
  $("cmsg").textContent = seen.length === 24 ? "¡Constelación completa! Brillas como cada una de estas estrellas. 💜" : "";
}

/* ---- casillas ---- */
function draw() {
  grid.innerHTML = "";
  D.forEach(function (it, i) {
    var n = i + 1, ok = unlocked(n), sn = seen.indexOf(n) > -1, b = document.createElement("button");
    b.type = "button"; b.style.setProperty("--c", CAT[it[0]].c);
    b.className = "pl" + (ok ? "" : " locked") + (!DESBLOQUEAR_TODO && now.getFullYear() === 2026 && now.getMonth() === 11 && now.getDate() === n ? " today" : "");
    b.setAttribute("aria-label", "Casilla del " + n + " de diciembre" + (ok ? "" : ", aún bloqueada"));
    b.innerHTML = sn ? '<span>' + it[1] + '</span><small>' + n + '</small>' : '<span>' + n + '</span>' + (ok ? "" : "<small>🔒</small>");
    b.onclick = function () {
      if (!ok) { b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); $("msg").textContent = "Todavía no, este planeta se abre el " + n + " de diciembre. 🌙"; return; }
      $("msg").textContent = "";
      if (RM) show(n); else { b.classList.add("zoom"); setTimeout(function () { show(n); }, 230); }
    };
    grid.appendChild(b);
  });
  constel();
}

function confetti() {
  if (RM) return;
  var L = document.createElement("div"), E = ["💜", "✨", "⭐", "💫", "🪐", "❄️"];
  L.className = "conf";
  for (var i = 0; i < 20; i++) {
    var s = document.createElement("span"), a = Math.random() * 6.28, d = 90 + Math.random() * 160;
    s.textContent = E[i % 6];
    s.style.setProperty("--dx", Math.cos(a) * d + "px"); s.style.setProperty("--dy", Math.sin(a) * d - 40 + "px"); s.style.setProperty("--r", Math.random() * 360 - 180 + "deg");
    L.appendChild(s);
  }
  dlg.appendChild(L); setTimeout(function () { L.remove(); }, 1500);
}

function show(n) {
  var it = D[n - 1], im = $("di"); cur = n;
  dlg.style.setProperty("--c", CAT[it[0]].c);
  $("dtag").textContent = CAT[it[0]].l;
  im.hidden = true; im.onload = function () { im.hidden = false; }; im.onerror = function () { im.hidden = true; };
  im.src = "img/" + (IMG[n] || "dia-" + n + ".jpg");
  var e = $("de"); e.textContent = it[1]; e.style.animation = "none"; void e.offsetWidth; e.style.animation = "";
  $("dd").textContent = "Diciembre " + n; $("dt").textContent = it[2]; $("dp").textContent = it[3];
  $("dprev").disabled = n <= 1; $("dnext").disabled = n >= 24 || !unlocked(n + 1);
  if (!dlg.open) dlg.showModal();
  setTimeout(confetti, 280);
  if (seen.indexOf(n) < 0) { seen.push(n); try { localStorage.setItem(KEY, JSON.stringify(seen)); } catch (er) {} }
  draw();
}

$("dc").onclick = function () { dlg.close(); };
$("dprev").onclick = function () { if (cur > 1) show(cur - 1); };
$("dnext").onclick = function () { if (cur < 24 && unlocked(cur + 1)) show(cur + 1); };
dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") $("dnext").click(); if (e.key === "ArrowLeft") $("dprev").click(); });

$("wish").onclick = function () { if (!RM) meteor(); toast(W[Math.floor(Math.random() * W.length)]); };
$("port").onclick = function () {
  var p = $("port"); p.classList.remove("bump"); void p.offsetWidth; p.classList.add("bump");
  if (!RM) meteor(); toast("¡Hola, Lau! Snoopy te manda un abrazo 🐶");
};
$("hint").textContent = DESBLOQUEAR_TODO ? "Vista previa: todas las casillas están abiertas." : "Cada planeta se abre en su fecha. Toca el de hoy.";
if (DESBLOQUEAR_TODO) {
  $("reset").hidden = false;
  $("reset").onclick = function () { seen = []; try { localStorage.removeItem(KEY); } catch (e) {} draw(); };
}
draw();
})();

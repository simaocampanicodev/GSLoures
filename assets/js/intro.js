/* =========================================================
   GS LOURES · intro: o emblema monta-se (só na 1.ª visita da sessão, < 1,5 s)
   Corre sem defer para a página não "piscar" antes da intro.
   Para desligar: apaga o bloco <div class="intro"> e esta linha no index.html.
   ========================================================= */
(() => {
  "use strict";
  const el = document.getElementById("intro");
  if (!el) return;
  let seen = false;
  try { seen = sessionStorage.getItem("gsl-intro") === "1"; } catch {}
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (seen || reduce) { el.remove(); return; }

  const root = document.documentElement;
  root.classList.add("has-intro");
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    try { sessionStorage.setItem("gsl-intro", "1"); } catch {}
    el.classList.add("is-out");
    root.classList.remove("has-intro");
    window.__lenis?.start();
    dispatchEvent(new Event("intro:done"));
    setTimeout(() => el.remove(), 1000);
  };
  setTimeout(finish, 1350);
  el.addEventListener("click", finish);
  addEventListener("keydown", finish, { once: true });
})();

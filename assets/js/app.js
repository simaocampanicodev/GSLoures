/* =========================================================
   GS LOURES · interface (cabeçalho, menu, carrinho, loja, páginas)
   Sem pagamentos: o carrinho termina num pedido de reserva por email
   para a secretaria do clube, que confirma preço e disponibilidade.
   ========================================================= */
(() => {
  "use strict";
  const D = window.GSL;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = document.body.dataset.page || "";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const DAYS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  const parseD = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const fmtD = (s) => { const d = parseD(s); return `${d.getDate()} ${MONTHS[d.getMonth()]}`; };
  const fmtDay = (s) => DAYS[parseD(s).getDay()];
  const isUs = (t) => t === "GS Loures";

  const ICON = {
    arrow: '<svg class="arrow" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>',
    info: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
  };
  const NAV = [["index.html", "Início"], ["loja.html", "Loja"], ["plantel.html", "Plantel"], ["jogos.html", "Jogos"], ["clube.html", "Clube"], ["estadio.html", "Estádio"], ["parceiros.html", "Parceiros"]];
  const here = location.pathname.split("/").pop() || "index.html";
  const cur = (h) => (h === here || (here === "produto.html" && h === "loja.html") ? ' aria-current="page"' : "");

  /* ---------- cabeçalho, menu, rodapé, carrinho, modal ---------- */
  const chrome = () => {
    document.body.insertAdjacentHTML("afterbegin", `
<a class="skip" href="#main">Saltar para o conteúdo</a>
<header class="header" id="header">
  <a class="wordmark" href="index.html" aria-label="GS Loures, página inicial"><span>Grupo Sportivo de</span><b><i>Loures</i></b></a>
  <a class="crest-link" href="index.html" tabindex="-1" aria-hidden="true"><img src="assets/img/emblema.svg" alt="" width="40" height="58"></a>
  <div class="header-actions">
    <nav class="nav" aria-label="Principal">${NAV.slice(1).map(([h, t]) => `<a href="${h}"${cur(h)}>${t}</a>`).join("")}</nav>
    <button class="shop-btn" id="cartBtn" aria-label="Abrir o carrinho">${ICON.bag}<span class="shop-txt">Carrinho</span><span class="cart-count" id="cartCount">0</span></button>
    <button class="menu-btn" id="menuBtn" aria-label="Abrir o menu" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span></button>
  </div>
</header>
<div class="menu is-dark" id="mobileMenu" role="dialog" aria-modal="true" aria-label="Menu">
  <button class="icon-btn close" id="menuClose" aria-label="Fechar o menu">${ICON.close}</button>
  <nav class="menu-links">${NAV.map(([h, t], i) => `<a href="${h}"${cur(h)}><small>0${i + 1}</small>${t}</a>`).join("")}</nav>
  <div class="menu-side">
    <img src="${D.PHOTOS.seniores}" alt="Equipa sénior do GS Loures" loading="lazy">
    <div>
      <p class="note">${esc(D.CLUB.email)} · ${esc(D.CLUB.phone)}<br>${esc(D.CLUB.address)}</p>
      <div class="socials" style="justify-content:flex-end"><a class="btn btn--y" href="socio.html" style="margin-right:auto">Faz-te sócio</a><a class="social" href="${D.CLUB.facebook}" target="_blank" rel="noopener" aria-label="Facebook do GS Loures">${ICON.fb}</a></div>
    </div>
  </div>
</div>`);

    document.body.insertAdjacentHTML("beforeend", `
<footer class="footer is-dark">
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand">
        <img src="assets/img/emblema.svg" alt="Emblema do GS Loures" width="58" height="85">
        <p class="note">Clube de futebol e andebol de Loures, fundado a ${esc(D.CLUB.founded)}. ${esc(D.CLUB.motto)}.</p>
      </div>
      <ul class="footer-nav">${NAV.slice(1).map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul>
      <div class="footer-contact">
        <a href="mailto:${D.CLUB.email}">${esc(D.CLUB.email)}</a>
        <a href="tel:${D.CLUB.phoneHref}">${esc(D.CLUB.phone)}</a>
        <span class="note">${esc(D.CLUB.address)}</span>
        <div class="socials"><a class="social" href="${D.CLUB.facebook}" target="_blank" rel="noopener" aria-label="Facebook do GS Loures">${ICON.fb}</a><a class="social" href="mailto:${D.CLUB.email}" aria-label="Enviar email ao clube">${ICON.mail}</a><a class="social" href="tel:${D.CLUB.phoneHref}" aria-label="Ligar para a secretaria">${ICON.phone}</a></div>
      </div>
    </div>
    <p class="footer-mega" aria-hidden="true">GS <span>Loures</span></p>
    <div class="footer-bottom">
      <span>© 2026 ${esc(D.CLUB.name)} · Desde 1913</span>
      <span>Dados desportivos: ogol e zerozero, atualizados a ${D.UPDATED}</span>
    </div>
  </div>
</footer>
<div class="overlay" id="overlay"></div>
<aside class="drawer" id="drawer" aria-label="Carrinho" aria-hidden="true">
  <div class="drawer-head"><h3 id="drawerTitle">Carrinho</h3><button class="icon-btn" id="drawerClose" aria-label="Fechar o carrinho">${ICON.close}</button></div>
  <div class="drawer-body" id="drawerBody"></div>
  <div class="drawer-foot" id="drawerFoot"></div>
</aside>
<div class="modal" id="modal" aria-hidden="true"><div class="modal-box" id="modalBox" role="dialog" aria-modal="true" aria-label="Pedido rápido"></div></div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>`);
  };

  /* ---------- carrinho (fica neste browser) ---------- */
  const KEY = "gsl-cart";
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { cart = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} };
  const product = (id) => D.PRODUCTS.find((p) => p.id === id);
  const count = () => cart.reduce((n, i) => n + i.qty, 0);
  const updateCount = (bump) => {
    const el = $("#cartCount"); if (!el) return;
    el.textContent = count(); el.classList.toggle("on", count() > 0);
    if (bump) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
  };
  const addToCart = (id, size, name = "", num = "", qty = 1) => {
    const k = [id, size, name, num].join("|");
    const it = cart.find((i) => i.k === k);
    if (it) it.qty += qty; else cart.push({ k, id, size, name, num, qty });
    save(); updateCount(true); renderDrawer();
    const p = product(id);
    toast(`<img src="${p.img[0]}" alt=""><span>${esc(p.name)} adicionada</span><button type="button" data-open-cart>Ver carrinho</button>`);
  };

  const toast = (html) => {
    const t = $("#toast"); t.innerHTML = html; t.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 3800);
  };

  let step = "cart";
  const renderDrawer = () => {
    const body = $("#drawerBody"), foot = $("#drawerFoot"), title = $("#drawerTitle");
    if (!body) return;
    $("#drawer").dataset.step = step;
    if (!cart.length && step !== "sent") step = "cart";
    if (step === "cart") {
      title.textContent = `Carrinho (${count()})`;
      if (!cart.length) {
        body.innerHTML = `<div class="empty"><p class="display">Ainda vazio</p><p>Escolhe a camisola principal ou a alternativa de 26/27.</p><p class="note"><a class="tlink" href="loja.html"><span>Ir para a loja</span>${ICON.arrow}</a></p></div>`;
        foot.innerHTML = ""; return;
      }
      body.innerHTML = cart.map((i) => {
        const p = product(i.id);
        const perso = i.name || i.num ? ` · ${esc(i.name || "")}${i.num ? " " + esc(i.num) : ""}` : "";
        return `<div class="line-item"><img src="${p.img[0]}" alt=""><div><h4>${esc(p.name)}</h4><p class="opts">Tamanho ${esc(i.size)}${perso}</p><button class="rm" data-rm="${esc(i.k)}">Remover</button></div>
        <div class="line-end"><span class="price">${D.PRICE_LABEL}</span><div class="qty"><button data-dec="${esc(i.k)}" aria-label="Menos uma">−</button><span>${i.qty}</span><button data-inc="${esc(i.k)}" aria-label="Mais uma">+</button></div></div></div>`;
      }).join("");
      foot.innerHTML = `<div class="row total"><span>Total</span><span class="price">${D.PRICE_LABEL}</span></div>
        <p class="note">Não há pagamento online. Envias o pedido e a secretaria do clube confirma preço, tamanhos e levantamento.</p>
        <button class="btn btn--y btn--block" id="toCheckout">Pedir reserva ${ICON.arrow}</button>`;
    } else if (step === "checkout") {
      title.textContent = "Pedido de reserva";
      body.innerHTML = `<form class="checkout form-stack" id="checkoutForm" novalidate>
        <button type="button" class="back" id="backCart">← Voltar ao carrinho</button>
        <div class="field"><label for="cName">Nome</label><input id="cName" name="nome" autocomplete="name" required></div>
        <div class="field"><label for="cMail">Email</label><input id="cMail" name="email" type="email" autocomplete="email" required></div>
        <div class="field"><label for="cTel">Telemóvel</label><input id="cTel" name="tel" type="tel" autocomplete="tel"></div>
        <div class="field"><label for="cHow">Como queres receber</label><select id="cHow" name="entrega"><option>Levantar na secretaria do clube</option><option>Levantar num jogo em casa (Campo Conde Mendia)</option><option>Combinar envio por correio</option></select></div>
        <div class="field"><label for="cNote">Notas (opcional)</label><textarea id="cNote" name="notas" placeholder="Tamanhos de criança, sócio, outra informação"></textarea></div>
        <label class="consent"><input type="checkbox" id="cOk" required> <span>Aceito que o clube use estes dados só para responder a este pedido.</span></label>
      </form>`;
      foot.innerHTML = `<p class="note">Ao enviar, abre o teu programa de email com o pedido pronto para ${esc(D.CLUB.email)}.</p><button class="btn btn--y btn--block" id="sendOrder">Enviar pedido ${ICON.arrow}</button>`;
    } else {
      title.textContent = "Pedido pronto";
      body.innerHTML = `<div class="empty"><p class="display">Obrigado!</p><p>Se o email não abriu, envia o pedido para <a class="tlink" href="mailto:${D.CLUB.email}"><span>${esc(D.CLUB.email)}</span></a> ou liga para ${esc(D.CLUB.phone)}.</p><p class="note">O clube responde com o preço e a disponibilidade.</p></div>`;
      foot.innerHTML = `<button class="btn btn--block" id="clearCart">Esvaziar o carrinho</button>`;
    }
  };

  const sendOrder = () => {
    const f = $("#checkoutForm");
    const name = $("#cName"), mail = $("#cMail"), ok = $("#cOk");
    let bad = false;
    [name, mail].forEach((i) => { const v = i.value.trim() && (i.type !== "email" || /.+@.+\..+/.test(i.value)); i.setAttribute("aria-invalid", v ? "false" : "true"); if (!v) bad = true; });
    if (!ok.checked) { ok.closest(".consent").classList.add("shake"); setTimeout(() => ok.closest(".consent").classList.remove("shake"), 400); bad = true; }
    if (bad) return;
    const lines = cart.map((i) => `- ${i.qty} x ${product(i.id).name}, tamanho ${i.size}${i.name || i.num ? `, personalização: ${i.name} ${i.num}` : ""}`).join("\n");
    const bodyTxt = `Olá! Gostava de reservar:\n\n${lines}\n\nNome: ${name.value}\nEmail: ${mail.value}\nTelemóvel: ${$("#cTel").value}\nEntrega: ${$("#cHow").value}\nNotas: ${$("#cNote").value}\n\nObrigado.`;
    location.href = `mailto:${D.CLUB.email}?subject=${encodeURIComponent("Pedido de reserva de camisolas 26/27")}&body=${encodeURIComponent(bodyTxt)}`;
    step = "sent"; renderDrawer(); void f;
  };

  /* ---------- abrir / fechar painéis ---------- */
  let lastFocus = null;
  const lockScroll = (on) => { if (window.__lenis) on ? window.__lenis.stop() : window.__lenis.start(); document.documentElement.style.overflow = on ? "hidden" : ""; };
  const openDrawer = () => { lastFocus = document.activeElement; $("#toast").classList.remove("show"); step = cart.length ? step === "sent" ? "sent" : "cart" : "cart"; renderDrawer(); $("#drawer").classList.add("open"); $("#drawer").setAttribute("aria-hidden", "false"); $("#overlay").classList.add("open"); lockScroll(true); setTimeout(() => $("#drawerClose").focus(), 50); };
  const closeDrawer = () => { $("#drawer").classList.remove("open"); $("#drawer").setAttribute("aria-hidden", "true"); if (!$("#modal").classList.contains("open")) $("#overlay").classList.remove("open"); lockScroll(false); lastFocus?.focus?.(); };
  const openMenu = () => { lastFocus = document.activeElement; $("#mobileMenu").classList.add("open"); $("#menuBtn").setAttribute("aria-expanded", "true"); lockScroll(true); setTimeout(() => $("#menuClose").focus(), 60); };
  const closeMenu = () => { $("#mobileMenu").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false"); lockScroll(false); lastFocus?.focus?.(); };
  const closeModal = () => { $("#modal").classList.remove("open"); $("#modal").setAttribute("aria-hidden", "true"); $("#overlay").classList.remove("open"); lockScroll(false); lastFocus?.focus?.(); };

  /* ---------- formulário de compra (modal e página de produto) ---------- */
  const buyForm = (p, opts = {}) => `
    <form class="buy-form" data-buy="${p.id}" novalidate>
      <fieldset class="opt-group" data-req="size"><legend class="opt-label">Tamanho <em>Escolhe o tamanho</em></legend>
        <div class="opts">${p.sizes.map((s) => `<label class="opt"><input type="radio" name="size" value="${s}"><span>${s}</span></label>`).join("")}</div>
      </fieldset>
      ${p.perso ? `<div class="opt-group"><span class="opt-label">Personalização <em>opcional, sujeita a confirmação</em></span>
        <div class="perso"><div class="field"><label class="sr" for="pn-${p.id}${opts.sfx || ""}">Nome nas costas</label><input id="pn-${p.id}${opts.sfx || ""}" name="pname" maxlength="12" placeholder="Nome nas costas" value="${esc(opts.name || "")}"></div>
        <div class="field"><label class="sr" for="pd-${p.id}${opts.sfx || ""}">Número</label><input id="pd-${p.id}${opts.sfx || ""}" name="pnum" inputmode="numeric" maxlength="2" placeholder="N.º" value="${esc(opts.num || "")}"></div></div></div>` : ""}
      <div class="buy-row"><div class="qty qty--lg"><button type="button" data-q="-1" aria-label="Menos uma">−</button><span data-qv>1</span><button type="button" data-q="1" aria-label="Mais uma">+</button></div>
      <button class="btn btn--y" type="submit">Adicionar ao carrinho</button></div>
    </form>`;

  const openQuick = (id) => {
    const p = product(id); if (!p) return;
    lastFocus = document.activeElement;
    $("#modalBox").innerHTML = `<button class="icon-btn modal-close" data-close-modal aria-label="Fechar">${ICON.close}</button>
      <div class="quick"><div class="quick-media"><img src="${p.img[0]}" alt="${esc(p.name)}"></div>
      <div class="quick-body"><div><div class="pdp-tags">${p.tags.map((t, i) => `<span class="tag ${i ? "" : "tag--y"}">${t}</span>`).join("")}</div>
      <h2 class="display h3">${esc(p.name)}</h2><p class="pdp-price">${D.PRICE_LABEL}</p></div>
      ${buyForm(p, { sfx: "-q" })}
      <a class="tlink" href="produto.html?id=${p.id}"><span>Ver todos os detalhes</span>${ICON.arrow}</a></div></div>`;
    $("#modal").classList.add("open"); $("#modal").setAttribute("aria-hidden", "false"); $("#overlay").classList.add("open"); lockScroll(true);
    setTimeout(() => $(".modal-close").focus(), 60);
  };

  const handleBuy = (form) => {
    const size = form.querySelector('input[name="size"]:checked');
    const grp = form.querySelector('[data-req="size"]');
    if (!size) { grp.classList.add("invalid", "shake"); setTimeout(() => grp.classList.remove("shake"), 400); return; }
    grp.classList.remove("invalid");
    const qty = Number(form.querySelector("[data-qv]").textContent) || 1;
    const name = (form.pname?.value || "").trim().toUpperCase();
    const num = (form.pnum?.value || "").replace(/\D/g, "");
    addToCart(form.dataset.buy, size.value, name, num, qty);
    if (form.closest(".modal")) closeModal();
  };

  /* ---------- camisola desenhada em SVG (frente e costas) ----------
     Redesenhada a partir das fotografias do clube: bipartida preta e amarela, ou roxa com riscas douradas.
     Os detalhes (selo 113, Playoff, emblema, patrocinadores da manga) seguem as imagens oficiais. */
  let shirtN = 0;
  const SHIRT_FRONT = "M150 30L98 48L16 120L56 172L92 146V398Q92 408 102 408H298Q308 408 308 398V146L344 172L384 120L302 48L250 30Q200 70 150 30Z";
  const SHIRT_BACK = "M150 30L98 48L16 120L56 172L92 146V398Q92 408 102 408H298Q308 408 308 398V146L344 172L384 120L302 48L250 30Q200 46 150 30Z";
  const kindOf = (p) => (p.id.startsWith("alternativa") ? "alternativa" : "principal");
  const shirt = (kind, view = "front", name = "", num = "") => {
    const id = `sh${++shirtN}`;
    const alt = kind === "alternativa";
    const front = view === "front";
    const gold = "#e3b23c", y = "#f7c51a", k = "#12131a";
    const ink = alt ? "#f3c74f" : y;
    const cuffL = alt ? gold : y, cuffR = alt ? gold : k;
    const rim = alt ? gold : y, band = alt ? "#4a2072" : k;
    const field = alt
      ? `<rect width="400" height="440" fill="#5b2a8c"/><path d="M128 0V440M172 0V440M228 0V440M272 0V440" stroke="${gold}" stroke-width="2.5"/>`
      : `<rect width="400" height="440" fill="${y}"/><path d="M0 0H200V152L208 160V440H0Z" fill="${k}"/>`;
    const mono = `<rect width="${alt ? 400 : 208}" height="440" fill="url(#${id}p)"/>`;
    const neck = front ? "M150 30Q200 70 250 30" : "M150 30Q200 46 250 30";
    const chest = front
      ? `<image href="assets/img/emblema.svg" x="250" y="90" width="38" height="56"/>
         <circle cx="186" cy="120" r="14" fill="${alt ? "#5b2a8c" : k}" stroke="${ink}" stroke-width="2.5"/><circle cx="186" cy="120" r="10.5" fill="none" stroke="${ink}" stroke-width="1"/>
         <text x="186" y="124" text-anchor="middle" font-size="10.5" font-weight="900" fill="${ink}">113</text>
         <text x="116" y="123" text-anchor="middle" font-size="10" font-weight="800" font-style="italic" fill="${ink}" letter-spacing=".4">PLAYOFF</text>`
      : "";
    const nm = (name || "").toUpperCase().slice(0, 12), nu = (num || "").slice(0, 2);
    const nmSize = nm.length > 9 ? 19 : 24;
    const backTxt = (fill) => `<text x="200" y="128" text-anchor="middle" font-size="${nmSize}" font-weight="900" letter-spacing="1" fill="${fill}">${esc(nm)}</text><text x="200" y="262" text-anchor="middle" font-size="118" font-weight="900" letter-spacing="-5" fill="${fill}">${esc(nu)}</text>`;
    const back = front ? "" : alt
      ? backTxt(ink)
      : `<g clip-path="url(#${id}L)">${backTxt(y)}</g><g clip-path="url(#${id}R)">${backTxt(k)}</g>`;
    const tag = front ? `<rect x="274" y="362" width="18" height="18" rx="2" fill="#6b4a2a"/><path d="M278 369h10M278 374h7" stroke="#d9b98a" stroke-width="1.2"/>` : `<rect x="186" y="38" width="28" height="8" rx="2" fill="#b9bcc9" opacity=".85"/>`;
    return `<svg class="shirt" viewBox="0 0 400 440" role="img" aria-label="${front ? "Frente" : "Costas"} da ${alt ? "camisola alternativa roxa" : "camisola principal bipartida"} 26/27">
      <defs>
        <clipPath id="${id}c"><path d="${front ? SHIRT_FRONT : SHIRT_BACK}"/></clipPath>
        <clipPath id="${id}L"><rect width="204" height="440"/></clipPath><clipPath id="${id}R"><rect x="204" width="196" height="440"/></clipPath>
        <pattern id="${id}p" width="120" height="133" patternUnits="userSpaceOnUse"><image href="assets/img/monograma-padrao-ouro.svg" width="120" height="133" opacity=".12"/></pattern>
        <linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".17" stop-color="#000" stop-opacity="0"/><stop offset=".42" stop-color="#fff" stop-opacity=".07"/><stop offset=".83" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient>
      </defs>
      ${front ? `<path d="M150 30Q200 8 250 30Q200 70 150 30Z" fill="${alt ? "#2c1448" : "#2b2e3d"}"/>` : ""}
      <g clip-path="url(#${id}c)">
        ${field}${mono}
        <path d="M16 120L56 172" stroke="${cuffL}" stroke-width="16"/><path d="M384 120L344 172" stroke="${cuffR}" stroke-width="16"/>
        <path d="M98 48L92 146M302 48L308 146" stroke="#000" stroke-opacity=".32" stroke-width="1.6" fill="none"/>
        <path d="M92 400H308" stroke="#000" stroke-opacity=".22" stroke-width="2"/>
        <rect width="400" height="440" fill="url(#${id}g)"/>
      </g>
      <path d="${neck}" fill="none" stroke="${rim}" stroke-width="13" stroke-linecap="round"/><path d="${neck}" fill="none" stroke="${band}" stroke-width="7" stroke-linecap="round"/>
      <g transform="translate(34 134) rotate(-48)"><rect width="10" height="14" rx="3" fill="#0a7a3c"/><rect y="7" width="10" height="7" rx="3" fill="#c1272d"/></g>
      <circle cx="362" cy="134" r="7" fill="#2fb6b0"/>
      ${chest}${back}${tag}
    </svg>`;
  };

  /* ---------- cartões ---------- */
  const card = (p) => `<article class="card">
    <div class="card-mwrap"><a class="card-media" href="produto.html?id=${p.id}" aria-label="${esc(p.name)}">
      <div class="card-tags">${p.tags.map((t, i) => `<span class="tag ${i ? "" : "tag--y"}">${t}</span>`).join("")}</div>
      <img src="${p.img[0]}" alt="${esc(p.name)}" loading="lazy">
      <div class="card-alt" aria-hidden="true">${shirt(kindOf(p), "front")}<span class="card-alt-tag">Desenho · frente</span></div>
    </a>
    <button class="card-quick" data-quick="${p.id}">Pedido rápido +</button></div>
    <div class="card-info"><div><a class="card-name" href="produto.html?id=${p.id}">${esc(p.name)}</a><div class="card-sub">${esc(p.cat)} · Playoff</div>
    <div class="swatches">${p.colors.map(([n, c]) => `<span class="swatch" title="${esc(n)}" style="background:${c}"></span>`).join("")}</div></div>
    <span class="price">${D.PRICE_LABEL}</span></div></article>`;

  const initials = (n) => n.split(" ").map((w) => w[0]).slice(0, 2).join("");
  const sing = { "Guarda-redes": "Guarda-redes", Defesas: "Defesa", Médios: "Médio", Avançados: "Avançado" };

  /* ---------- jogos ---------- */
  const resultFor = (f) => {
    if (!f.s) return null;
    const [h, a] = f.s.split("-").map(Number);
    const us = isUs(f.h) ? h : a, them = isUs(f.h) ? a : h;
    return us > them ? "v" : us < them ? "d" : "e";
  };
  const RES = { v: ["V", "Vitória"], e: ["E", "Empate"], d: ["D", "Derrota"] };
  const fxRow = (f) => {
    const r = resultFor(f);
    return `<div class="fx"><span class="d">${fmtDay(f.date)} ${fmtD(f.date)}<small>${f.s ? "terminado" : esc(f.time || "")}</small></span>
      <span class="h ${isUs(f.h) ? "us" : "them"}">${esc(f.h)}</span>
      <span class="sc ${f.s ? "" : "up"}">${f.s ? esc(f.s) : "vs"}${r ? `<span class="res res--${r}" title="${RES[r][1]}">${RES[r][0]}</span>` : ""}</span>
      <span class="a ${isUs(f.a) ? "us" : "them"}">${esc(f.a)}</span>
      <span class="comp">${f.comp === "Taça AF Lisboa" ? "Taça · 1.ª elim." : "Liga · " + esc(f.round)}</span></div>`;
  };
  const played = D.FIXTURES.filter((f) => f.s);
  const upcoming = D.FIXTURES.filter((f) => !f.s);
  const usRow = D.TABLE.findIndex((r) => isUs(r[0]));
  const lastRound = Math.max(0, ...played.filter((f) => /^J\d+$/.test(f.round)).map((f) => Number(f.round.slice(1))));

  /* ---------- página inicial ---------- */
  const home = () => {
    const nx = upcoming[0];
    const nc = $("#nextCard");
    if (nc && nx) {
      const opp = isUs(nx.h) ? nx.a : nx.h;
      nc.innerHTML = `<span>Próximo jogo</span><span class="when">${fmtD(nx.date)}</span><b>${isUs(nx.h) ? "GS Loures vs " + esc(opp) : esc(opp) + " vs GS Loures"}</b><small>${esc(nx.comp)} · ${esc(nx.time || "")}</small>`;
    }

    const col = $("#collection");
    if (col) {
      const [a, b] = D.PRODUCTS;
      col.innerHTML = `
        <a class="col-card col-card--a" href="produto.html?id=${a.id}"><img src="assets/img/loja/principal-peito.jpg" alt="" loading="lazy"><span class="count">Principal</span><h3>Bipartida 26/27<small>Preto e amarelo · Playoff</small></h3><span class="go">${ICON.arrow}</span></a>
        <a class="col-card col-card--b" href="produto.html?id=${b.id}"><img src="assets/img/loja/alternativa-2627.jpg" style="object-position:30% 50%" alt="" loading="lazy"><span class="count">Alternativa</span><h3>Roxa 26/27<small>Homenagem a Loures</small></h3><span class="go">${ICON.arrow}</span></a>
        <a class="col-card" href="#personaliza"><img src="${D.PHOTOS.celebracao}" alt="" loading="lazy"><h3>Personaliza</h3><span class="go">${ICON.arrow}</span></a>
        <a class="col-card col-card--solid" href="socio.html"><img class="crest-mini" src="assets/img/emblema.svg" alt=""><h3>Faz-te sócio<small>Desde 1913, com a nossa gente</small></h3><span class="go">${ICON.arrow}</span></a>`;
    }

    const hs = $("#hsTrack");
    if (hs) {
      const cards = D.SQUAD.flatMap(([g, list]) => list.map(([n, age, nat, num]) => `<article class="pcard ${g === "Guarda-redes" ? "pcard--gr" : ""}"><span class="pos"><span>${sing[g]}</span><span>${[num ? "N.º " + num : "", nat || ""].filter(Boolean).map(esc).join(" · ")}</span></span><span class="ini" aria-hidden="true">${initials(n)}</span><h4>${esc(n)}</h4><span class="age"><span>${age} anos</span><span>${D.ARRIVALS[n] ? "vem do " + esc(D.ARRIVALS[n]) : "26/27"}</span></span></article>`)).join("");
      $(".hs-intro", hs).insertAdjacentHTML("afterend", cards);
    }

    const se = $("#season");
    if (se) {
      const rows = D.TABLE.map((r, i) => ({ r, i }));
      const show = rows.filter(({ i }) => i < 3 || Math.abs(i - usRow) <= 1);
      let prev = -1, tr = "";
      show.forEach(({ r, i }) => { if (i - prev > 1) tr += `<tr class="gap"><td colspan="3">···</td></tr>`; tr += `<tr class="${isUs(r[0]) ? "us" : ""}"><td>${i + 1}.º</td><td>${esc(r[0])}</td><td>${r[1]}</td></tr>`; prev = i; });
      se.innerHTML = `<div>
          <h3><span>Próximos jogos</span><a class="tlink" href="jogos.html"><span>Calendário</span>${ICON.arrow}</a></h3>
          <div class="fixtures">${upcoming.slice(0, 3).map(fxRow).join("")}</div>
          <h3 style="margin-top:48px"><span>Últimos resultados</span></h3>
          <div class="fixtures">${played.slice(-3).reverse().map(fxRow).join("")}</div>
        </div>
        <div><h3><span>AF Lisboa 1.ª Divisão</span><span class="updated"><i></i>${D.UPDATED}</span></h3>
          <table class="mini-table"><tbody>${tr}</tbody></table>
          <p class="note" style="margin-top:18px">Pontos · após a ${lastRound}.ª jornada. <a class="tlink" href="jogos.html#classificacao" style="height:auto"><span>Tabela completa</span></a></p></div>`;
    }

    const lt = $("#logoTrack");
    if (lt) {
      const g = D.PARTNERS.map(([f, n]) => `<span class="lg"><img src="assets/img/parceiros/${f}.png" alt="${esc(n)}" loading="lazy"></span>`).join("");
      lt.innerHTML = `<div>${g}</div><div aria-hidden="true">${g}</div>`;
    }

    // manifesto: cada palavra numa caixa para acender com o scroll
    $$(".manifesto p").forEach((p) => {
      p.innerHTML = p.innerHTML.split(/(<span[^>]*>.*?<\/span>|\s+)/).filter(Boolean).map((t) => {
        if (/^\s+$/.test(t)) return " ";
        if (t.startsWith("<span")) return t.replace('class="y"', 'class="w y"');
        return `<span class="w">${t}</span>`;
      }).join("");
    });
  };

  /* ---------- personalização ---------- */
  const KIT_SVG = `<svg class="kit" viewBox="0 0 400 440" role="img" aria-label="Pré-visualização das costas da camisola com o teu nome"><defs><path id="kitShape" d="M134 20c18 15 40 22 66 22s48-7 66-22l94 38 36 92-66 28-4 248H74l-4-248-66-28 36-92Z"/><clipPath id="kitClip"><use href="#kitShape"/></clipPath><clipPath id="halfL"><rect x="0" y="0" width="200" height="440"/></clipPath><clipPath id="halfR"><rect x="200" y="0" width="200" height="440"/></clipPath><pattern id="monoPat" width="70" height="80" patternUnits="userSpaceOnUse"><image href="assets/img/monograma.svg" x="14" y="10" width="40" height="52" opacity="0.08"/></pattern></defs><g class="kit-main"><g clip-path="url(#kitClip)"><rect x="0" y="0" width="200" height="440" fill="#f7c51a"/><rect x="200" y="0" width="200" height="440" fill="#12131a"/><rect x="200" y="0" width="200" height="440" fill="url(#monoPat)" style="filter:invert(1)"/></g><use href="#kitShape" class="kit-outline"/><path d="M134 20c18 15 40 22 66 22s48-7 66-22" fill="none" stroke="#f7c51a" stroke-width="8"/><g class="kit-txt" clip-path="url(#halfL)" fill="#12131a"><text class="kit-name" x="200" y="140" text-anchor="middle" data-k="name">O TEU NOME</text><text class="kit-num" x="200" y="300" text-anchor="middle" data-k="num">13</text></g><g class="kit-txt" clip-path="url(#halfR)" fill="#f7c51a"><text class="kit-name" x="200" y="140" text-anchor="middle" data-k="name">O TEU NOME</text><text class="kit-num" x="200" y="300" text-anchor="middle" data-k="num">13</text></g></g><g class="kit-alt"><g clip-path="url(#kitClip)"><rect x="0" y="0" width="400" height="440" fill="#5b2a8c"/><path d="M110 0v440M160 0v440M240 0v440M290 0v440" stroke="#e3b23c" stroke-width="2.5"/><rect x="0" y="0" width="400" height="440" fill="url(#monoPat)" style="filter:invert(1)"/></g><path d="M134 20c18 15 40 22 66 22s48-7 66-22" fill="none" stroke="#e3b23c" stroke-width="8"/><g fill="#f3c74f"><text class="kit-name" x="200" y="140" text-anchor="middle" data-k="name">O TEU NOME</text><text class="kit-num" x="200" y="300" text-anchor="middle" data-k="num">13</text></g></g></svg>`;
  const customizer = () => {
    const stage = $(".kit-stage"); if (!stage) return;
    if (!stage.querySelector("svg")) stage.innerHTML = KIT_SVG;
    const nameI = $("#nameInput"), numI = $("#numInput"), buy = $("#kitBuy");
    const names = $$('[data-k="name"]', stage), nums = $$('[data-k="num"]', stage);
    const pop = (els) => els.forEach((el) => { el.classList.remove("pop"); void el.getBBox(); el.classList.add("pop"); });
    const sync = () => {
      const n = (nameI.value || "").toUpperCase().slice(0, 12) || "O TEU NOME";
      const d = (numI.value || "").replace(/\D/g, "").slice(0, 2) || "13";
      names.forEach((t) => { t.textContent = n; t.style.fontSize = n.length > 9 ? "22px" : ""; });
      nums.forEach((t) => { t.textContent = d; });
      buy.href = `produto.html?id=${stage.dataset.kit}-2627&nome=${encodeURIComponent(nameI.value)}&num=${encodeURIComponent(numI.value)}`;
    };
    nameI.addEventListener("input", () => { sync(); pop(names); });
    numI.addEventListener("input", () => { numI.value = numI.value.replace(/\D/g, ""); sync(); pop(nums); });
    $$(".kit-color").forEach((b) => b.addEventListener("click", () => {
      $$(".kit-color").forEach((x) => x.setAttribute("aria-checked", String(x === b)));
      stage.dataset.kit = b.dataset.kit; sync();
    }));
    sync();
  };

  /* ---------- loja ---------- */
  const shop = () => {
    const grid = $("#shopGrid"); if (!grid) return;
    let f = "all";
    const draw = () => {
      const list = D.PRODUCTS.filter((p) => f === "all" || p.id.startsWith(f));
      grid.innerHTML = list.map(card).join("");
      $("#resultsCount").textContent = `${list.length} ${list.length === 1 ? "camisola" : "camisolas"}`;
      imgLoaded(grid);
    };
    $$("[data-filter]").forEach((c) => c.addEventListener("click", () => { f = c.dataset.filter; $$("[data-filter]").forEach((x) => x.setAttribute("aria-pressed", String(x === c))); draw(); }));
    draw();
  };

  /* ---------- produto ---------- */
  const pdp = () => {
    const box = $("#pdp"); if (!box) return;
    const q = new URLSearchParams(location.search);
    const p = product(q.get("id")) || D.PRODUCTS[0];
    document.title = `${p.name} · GS Loures`;
    $("#crumbName").textContent = p.name;
    const kind = kindOf(p);
    const figs = [
      `<figure><img src="${p.img[0]}" alt="${esc(p.name)}"></figure>`,
      `<figure class="fig-shirt">${shirt(kind, "front")}</figure>`,
      `<figure class="fig-shirt">${shirt(kind, "back", q.get("nome") || "O TEU NOME", q.get("num") || "13")}</figure>`,
      `<figure><img src="${p.img[1]}" alt="A camisola ${kind === "alternativa" ? "alternativa" : "principal"} num manequim, na III Gala do clube"></figure>`,
    ];
    box.innerHTML = `<div class="gallery">${figs.join("")}</div>
      <div class="pdp-info"><div><div class="pdp-tags">${p.tags.map((t, i) => `<span class="tag ${i ? "" : "tag--y"}">${t}</span>`).join("")}</div>
      <h1 class="display">${esc(p.name)}</h1><p class="pdp-price">${D.PRICE_LABEL}</p></div>
      <p class="pdp-desc">${esc(p.desc)}</p>
      <div class="perk">${ICON.info}<span><b>Reserva sem pagamento online.</b> O clube ainda não publicou preço de venda. Envias o pedido e a secretaria confirma preço, tamanhos e levantamento.</span></div>
      ${buyForm(p, { name: q.get("nome") || "", num: q.get("num") || "" })}
      <dl class="specs">${p.specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>`;
    $$(".gallery figure").forEach((fg) => {
      fg.addEventListener("mousemove", (e) => { const r = fg.getBoundingClientRect(); fg.style.setProperty("--zx", `${((e.clientX - r.left) / r.width) * 100}%`); fg.style.setProperty("--zy", `${((e.clientY - r.top) / r.height) * 100}%`); });
      fg.addEventListener("click", () => fg.classList.toggle("zoom"));
      fg.addEventListener("mouseleave", () => fg.classList.remove("zoom"));
    });
    const other = $("#otherGrid"); if (other) other.innerHTML = D.PRODUCTS.filter((x) => x.id !== p.id).map(card).join("");
  };

  /* ---------- plantel ---------- */
  const squad = () => {
    const box = $("#squad"); if (!box) return;
    box.innerHTML = D.SQUAD.map(([g, list]) => `<div class="squad-group reveal"><h3>${g} <small>${list.length}</small></h3><div class="roster">${list.map(([n, age, nat, num]) => `<div class="player"><span class="ini" aria-hidden="true">${initials(n)}</span><b>${esc(n)}</b><span class="meta"><span>${num ? "N.º " + esc(num) + " · " : ""}${age} anos${nat ? " · " + esc(nat) : ""}</span><span>${D.ARRIVALS[n] ? "ex-" + esc(D.ARRIVALS[n]) : ""}</span></span></div>`).join("")}</div></div>`).join("");
    const st = $("#staff"); if (st) st.innerHTML = D.STAFF.map(([n, r]) => `<div><b>${esc(n)}</b><span>${esc(r)}</span></div>`).join("");
    const bd = $("#board"); if (bd) bd.innerHTML = D.BOARD.map(([n, r]) => `<div><b>${esc(n)}</b><span>${esc(r)}</span></div>`).join("");
    const total = D.SQUAD.reduce((n, [, l]) => n + l.length, 0);
    const ages = D.SQUAD.flatMap(([, l]) => l.map((x) => x[1]));
    const sc = $("#squadStats"); if (sc) sc.innerHTML = `<div><dt>Jogadores</dt><dd>${total}</dd></div><div><dt>Idade média</dt><dd>${(ages.reduce((a, b) => a + b, 0) / ages.length).toFixed(1).replace(".", ",")}</dd></div><div><dt>Mais novo</dt><dd>${Math.min(...ages)}</dd></div><div><dt>Mais velho</dt><dd>${Math.max(...ages)}</dd></div>`;
  };

  /* ---------- jogos e classificação ---------- */
  const games = () => {
    const box = $("#allFixtures"); if (!box) return;
    let f = "all";
    const draw = () => {
      const list = D.FIXTURES.filter((x) => f === "all" || (f === "home" ? isUs(x.h) : f === "away" ? isUs(x.a) : f === "done" ? x.s : !x.s));
      box.innerHTML = list.map(fxRow).join("") || `<p class="note" style="padding:24px 0">Sem jogos neste filtro.</p>`;
    };
    $$("[data-fx]").forEach((c) => c.addEventListener("click", () => { f = c.dataset.fx; $$("[data-fx]").forEach((x) => x.setAttribute("aria-pressed", String(x === c))); draw(); }));
    draw();
    const r = D.TABLE[usRow];
    const st = $("#standing");
    if (st) st.innerHTML = `<span class="big num">${usRow + 1}<sup>.º</sup></span><dl><div><dt>Pontos</dt><dd>${r[1]}</dd></div><div><dt>Jogos</dt><dd>${r[2]}</dd></div><div><dt>V-E-D</dt><dd>${r[3]}-${r[4]}-${r[5]}</dd></div><div><dt>Golos</dt><dd>${r[6]}-${r[7]}</dd></div></dl>`;
    const tb = $("#leagueTable");
    if (tb) tb.innerHTML = D.TABLE.map((x, i) => `<tr class="${isUs(x[0]) ? "us" : ""}"><td>${i + 1}</td><td>${esc(x[0])}</td><td>${x[2]}</td><td class="hide-s">${x[3]}</td><td class="hide-s">${x[4]}</td><td class="hide-s">${x[5]}</td><td class="hide-s">${x[6]}-${x[7]}</td><td>${x[6] - x[7] > 0 ? "+" : ""}${x[6] - x[7]}</td><td class="pts">${x[1]}</td></tr>`).join("");
    const form = $("#form");
    if (form) form.innerHTML = played.slice(-5).map((x) => { const rr = resultFor(x); return `<span class="res res--${rr}" title="${RES[rr][1]}: ${esc(x.h)} ${esc(x.s)} ${esc(x.a)}">${RES[rr][0]}</span>`; }).join("");
  };

  /* ---------- clube ---------- */
  const club = () => {
    const tl = $("#timeline"); if (tl) tl.innerHTML = D.HISTORY.map(([y, t, p]) => `<div class="tl reveal"><span class="yr">${esc(y)}</span><div><h4>${esc(t)}</h4><p>${esc(p)}</p></div></div>`).join("");
    const sp = $("#sports"); if (sp) sp.innerHTML = D.SPORTS.map((s) => `<article class="pillar"${s.id ? ` id="${s.id}"` : ""}><div class="pillar-copy"><span class="n">${s.n} · Modalidade</span><h3>${esc(s.t)}</h3><p>${esc(s.p)}</p><ul>${s.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div><img class="${s.contain ? "contain" : ""} ${s.bg ? "bg-" + s.bg : ""}" src="${s.img}" alt="${s.contain ? "" : esc(s.t) + " do GS Loures"}" loading="lazy"></article>`).join("");
    const tr = $("#trophiesAll");
    if (tr) tr.innerHTML = D.TITLES.map(([t, y, n]) => `<div class="trophy"><span class="t">${esc(t)}</span><span class="y">${esc(y)}</span><span class="p">${n}×</span></div>`).join("");
    const yt = $("#youthTitles"); if (yt) yt.innerHTML = D.YOUTH_TITLES.map(([t, y]) => `<div class="trophy"><span class="t">${esc(t)}</span><span class="y">${esc(y)}</span><span class="p"></span></div>`).join("");
    const ot = $("#otherTitles"); if (ot) ot.innerHTML = D.OTHER_TITLES.map(([t, y]) => `<div class="trophy"><span class="t">${esc(t)}</span><span class="y">${esc(y)}</span><span class="p"></span></div>`).join("");
  };

  /* ---------- inscrição de sócio ----------
     O pedido segue para a secretaria. Se CLUB.formEndpoint estiver preenchido (ex.: Formspree), é enviado por lá;
     sem endpoint, abre o programa de email com o pedido pronto para gslouresclube1913@sapo.pt. */
  const membership = () => {
    const f = $("#memberForm"); if (!f) return;
    const dob = $("#mDob"), guard = $("#guardian");
    const ageOf = (v) => { const d = new Date(v); if (isNaN(d)) return null; const n = new Date(); let a = n.getFullYear() - d.getFullYear(); const m = n.getMonth() - d.getMonth(); if (m < 0 || (m === 0 && n.getDate() < d.getDate())) a--; return a; };
    const isMinor = () => { const a = ageOf(dob.value); return a !== null && a < 18; };
    const sync = () => { guard.hidden = !isMinor(); };
    dob.addEventListener("input", sync); sync();
    dob.max = new Date().toISOString().slice(0, 10);

    const setErr = (id, msg) => { const el = $(`[data-err="${id}"]`); if (el) el.textContent = msg || ""; const inp = $("#" + id); if (inp) inp.setAttribute("aria-invalid", msg ? "true" : "false"); return !msg; };
    const validate = () => {
      const bad = [];
      const chk = (id, ok, msg) => { if (!setErr(id, ok ? "" : msg)) bad.push(id); };
      chk("mName", $("#mName").value.trim().split(/\s+/).length >= 2, "Escreve o nome completo.");
      const a = ageOf(dob.value);
      chk("mDob", a !== null && a >= 0 && a <= 110, "Indica uma data de nascimento válida.");
      chk("mMail", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("#mMail").value.trim()), "Indica um email válido.");
      chk("mTel", $("#mTel").value.replace(/\D/g, "").length >= 9, "Indica um telemóvel com 9 números.");
      chk("mPlace", $("#mPlace").value.trim().length >= 2, "Indica a localidade.");
      if (isMinor()) chk("gName", $("#gName").value.trim().split(/\s+/).length >= 2, "Escreve o nome do encarregado de educação.");
      chk("mOk", $("#mOk").checked, "Precisamos que aceites para tratar o pedido.");
      return bad;
    };

    const build = () => {
      const minor = isMinor();
      const d = {
        nome: $("#mName").value.trim(), nascimento: dob.value, idade: ageOf(dob.value), email: $("#mMail").value.trim(), telemovel: $("#mTel").value.trim(),
        localidade: $("#mPlace").value.trim(), encarregado: minor ? $("#gName").value.trim() : "", relacao: minor ? $("#gRel").value : "", notas: $("#mNote").value.trim(),
      };
      const text = ["Olá! Gostava de me inscrever como sócio do GS Loures.", "", `Nome: ${d.nome}`, `Data de nascimento: ${d.nascimento} (${d.idade} anos)`, `Email: ${d.email}`, `Telemóvel: ${d.telemovel}`, `Localidade: ${d.localidade}`,
        ...(minor ? [`Encarregado de educação: ${d.encarregado} (${d.relacao})`] : []), ...(d.notas ? [`Notas: ${d.notas}`] : []), "", "Aguardo os documentos e o valor da quota. Obrigado!"].join("\n");
      return { d, text };
    };

    let lastText = "";
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (f.website.value) return; // campo-armadilha para robôs
      const bad = validate();
      if (bad.length) { const el = $("#" + bad[0]); el.focus(); el.closest(".field, .consent")?.classList.add("shake"); setTimeout(() => $$(".shake", f).forEach((x) => x.classList.remove("shake")), 400); return; }
      const { d, text } = build(); lastText = text;
      const btn = f.querySelector('button[type="submit"]'); btn.disabled = true;
      let mode = "mailto";
      if (D.CLUB.formEndpoint) {
        try {
          const r = await fetch(D.CLUB.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ assunto: "Inscrição de sócio GS Loures", ...d, mensagem: text }) });
          if (r.ok) mode = "sent";
        } catch {}
      }
      if (mode === "mailto") location.href = `mailto:${D.CLUB.email}?subject=${encodeURIComponent("Inscrição de sócio: " + d.nome)}&body=${encodeURIComponent(text)}`;
      $("#doneText").innerHTML = mode === "sent"
        ? `O teu pedido foi enviado à secretaria. Vamos responder para <b>${esc(d.email)}</b>.`
        : `O teu programa de email abriu com o pedido pronto: carrega em enviar. Se não abriu, copia o pedido e envia-o para <b>${esc(D.CLUB.email)}</b>, ou liga para ${esc(D.CLUB.phone)}.`;
      f.hidden = true; const done = $("#memberDone"); done.hidden = false; done.focus({ preventScroll: true });
      (window.__lenis ? window.__lenis.scrollTo(done, { offset: -120 }) : done.scrollIntoView({ behavior: "smooth", block: "center" }));
    });
    $("#copyRequest").addEventListener("click", async (e) => {
      try { await navigator.clipboard.writeText(lastText); e.target.textContent = "Copiado!"; } catch { e.target.textContent = "Seleciona e copia o texto do email"; }
      setTimeout(() => { e.target.textContent = "Copiar o pedido"; }, 2200);
    });
    f.addEventListener("input", (e) => { if (e.target.id && e.target.getAttribute("aria-invalid") === "true") setErr(e.target.id, ""); });
  };

  /* ---------- datas e jornada vindas dos dados ---------- */
  const meta = () => {
    document.querySelectorAll("[data-updated]").forEach((e) => { e.textContent = D.UPDATED; });
    document.querySelectorAll("[data-jornada]").forEach((e) => { e.textContent = lastRound; });
  };

  /* ---------- novo estádio ---------- */
  const stadium = () => {
    const S = D.STADIUM;
    $$("[data-stadium=status]").forEach((e) => { e.textContent = S.status; });
    $$("[data-stadium=when]").forEach((e) => { e.textContent = S.when; });
    $$("[data-stadium=updated]").forEach((e) => { e.textContent = S.updated; });
    const st = $("#stadiumStats"); if (st) st.innerHTML = S.stats.map(([n, t]) => `<div><dt>${esc(t)}</dt><dd class="num">${esc(n)}</dd></div>`).join("");
    const tl = $("#stadiumTimeline"); if (tl) tl.innerHTML = S.timeline.map(([y, t, p], i, all) => `<div class="tl reveal${i === all.length - 1 ? " tl--next" : ""}"><span class="yr">${esc(y)}</span><div><h4>${esc(t)}</h4><p>${esc(p)}</p></div></div>`).join("");
    const ph = $("#stadiumPhotos"); if (ph) ph.innerHTML = (S.photos || []).map((p) => `<figure class="sp"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy"><figcaption><b>${esc(p.cap)}</b><a href="${p.url}" target="_blank" rel="noopener">Foto: ${esc(p.credit)}</a></figcaption></figure>`).join("");
    const ft = $("#stadiumFeatures"); if (ft) ft.innerHTML = S.features.map((f) => `<li>${esc(f)}</li>`).join("");
    const sc = $("#stadiumSources"); if (sc) sc.innerHTML = S.sources.map(([n, u]) => `<a class="tlink" href="${u}" target="_blank" rel="noopener" style="height:auto"><span>${esc(n)}</span></a>`).join(" · ");
  };

  /* ---------- parceiros ---------- */
  const partners = () => {
    const g = $("#partnersGrid"); if (!g) return;
    g.innerHTML = D.PARTNERS.map(([f, n, k, inst]) => `<div class="partner ${inst ? "partner--inst" : ""}"><div class="logo"><img src="assets/img/parceiros/${f}.png" alt="${esc(n)}" loading="lazy"></div><h4><span>${esc(n)}</span><small>${esc(k)}</small></h4></div>`).join("");
    const lt = $("#logoTrack");
    if (lt) { const x = D.PARTNERS.map(([f, n]) => `<span class="lg"><img src="assets/img/parceiros/${f}.png" alt="${esc(n)}" loading="lazy"></span>`).join(""); lt.innerHTML = `<div>${x}</div><div aria-hidden="true">${x}</div>`; }
  };

  /* ---------- pequenos utilitários ---------- */
  const imgLoaded = (root = document) => $$("img", root).forEach((i) => { const on = () => i.classList.add("loaded"); i.complete && i.naturalWidth ? on() : i.addEventListener("load", on, { once: true }); });

  const header = () => {
    const h = $("#header"); let y0 = scrollY;
    const darks = () => $$(".is-dark:not(.menu):not(.drawer)");
    const tick = () => {
      const y = scrollY;
      h.classList.toggle("scrolled", y > 20);
      h.classList.toggle("hide", y > 400 && y > y0 && !$("#mobileMenu").classList.contains("open"));
      const mid = h.offsetHeight / 2;
      h.classList.toggle("on-dark", darks().some((s) => { const r = s.getBoundingClientRect(); return r.top <= mid && r.bottom >= mid; }));
      y0 = y;
    };
    addEventListener("scroll", tick, { passive: true }); tick();
  };

  const reveal = () => {
    const els = $$(".reveal, .reveal-stagger");
    if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("in"));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px" });
    els.forEach((e) => io.observe(e));
  };

  const heroTilt = () => {
    const hero = $(".h-hero"), tilt = $(".h-logo-tilt"); if (!hero || !tilt) return;
    if (matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0;
    const loop = () => { cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08; tilt.style.transform = `rotateY(${cx * 16}deg) rotateX(${-cy * 12}deg)`; if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(loop); else raf = 0; };
    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - 0.5; ty = (e.clientY - r.top) / r.height - 0.5;
      const lr = $(".h-logo").getBoundingClientRect();
      hero.style.setProperty("--sx", `${((e.clientX - lr.left) / lr.width) * 100}%`); hero.style.setProperty("--sy", `${((e.clientY - lr.top) / lr.height) * 100}%`);
      $(".h-logo-shine").style.setProperty("--sx", `${((e.clientX - lr.left) / lr.width) * 100}%`); $(".h-logo-shine").style.setProperty("--sy", `${((e.clientY - lr.top) / lr.height) * 100}%`);
      hero.classList.add("is-hover"); if (!raf) raf = requestAnimationFrame(loop);
    });
    hero.addEventListener("mouseleave", () => { tx = ty = 0; hero.classList.remove("is-hover"); if (!raf) raf = requestAnimationFrame(loop); });
  };

  /* ---------- eventos globais ---------- */
  const events = () => {
    $("#menuBtn").addEventListener("click", openMenu);
    $("#menuClose").addEventListener("click", closeMenu);
    $("#cartBtn").addEventListener("click", openDrawer);
    $("#drawerClose").addEventListener("click", closeDrawer);
    $("#overlay").addEventListener("click", () => { if ($("#modal").classList.contains("open")) closeModal(); else closeDrawer(); });
    $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
    addEventListener("keydown", (e) => { if (e.key !== "Escape") return; if ($("#modal").classList.contains("open")) closeModal(); else if ($("#drawer").classList.contains("open")) closeDrawer(); else if ($("#mobileMenu").classList.contains("open")) closeMenu(); });
    document.addEventListener("click", (e) => {
      const t = e.target.closest("button, a"); if (!t) return;
      if (t.matches("[data-quick]")) { e.preventDefault(); openQuick(t.dataset.quick); }
      else if (t.matches("[data-close-modal]")) closeModal();
      else if (t.matches("[data-open-cart]")) { $("#toast").classList.remove("show"); openDrawer(); }
      else if (t.matches("[data-rm]")) { cart = cart.filter((i) => i.k !== t.dataset.rm); save(); updateCount(); renderDrawer(); }
      else if (t.matches("[data-inc], [data-dec]")) { const k = t.dataset.inc || t.dataset.dec; const it = cart.find((i) => i.k === k); if (it) { it.qty += t.dataset.inc ? 1 : -1; if (it.qty < 1) cart = cart.filter((i) => i !== it); } save(); updateCount(); renderDrawer(); }
      else if (t.matches("[data-q]")) { const v = t.closest(".qty").querySelector("[data-qv]"); v.textContent = Math.max(1, Math.min(20, Number(v.textContent) + Number(t.dataset.q))); }
      else if (t.id === "toCheckout") { step = "checkout"; renderDrawer(); setTimeout(() => $("#cName")?.focus(), 30); }
      else if (t.id === "backCart") { step = "cart"; renderDrawer(); }
      else if (t.id === "sendOrder") sendOrder();
      else if (t.id === "clearCart") { cart = []; save(); updateCount(); step = "cart"; renderDrawer(); }
      else if (t.closest(".menu-links") && t.getAttribute("href") === here) { e.preventDefault(); closeMenu(); }
    });
    document.addEventListener("submit", (e) => { const f = e.target.closest("[data-buy]"); if (f) { e.preventDefault(); handleBuy(f); } });
    document.addEventListener("change", (e) => { if (e.target.name === "size") e.target.closest(".opt-group")?.classList.remove("invalid"); });
  };

  chrome();
  updateCount();
  renderDrawer();
  events();
  header();
  home();
  customizer();
  shop();
  pdp();
  squad();
  games();
  club();
  partners();
  membership();
  meta();
  stadium();
  heroTilt();
  imgLoaded();
  reveal();
  void page;
})();

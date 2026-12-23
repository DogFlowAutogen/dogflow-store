// อัลบั้มภาพโปรแกรม แบบปกอัลบั้ม — ภาพเต็มอยู่ที่ assets/album/<โปรแกรม>-01..15.jpg · ภาพย่อ 480px ชื่อเดียวกันใน assets/album/thumb/
(() => {
  const box = document.getElementById('albumBox'); if (!box) return;
  const T = [['Dashboard'], ['BOT'], ['Products'], ['Auto Post'], ['Library'], ['Accounts'], ['ควบคุมมือถือ'], ['วอร์ม TikTok'], ['วอร์ม Shopee'], ['Auto Story'], ['Podcast'], ['Activity Log'], ['Settings'], ['เกี่ยวกับโปรแกรม'], ['Tutorials']];
  const P = [{ k: 'dogflow', name: 'DogFlow Auto Gen', bot: 'Flow Bot', sub: 'ทำคลิปด้วย Google Flow' }, { k: 'dogmeta', name: 'DogMeta Auto Gen', bot: 'Meta Bot', sub: 'ทำคลิปด้วย Meta AI' }];
  P.forEach((p) => { p.items = T.map(([t], i) => ({ src: `assets/album/${p.k}-${String(i + 1).padStart(2, '0')}.jpg`, t: t === 'BOT' ? p.bot : t })); });
  const lb = document.createElement('div');
  lb.className = 'alb-lb'; lb.hidden = true; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'ภาพขยาย');
  lb.innerHTML = '<img alt=""><div><button type="button" data-m="-1">‹ ก่อนหน้า</button><span></span><button type="button" data-m="1">ถัดไป ›</button><button type="button" data-m="0">✕ ปิด</button></div>';
  document.body.appendChild(lb);
  let opened = 'dogflow', at = 0, views = null; // views = null → ยังอ่านยอดไม่ได้ ไม่แสดงป้าย
  const vid = (p, i) => `${p.k}-${String(i + 1).padStart(2, '0')}`;
  const fmt = (n) => (n >= 1e6 ? `${+(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${+(n / 1e3).toFixed(1)}K` : String(n));
  const total = (p) => p.items.reduce((s, x, i) => s + ((views && views[vid(p, i)]) || 0), 0);
  const store = () => (typeof DB === 'undefined' ? null : DB);
  // อัปเดตตัวเลขบนหน้าโดยไม่วาดอัลบั้มใหม่
  function paint() {
    if (!views) return;
    box.querySelectorAll('[data-v]').forEach((el) => { el.textContent = `👁 ${fmt(views[el.dataset.v] || 0)}`; el.hidden = false; });
    box.querySelectorAll('[data-total]').forEach((el) => { el.textContent = `· 👁 ${fmt(total(P.find((p) => p.k === el.dataset.total)))}`; });
  }
  // นับเมื่อภาพถูกเปิดขยาย — เบราว์เซอร์เดิมนับภาพเดิมซ้ำได้หลัง 6 ชม.
  async function count(id) {
    const db = store(); if (!db || !db.countAlbum) return;
    try { const k = 'df-av-' + id; if (Date.now() - (Number(localStorage.getItem(k)) || 0) < 216e5) return; localStorage.setItem(k, String(Date.now())); } catch (e) { /* ไม่มี localStorage ก็นับตามปกติ */ }
    const n = await db.countAlbum(id); if (n == null) return;
    views = { ...views, [id]: n }; paint();
  }
  const cur = () => P.find((p) => p.k === opened);
  const img = (p, i) => `<img loading="lazy" decoding="async" src="${p.items[i].src.replace('album/', 'album/thumb/')}" alt="${p.name} — ${p.items[i].t}">`;
  function render() {
    const p = cur();
    box.innerHTML = `<div class="alb-covers">${P.map((x) => `<button type="button" class="alb-cover alb-${x.k}" data-open="${x.k}" aria-expanded="${x.k === opened}"><span class="alb-stack">${img(x, 3)}${img(x, 4)}${img(x, 0)}</span><b>${x.name}</b><small>${x.sub} · ${x.items.length} ภาพ ${x.k === opened ? '· กำลังเปิดอยู่' : '· กดเพื่อเปิด'} <span data-total="${x.k}"></span></small></button>`).join('')}</div>`
      + `<div class="alb-open">${p.items.map((x, i) => `<button type="button" class="alb-shot" data-i="${i}">${img(p, i)}<span>${x.t}</span><em data-v="${vid(p, i)}" title="ยอดเข้าดู" hidden></em></button>`).join('')}</div>`;
    paint();
  }
  function zoom(i) {
    const p = cur(), n = p.items.length; at = (i + n) % n;
    const el = lb.querySelector('img'); el.src = p.items[at].src; el.alt = `${p.name} — ${p.items[at].t}`;
    lb.querySelector('span').textContent = `${p.name} · ${p.items[at].t} (${at + 1}/${n})`;
    lb.hidden = false;
    count(vid(p, at));
  }
  box.addEventListener('click', (e) => {
    const c = e.target.closest('[data-open]');
    if (c) { opened = c.dataset.open; render(); box.querySelector(`[data-open="${opened}"]`).focus({ preventScroll: true }); return; }
    const s = e.target.closest('[data-i]'); if (s) zoom(+s.dataset.i);
  });
  lb.addEventListener('click', (e) => {
    const b = e.target.closest('[data-m]');
    if (b && +b.dataset.m) zoom(at + +b.dataset.m); else if (b || e.target === lb) lb.hidden = true;
  });
  addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') lb.hidden = true; else if (e.key === 'ArrowRight') zoom(at + 1); else if (e.key === 'ArrowLeft') zoom(at - 1);
  });
  render();
  const db = store();
  if (db && db.albumViews) db.albumViews().then((m) => { if (m) { views = { ...m, ...views }; paint(); } });
})();

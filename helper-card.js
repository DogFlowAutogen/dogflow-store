// [2026-11-30 ผู้ใช้สั่ง · เลือกแบบ 2] การ์ดดาวน์โหลดแอป Dogflowhelper ในหน้าโปรไฟล์ (สองคอลัมน์ + ภาพจำลองแอป)
//  สิทธิ์ตัดสินที่ฐานข้อมูล: ขอลิงก์ไฟล์ได้เฉพาะผู้มี License ที่ยังใช้งานได้ (ชำระเงินแล้ว หรือคีย์ทดลองที่อนุมัติแล้ว) และแอดมิน
//  ขอลิงก์ไม่ได้ = ไม่แสดงการ์ด · ออกรุ่นแอปใหม่: อัปไฟล์ขึ้น bucket releases/helper/ แล้วแก้ค่าใน APP
window.HelperCard = (() => {
  const APP = { version: '1.0.48', file: 'Dogflowhelper-1.0.48.apk', path: 'helper/Dogflowhelper-1.0.48.apk', size: 'ประมาณ 70 KB', android: 'Android 7.0 ขึ้นไป' };
  const CSS = `
.hp{padding:0;overflow:hidden}
.hp-cols{display:flex;flex-wrap:wrap}
.hp-main{flex:999 1 340px;min-width:0;padding:22px;display:flex;flex-direction:column;gap:14px}
.hp-hd{display:flex;gap:12px;align-items:center}.hp-hd img{width:48px;height:48px;flex:none}
.hp-hd h3{margin:0;font-size:20px}.hp-hd span{font-size:12.5px;color:var(--muted)}
.hp-main p{margin:0;font-size:14.5px}
.hp-main h4{margin:4px 0 0;font-size:15px}
.hp-main ol{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:5px;font-size:13.5px}
.hp-btn{width:100%;min-height:46px}
.hp-st{font-size:12.5px;color:var(--muted)}.hp-st:empty{display:none}
.hp-mock{flex:1 1 260px;background:#0e1628;color:#eef3ff;padding:20px 18px;display:flex;flex-direction:column;gap:10px}
.hp-mock small{font-size:12px;color:#a9b8da}
.hp-tile{background:#162243;border-radius:14px;padding:12px}.hp-tile b{display:block;font-size:12.5px}.hp-tile i{font-style:normal;font-size:12px;color:#5fe3b5}
.hp-gauge{display:flex;flex-direction:column;align-items:center;gap:2px;padding:16px 12px}.hp-gauge b{color:#5fe3b5}
.hp-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.hp-foot{padding:13px 22px;background:var(--surface2);font-size:13px}`;
  const HTML = `
<div class="hp-cols">
  <div class="hp-main">
    <div class="hp-hd"><img src="assets/helper-logo.png" alt="โลโก้ DogFlow"><div><h3>Dogflowhelper</h3><span>v${APP.version} · ${APP.android} · ${APP.size}</span></div></div>
    <p>แอปบนมือถือ เช็กว่าพร้อมเชื่อมกับ DogFlow / DogMeta หรือยัง และพาไปตั้งค่าข้อที่ยังไม่ผ่าน</p>
    <button type="button" class="btn gold hp-btn" id="hpDl">⬇ ดาวน์โหลดแอป (APK)</button>
    <div class="hp-st" id="hpSt" role="status"></div>
    <h4>ติดตั้ง</h4>
    <ol>
      <li>เปิดหน้าโปรไฟล์นี้บนมือถือแล้วกดดาวน์โหลด หรือดาวน์โหลดบนคอมแล้วส่งไฟล์เข้ามือถือ</li>
      <li>แตะไฟล์ <b>${APP.file}</b> ถ้าเครื่องถามเรื่อง "แหล่งที่ไม่รู้จัก" ให้อนุญาตแอปที่ใช้เปิดไฟล์ชั่วคราว</li>
      <li>ถ้าติดตั้งทับรุ่นเก่าไม่ได้ ให้ลบแอปเดิมก่อน แล้วติดตั้งใหม่</li>
    </ol>
    <h4>ใช้งาน</h4>
    <ol>
      <li>เปิดแอป ดูวงโค้งความพร้อม (ต้องผ่านครบ 3 ข้อ)</li>
      <li>ข้อที่ยังไม่ผ่าน กดปุ่มในการ์ดของข้อนั้นเพื่อไปตั้งค่า ตัวเลือกนักพัฒนาเปิดด้วยการแตะ "หมายเลขบิลด์" 7 ครั้ง</li>
      <li>เสียบสายกับคอม แล้วกด "อนุญาต" บนมือถือ</li>
      <li>ถ้ายังไม่มี ADB Keyboard กดปุ่มติดตั้งในหน้า Phones ของโปรแกรมบนคอม (มือถือต้องเปิด "ติดตั้งผ่าน USB" ถ้ามี)</li>
      <li>กลับมาที่แอป กดปุ่มลูกศรวนเพื่อตรวจใหม่ ครบ 100% สีเขียว = พร้อมใช้งาน</li>
    </ol>
  </div>
  <div class="hp-mock">
    <small>ภาพจำลองหน้าแอป</small>
    <div class="hp-tile hp-gauge"><svg width="190" height="104" viewBox="0 0 190 104" role="img" aria-label="มาตรวัดความพร้อม 100 เปอร์เซ็นต์"><path d="M15 95 A80 80 0 0 1 175 95" fill="none" stroke="#38d39f" stroke-width="16" stroke-linecap="round"/><text x="95" y="92" text-anchor="middle" font-size="30" font-weight="700" fill="#eef3ff">100%</text></svg><b>พร้อมเชื่อมต่อแล้ว</b><small>ผ่าน 3 จาก 3 ข้อหลัก</small></div>
    <div class="hp-two"><div class="hp-tile"><b>ตัวเลือกนักพัฒนา</b><i>เปิดอยู่ · ผ่าน</i></div><div class="hp-tile"><b>แก้ไขข้อบกพร่อง USB</b><i>เปิดอยู่ · ผ่าน</i></div></div>
    <div class="hp-tile"><b>ADB Keyboard</b><i>ใช้อยู่ · ผ่าน</i></div>
    <small>ชื่อเมนูในมือถือต่างกันไปตามรุ่น</small>
  </div>
</div>
<div class="hp-foot"><b>เชื่อมไม่ได้?</b> ใช้สายที่ส่งข้อมูลได้ · เลือกโหมด "ถ่ายโอนไฟล์" · กด "อนุญาต" บนมือถือ · แอปไม่ใช้อินเทอร์เน็ตและไม่ส่งข้อมูลออกจากเครื่อง</div>`;
  let sig = null, at = 0, busy = false, built = false;
  async function download(btn, st) {
    btn.disabled = true; st.textContent = '⏳ กำลังเตรียมไฟล์...';
    const url = await DB.helperUrl(APP.path, APP.file);
    btn.disabled = false;
    if (!url) { st.textContent = 'ดาวน์โหลดไม่ได้ — ต้องมี License ที่ยังใช้งานได้ หรือลองรีเฟรชหน้านี้'; return; }
    const a = document.createElement('a'); a.href = url; a.rel = 'noopener'; a.download = APP.file; document.body.appendChild(a); a.click(); a.remove();
    st.textContent = 'เริ่มดาวน์โหลดแล้ว — ดูที่แถบดาวน์โหลดของเบราว์เซอร์';
  }
  function build(box) {
    if (built) return;
    const style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
    box.classList.add('hp'); box.innerHTML = HTML;
    box.querySelector('#hpDl').addEventListener('click', (e) => download(e.currentTarget, box.querySelector('#hpSt')));
    built = true;
  }
  // sigNow = ลายเซ็นสิทธิ์จากรายการคีย์ · สิทธิ์ไม่เปลี่ยน = ถามฐานข้อมูลซ้ำไม่เกินนาทีละครั้ง
  async function paint(box, sigNow) {
    if (!box) return;
    if (!window.DB || !DB.helperUrl) { box.hidden = true; return; }
    if (busy || (sigNow === sig && Date.now() - at < 60000)) return;
    busy = true;
    try {
      const url = await DB.helperUrl(APP.path, APP.file);
      sig = sigNow; at = Date.now();
      if (url) build(box);
      box.hidden = !url;
    } finally { busy = false; }
  }
  return { paint, APP };
})();

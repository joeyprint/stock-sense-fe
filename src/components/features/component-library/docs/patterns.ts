// Rules of the Hi-fi "Patterns" group, as the app follows them.

export const WAITING_STATES = [
  {
    state: 'กำลังโหลด',
    use: 'Skeleton รูปทรงเดียวกับเนื้อหา',
    detail: 'หัวข้อและเมนูแสดงของจริงได้เลย',
  },
  {
    state: 'ยังไม่มีข้อมูล',
    use: 'EmptyState + ปุ่มเดียว',
    detail: 'บอกว่าทำไมว่าง และพาไปขั้นต่อไป',
  },
  {
    state: 'ค้นหาไม่พบ',
    use: 'EmptyState ไม่มีปุ่ม',
    detail: 'ใส่คำค้นไว้ในหัวข้อ และแนะนำวิธีพิมพ์ใหม่',
  },
  {
    state: 'โหลดไม่สำเร็จ',
    use: 'EmptyState + ปุ่มลองใหม่',
    detail: 'บอกว่าเกิดอะไรและทำอะไรต่อได้',
  },
  {
    state: 'กดแล้วไม่สำเร็จ',
    use: 'Toast',
    detail: 'คืนค่าเดิมบนจอ เช่น ดาวกลับเป็นแบบเดิม',
  },
];

export const INACTIVE_RULES = [
  {
    topic: 'ข้อมูลจาก API',
    rule: 'active: false และ quote: null · ไม่มีราคาสุดท้ายและวันที่หยุดซื้อขายให้แสดง',
  },
  { topic: 'แตะที่แถว', rule: 'เปิด sheet ไม่ไปหน้า Stock Details เพราะหน้านั้นตอบ 404' },
  { topic: 'สี', rule: 'เทาพร้อมป้าย "หยุดซื้อขาย" ไม่ใช้สีแดง เพราะจะเข้าใจว่าราคาลง' },
  {
    topic: 'เลิกทำ',
    rule: 'ลบจริงหลัง toast หาย เพราะ API ไม่รับหุ้นที่หยุดซื้อขายกลับเข้า Watchlist (404)',
  },
];

export const RESPONSIVE_RULES = [
  {
    topic: 'เขียนมือถือก่อน',
    rule: 'class ไม่มี prefix คือมือถือ แล้วเพิ่ม md: (tablet) และ xl: (desktop)',
  },
  {
    topic: 'สลับด้วย CSS',
    rule: 'ไม่อ่านความกว้างจอด้วย JavaScript หน้าเลยถูกตั้งแต่ HTML แรก ไม่กระพริบ',
  },
  {
    topic: 'ขึ้นกับกล่อง ไม่ใช่จอ',
    rule: 'ใช้ @container เช่น WatchRow ซ่อนกราฟย่อเมื่อแถวแคบ',
  },
  {
    topic: 'เมนูและป๊อปอัป',
    rule: 'ใช้ <Page> และ <Sheet> ซึ่งเปลี่ยนแบบตามจอให้เอง',
  },
  { topic: 'ขนาดที่ต้องลอง', rule: '320 · 390 · 767 · 768 · 834 · 1279 · 1280' },
];

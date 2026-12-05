/* LANGX HOME — 页面渲染与交互
   商品数据：data/products.js（由 tools/build_assets.py 生成，可重跑）
   品牌资料：创立于 2000 年；品牌故事、发展历程与经营规模文案见 I18N 的 brand.* 键
   页面只呈现面向客户的内容，不显示内部工作信息
   语言：ไทย / English / 中文，默认泰文 */

const DATA = window.LANGX_DATA;
const APP = document.getElementById('app');

/* =======================================================================
   1. 站点资料集中区
   已按客户提供的资料填入泰国本地地址 / 邮箱 / LINE。
   品牌介绍、服务承诺、配送说明是三语文案，见下方 I18N 的
   brand.* / service.* / ship.* 键，可直接替换。
   尚未提供的资料（本地电话、营业时间、配送区域/费用/时效、安装、收单端点）
   保持为空，页面显示「向客服确认」，不填写未经确认的数字或承诺。
   ======================================================================= */
const SITE_CONFIG = {
  contactPhone: '',        // 泰国本地电话（未提供）
  contactLine: '+66 95 209 6217',
  contactEmail: 'langxong@outlook.com',
  contactAddress: '14 ถนนแสมดำ แขวงแสมดำ เขตบางขุนเทียน กรุงเทพมหานคร 10150',
  contactHours: '',        // 营业时间（未提供）
  shippingArea: '',        // 配送区域（未提供，需客服确认）
  shippingFee: '',         // 配送费用（未提供，需客服确认）
  shippingTime: '',        // 配送时效（未提供，需客服确认）
  installation: '',        // 安装服务（未提供，需客服确认）
  inquiryEndpoint: 'https://formsubmit.co/ajax/langxong@outlook.com',
  ga4Id: ''                // 填入 G-XXXXXXXXXX 后自动加载 GA4 并上报询盘事件
};

/* =======================================================================
   2. 图标
   ======================================================================= */
const ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 3 2.6 15 0 18M12 3c-2.6 3-2.6 15 0 18"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  arrowRight: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  arrowLeft: '<path d="M20 12H4m6-6-6 6 6 6"/>',
  arrowUp: '<path d="M12 20V4m-6 6 6-6 6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  chat: '<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l.9-4.4A8 8 0 1 1 20 12Z"/>',
  phone: '<path d="M6 3h3l2 5-2.5 1.5a12 12 0 0 0 6 6L16 13l5 2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4 5.2 2 2 0 0 1 6 3Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  pin: '<path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>',
  ruler: '<path d="M3 15 15 3l6 6L9 21zM8 10l2 2M11 7l2 2M5 13l2 2"/>',
  cube: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9zM4 7.5 12 12l8-4.5M12 12v9"/>',
  leaf: '<path d="M4 20C4 10 10 4 20 4c0 10-6 16-16 16ZM4 20c4-6 8-9 12-11"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.2"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  zoom: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6M11 8v6M8 11h6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m4 17 5-5 4 4 3-3 4 4"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
  box: '<path d="m12 3 9 5-9 5-9-5zM3 8v8l9 5 9-5V8"/>'
};
function svgIcon(name) {
  return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
}
function mountIcons(root) {
  (root || document).querySelectorAll('[data-icon]:not([data-mounted])').forEach(el => {
    el.innerHTML = svgIcon(el.dataset.icon);
    el.setAttribute('data-mounted', '1');
  });
}

/* =======================================================================
   3. 三语文案（th / en / zh，默认泰文，面向泰国市场）
   ======================================================================= */
const I18N = {
  th: {
    "topbar": "ราคาแสดงเป็นสกุลเงินบาท (฿) · สอบถามทาง LINE +66 95 209 6217",
    "nav.home": "หน้าแรก",
    "nav.shop": "สินค้า",
    "nav.about": "เกี่ยวกับเรา",
    "nav.contact": "ติดต่อเรา",
    "nav.inquiry": "รายการสอบถาม",
    "nav.ask": "สอบถามสินค้า",
    "drawer.foot": "LANGX HOME · HOME FURNITURE · ราคาสกุลบาท (฿)",
    "quick.shop": "สินค้า",
    "quick.inquiry": "รายการ",
    "quick.contact": "ติดต่อ",
    "search.placeholder": "ค้นหาชื่อสินค้า หรือรหัสสินค้า...",
    "home.badge": "HOME FURNITURE · ประเทศไทย",
    "home.th": "เฟอร์นิเจอร์สำหรับบ้าน ครบทั้งห้องนอน",
    "home.lead": "เตียงนอน ตู้ข้างเตียง โต๊ะเครื่องแป้ง และเก้าอี้ พร้อมภาพสินค้า วัสดุ ขนาด และราคาบาท (฿) สามารถสอบถามรายละเอียดเพิ่มเติมกับเจ้าหน้าที่ได้ทุกข้อ",
    "home.cta1": "ดูสินค้าทั้งหมด",
    "home.cta2": "สอบถามการจัดส่ง",
    "home.fact1": "หมวดหมู่สินค้า",
    "home.fact2": "รายการสินค้า",
    "home.fact3": "สกุลเงินที่แสดง",
    "home.cat.eyebrow": "หมวดหมู่สินค้า",
    "home.cat.title": "เลือกดูตามหมวดหมู่",
    "home.cat.desc": "แบ่งตามเตียงนอน ตู้ข้างเตียง โต๊ะเครื่องแป้ง และเก้าอี้ จำนวนแสดงตามรายการที่เปิดให้เลือกชม",
    "home.feat.eyebrow": "สินค้าแนะนำ",
    "home.feat.title": "สินค้าแนะนำ",
    "home.feat.desc": "เลือกชมภาพสินค้า รหัสรุ่น และราคาบาท (฿) ได้จากทั้ง 4 หมวดหมู่",
    "home.viewall": "ดูสินค้าทั้งหมด",
    "notice.title": "ก่อนสั่งซื้อ",
    "notice.desc": "ขั้นตอนง่าย ๆ เพื่อให้มั่นใจในรายละเอียดสินค้าและการจัดส่งก่อนยืนยันคำสั่งซื้อ",
    "notice.p1": "ข้อมูลสินค้าชัดเจน",
    "notice.p1d": "แสดงภาพสินค้า ชื่อภาษาไทย รหัสรุ่น ราคาบาท ขนาด และสต็อกครบถ้วนตามหน้าเว็บ",
    "notice.p2": "ยืนยันก่อนสั่งซื้อ",
    "notice.p2d": "กรุณาสอบถามสี ขนาด สต็อก ค่าจัดส่ง ระยะเวลา และบริการประกอบทาง LINE หรืออีเมล",
    "notice.p3": "ช่องทางสอบถาม",
    "notice.p3d": "เพิ่มสินค้าที่สนใจในรายการ แล้วสร้างข้อความสอบถามส่งให้เจ้าหน้าที่ได้ครั้งเดียว",
    "ship.eyebrow": "การจัดส่ง",
    "ship.title": "จัดส่งในประเทศไทย · สอบถามรายละเอียดก่อนสั่งซื้อ",
    "ship.desc": "ที่อยู่ติดต่ออยู่ที่กรุงเทพมหานคร เขตบางขุนเทียน สามารถส่งรหัสสินค้า จำนวน และพื้นที่จัดส่งให้เจ้าหน้าที่ทาง LINE หรืออีเมล เพื่อตรวจสอบพื้นที่ ค่าจัดส่ง ระยะเวลา และบริการประกอบก่อนยืนยันคำสั่งซื้อ",
    "ship.f1": "พื้นที่จัดส่ง",
    "ship.f2": "ค่าจัดส่ง",
    "ship.f3": "ระยะเวลาจัดส่ง",
    "ship.f4": "บริการประกอบ",
    "ship.cta": "ไปหน้าสอบถาม",
    "home.about.eyebrow": "เกี่ยวกับแบรนด์",
    "home.about.title": "LANGX HOME",
    "home.about.desc": "LANGX HOME ก่อตั้งในปี 2000 ให้บริการเฟอร์นิเจอร์ห้องนอนในประเทศไทย 4 หมวดหมู่ แสดงชื่อภาษาไทย ราคาบาท และสเปก พร้อมช่องทางติดต่อ LINE และอีเมล",
    "home.about.cta": "อ่านเพิ่มเติม",
    "ph.box": "รายการที่ไม่ได้ระบุ กรุณาสอบถามเจ้าหน้าที่",
    "ph.tba": "สอบถามเจ้าหน้าที่",
    "ph.fill": "กรุณาติดต่อทาง LINE หรืออีเมล",
    "ph.ask": "กรุณายืนยันกับเจ้าหน้าที่",
    "ph.none": "ไม่มีข้อมูลเพิ่มเติม",
    "card.detail": "ดูรายละเอียด",
    "card.add": "เพิ่มในรายการ",
    "card.ask": "สอบถามราคา",
    "card.unit": "บาท (฿)",
    "card.size": "ขนาด",
    "card.material": "วัสดุ",
    "card.matWood": "โครงสร้างไม้",
    "card.matTba": "สอบถามวัสดุกับเจ้าหน้าที่",
    "card.stock": "คงคลัง",
    "card.stockAsk": "สอบถามสต็อก",
    "card.placeholder": "สอบถามรายละเอียด",
    "card.verify": "ยืนยันสเปกกับเจ้าหน้าที่",
    "shop.eyebrow": "สินค้าทั้งหมด",
    "shop.title": "สินค้าเฟอร์นิเจอร์",
    "shop.desc": "ค้นหา กรองตามหมวดหมู่ และเรียงลำดับราคาได้ ราคาทั้งหมดแสดงเป็นสกุลเงินบาท (฿)",
    "shop.search": "ค้นหาสินค้า",
    "shop.cat": "หมวดหมู่",
    "shop.all": "ทั้งหมด",
    "shop.sort": "เรียงลำดับ",
    "shop.sort.default": "แนะนำ",
    "shop.sort.low": "ราคาต่ำไปสูง",
    "shop.sort.high": "ราคาสูงไปต่ำ",
    "shop.sort.name": "ชื่อสินค้า",
    "shop.reset": "ล้างตัวกรอง",
    "shop.results": "พบ {n} รายการ",
    "shop.empty": "ไม่พบสินค้า",
    "shop.empty.desc": "ลองเปลี่ยนคำค้นหา หรือเลือกหมวดหมู่อื่น",
    "shop.filter": "ตัวกรอง",
    "shop.currency": "ราคาทั้งหมดแสดงเป็นบาท (฿) กรุณายืนยันกับเจ้าหน้าที่ก่อนสั่งซื้อ",
    "shop.chip.q": "คำค้นหา",
    "shop.chip.cat": "หมวดหมู่",
    "detail.imgs": "รูปภาพสินค้า",
    "detail.spec": "ข้อมูลสินค้า",
    "detail.material": "วัสดุ",
    "detail.size": "ขนาด",
    "detail.stock": "จำนวนคงคลัง",
    "detail.code": "รหัสสินค้า (SKU)",
    "detail.spu": "รหัสกลุ่ม (SPU)",
    "detail.imgcount": "จำนวนภาพสินค้า",
    "detail.variants": "สเปกอื่นที่เลือกได้",
    "detail.variant.note": "สเปกด้านบนใช้เพื่ออ้างอิง กรุณายืนยันรุ่นที่เลือกได้กับเจ้าหน้าที่",
    "detail.novariant": "ไม่มีบันทึกสเปกเพิ่มเติม กรุณาสอบถามเจ้าหน้าที่",
    "detail.add": "เพิ่มในรายการสอบถาม",
    "detail.ask": "สอบถามสินค้านี้",
    "detail.disclaimer": "ราคา วัสดุ และขนาดให้ยืนยันกับเจ้าหน้าที่เป็นครั้งสุดท้าย สามารถสอบถามรายการที่ไม่ได้ระบุได้ทุกข้อ",
    "detail.verify": "กรุณายืนยันภาพและรหัสรุ่นของสินค้านี้กับเจ้าหน้าที่ก่อนสั่งซื้อ",
    "detail.source": "เกี่ยวกับภาพสินค้า",
    "detail.related": "สินค้าในหมวดเดียวกัน",
    "detail.notfound": "ไม่พบสินค้านี้",
    "detail.back": "กลับไปหน้าสินค้า",
    "about.eyebrow": "เกี่ยวกับแบรนด์",
    "about.title": "LANGX HOME",
    "about.sub": "HOME FURNITURE",
    "about.lead": "LANGX HOME ก่อตั้งในปี 2000 เป็นแบรนด์เฟอร์นิเจอร์สำหรับบ้านในตลาดไทย เปิดให้เลือกชม 4 หมวดหมู่ ราคาบาท (฿) และมีช่องทางติดต่อในกรุงเทพมหานครสำหรับสอบถามก่อนสั่งซื้อ",
    "about.fact1": "ชื่อเว็บไซต์",
    "about.fact2": "ตลาดเป้าหมาย",
    "about.fact3": "สกุลเงิน",
    "about.fact4": "หมวดหมู่",
    "about.fact5": "รายการสินค้า",
    "about.fact6": "ปีที่ก่อตั้ง",
    "about.market": "ประเทศไทย",
    "about.currency": "บาท (฿)",
    "about.panel1": "เกี่ยวกับแบรนด์",
    "about.panel1d": "ทำความรู้จัก LANGX HOME",
    "about.panel2": "บริการของเรา",
    "about.panel2d": "สิ่งที่เราดูแลลูกค้า",
    "about.li1": "เลือกชมสินค้า 4 หมวดหมู่ พร้อมภาพและราคาบาท",
    "about.li2": "สอบถามสเปก ขนาด และสต็อกกับเจ้าหน้าที่",
    "about.li3": "เพิ่มสินค้าในรายการเพื่อจัดทำข้อความสอบถาม",
    "about.li4": "ยืนยันรายละเอียดการจัดส่งทาง LINE หรืออีเมล",
    "about.source": "รายละเอียดสินค้า",
    "contact.eyebrow": "ติดต่อเรา",
    "contact.title": "ติดต่อและสอบถามการจัดส่ง",
    "contact.desc": "ติดต่อผ่าน LINE หรืออีเมล เพื่อสอบถามสินค้า สต็อก และรายละเอียดการจัดส่ง ด้านล่างเป็นที่อยู่ในประเทศไทย ขั้นตอนการสอบถาม และแบบฟอร์มสำหรับจัดทำข้อความสอบถาม",
    "contact.info": "ช่องทางติดต่อในประเทศไทย",
    "contact.phone": "โทรศัพท์",
    "contact.line": "LINE ID",
    "contact.email": "อีเมล",
    "contact.address": "ที่อยู่",
    "contact.hours": "เวลาทำการ",
    "contact.ship": "สอบถามข้อมูลการจัดส่ง",
    "contact.ship.desc": "ส่งรหัสสินค้า จำนวน และพื้นที่จัดส่งให้เจ้าหน้าที่ทาง LINE หรืออีเมล เพื่อยืนยันพื้นที่ ค่าจัดส่ง ระยะเวลา และบริการประกอบก่อนสั่งซื้อ",
    "contact.form.title": "แบบฟอร์มสอบถามสินค้า",
    "contact.form.desc": "กรอกข้อมูลแล้วส่งให้ทีมงานโดยตรง เราจะตอบกลับผ่าน LINE หรืออีเมลที่คุณระบุ",
    "form.name": "ชื่อผู้ติดต่อ",
    "form.channel": "ช่องทางติดต่อกลับ (โทร / LINE / อีเมล)",
    "form.product": "สินค้าที่สนใจ",
    "form.qty": "จำนวน",
    "form.area": "พื้นที่จัดส่ง",
    "form.note": "หมายเหตุเพิ่มเติม",
    "form.submit": "ส่งข้อความสอบถาม",
    "form.opt.none": "ไม่ระบุ",
    "form.opt.list": "ใช้รายการสอบถาม ({n} รายการ)",
    "form.result": "ข้อความสอบถามที่จัดทำแล้ว",
    "form.copy": "คัดลอกข้อความ",
    "form.copied": "คัดลอกแล้ว",
    "form.demo": "ข้อความของคุณถูกส่งแล้ว ทีมงานจะติดต่อกลับผ่านช่องทางที่คุณระบุ",
    "form.sent": "ส่งข้อความสอบถามเรียบร้อยแล้ว",
    "form.sending": "กำลังส่งข้อความสอบถาม...",
    "form.error": "ส่งไม่สำเร็จ กรุณาลองอีกครั้งหรือติดต่อเราทาง LINE",
    "form.successTitle": "ส่งข้อความสอบถามเรียบร้อยแล้ว",
    "form.successDesc": "ทีมงานจะตอบกลับผ่าน LINE หรืออีเมลที่คุณระบุ",
    "form.mini": "รายการสอบถามของคุณ",
    "form.mini.empty": "ยังไม่มีสินค้าในรายการ",
    "form.mini.use": "นำรายการไปกรอกในแบบฟอร์ม",
    "form.line.product": "สินค้า",
    "form.line.sku": "รหัสสินค้า",
    "form.line.price": "ราคา",
    "form.line.qty": "จำนวน",
    "form.line.area": "พื้นที่จัดส่ง",
    "form.line.name": "ชื่อผู้ติดต่อ",
    "form.line.channel": "ช่องทางติดต่อกลับ",
    "form.line.note": "หมายเหตุ",
    "form.required": "กรุณากรอกชื่อและช่องทางติดต่อกลับ",
    "inquiry.eyebrow": "รายการสอบถาม",
    "inquiry.title": "สินค้าที่สนใจ",
    "inquiry.note": "รายการนี้เก็บไว้ในเบราว์เซอร์ของคุณ ใช้เพื่อจัดทำข้อความสอบถาม ไม่ใช่การสั่งซื้อหรือชำระเงิน",
    "inquiry.clear": "ล้างรายการ",
    "inquiry.go": "ไปหน้าสอบถาม",
    "inquiry.empty": "ยังไม่มีสินค้าในรายการสอบถาม",
    "inquiry.remove": "ลบ",
    "inquiry.added": "เพิ่มสินค้าในรายการสอบถามแล้ว",
    "inquiry.exists": "มีสินค้านี้ในรายการแล้ว",
    "inquiry.removed": "ลบสินค้าออกจากรายการแล้ว",
    "inquiry.cleared": "ล้างรายการแล้ว",
    "footer.nav": "เมนูหลัก",
    "footer.cat": "หมวดหมู่สินค้า",
    "footer.contact": "ติดต่อเรา",
    "footer.about": "LANGX HOME · HOME FURNITURE · ก่อตั้งปี 2000 เฟอร์นิเจอร์สำหรับบ้านในประเทศไทย ราคาแสดงเป็นบาท (฿)",
    "footer.rights": "LANGX HOME · HOME FURNITURE · Thailand",
    "footer.source": "ภาษาที่ให้บริการ",
    "footer.disclaimer": "กรุณายืนยันรายละเอียดสินค้าและการจัดส่งทาง LINE หรืออีเมลก่อนสั่งซื้อ",
    "brand.story": "LANGX HOME ก่อตั้งในปี 2000 เป็นแบรนด์เฟอร์นิเจอร์สำหรับบ้านในประเทศไทย ใช้ชื่อ LANGX HOME และโลโก้ บ้านเรา / HOME FURNITURE ตามไฟล์เดิม สินค้าปัจจุบันประกอบด้วยเตียงนอน ตู้ข้างเตียง โต๊ะเครื่องแป้ง และเก้าอี้ รวม 4 หมวดหมู่ 20 รายการ ทุกชิ้นแสดงชื่อภาษาไทย รหัสสินค้า ราคาบาท (฿) ขนาด และสต็อก พร้อมช่องทางสอบถามภาษาไทย จีน และอังกฤษ เพื่อให้ลูกค้าตรวจสอบรายละเอียดก่อนสั่งซื้อ",
    "brand.historyNote": "ข้อมูลแบรนด์ด้านบนจัดทำจากหมวดหมู่สินค้า รายการสินค้า และช่องทางติดต่อที่แสดงอยู่บนเว็บไซต์นี้",
    "service.title": "บริการของเรา",
    "service.lead": "สิ่งที่ลูกค้าจะได้รับเมื่อเลือกซื้อกับ LANGX HOME",
    "service.1": "ข้อมูลชัดเจน: ภาพสินค้า ชื่อภาษาไทย ราคาต้นฉบับและราคาโปรโมชัน รหัสสินค้า ขนาด และสต็อก แสดงครบถ้วน ส่วนที่ไม่ได้ระบุ สอบถามเจ้าหน้าที่ได้",
    "service.2": "รองรับ 3 ภาษา: เลือกใช้เว็บไซต์เป็นภาษาไทย จีน หรืออังกฤษ และติดต่อทาง LINE หรืออีเมล",
    "service.3": "ตรวจสอบก่อนสั่งซื้อ: ช่วยยืนยันสี ขนาด สต็อก และพื้นที่จัดส่งตามที่ลูกค้าแจ้ง",
    "service.4": "ติดตามหลังการขาย: เรื่องจัดส่ง ประกอบ และสินค้า ติดต่อผ่าน LINE หรืออีเมล เพื่อให้เจ้าหน้าที่ตอบกลับ",
    "service.note": "เงื่อนไขการคืนสินค้า การรับประกัน ค่าจัดส่ง และระยะเวลาจัดส่ง กรุณายืนยันกับเจ้าหน้าที่ก่อนสั่งซื้อ",
    "ship.f1v": "แจ้งที่อยู่จัดส่ง แล้วเจ้าหน้าที่จะยืนยันพื้นที่ให้",
    "ship.f2v": "ค่าจัดส่งขึ้นอยู่กับพื้นที่ กรุณาสอบถามเจ้าหน้าที่",
    "ship.f3v": "กรุณาสอบถามระยะเวลาจัดส่งก่อนสั่งซื้อ",
    "ship.f4v": "สอบถามบริการประกอบกับเจ้าหน้าที่ได้",
    "ship.step.title": "ขั้นตอนการสอบถามจัดส่ง",
    "ship.step1": "แจ้งรหัสสินค้า จำนวน และที่อยู่หรือพื้นที่จัดส่ง",
    "ship.step2": "เจ้าหน้าที่ยืนยันพื้นที่ ค่าจัดส่ง ระยะเวลา และบริการประกอบ",
    "ship.step3": "ยืนยันรายละเอียดแล้วจึงดำเนินการจัดส่ง",
    "ship.addr.label": "ที่อยู่ติดต่อในประเทศไทย",
    "ship.addr.note": "ยินดีให้คำปรึกษาสินค้าและการจัดส่งทาง LINE หรืออีเมล",
    "about.source.title": "การเลือกซื้อและจัดส่ง",
    "about.source.desc": "ตั้งแต่เลือกชมสินค้าจนถึงยืนยันคำสั่งซื้อ ทำตามขั้นตอนด้านล่าง และให้เจ้าหน้าที่ช่วยยืนยันรายละเอียดทั้งหมด",
    "about.src1": "เลือกชมเตียงนอน ตู้ข้างเตียง โต๊ะเครื่องแป้ง และเก้าอี้ พร้อมภาพ ชื่อภาษาไทย รหัสรุ่น และราคาบาท (฿)",
    "about.src2": "สอบถามขนาด วัสดุ สต็อก และสเปกกับเจ้าหน้าที่ก่อนสั่งซื้อ",
    "about.src3": "เพิ่มสินค้าที่สนใจในรายการ เพื่อจัดทำข้อความสอบถามครั้งเดียว",
    "about.src4": "ยืนยันพื้นที่จัดส่ง ค่าขนส่ง ระยะเวลา และบริการประกอบทาง LINE หรืออีเมล",
    "about.addr.title": "ติดต่อและสอบถามการจัดส่ง",
    "form.line.model": "รุ่น / ขนาด",
    "about.src.title": "วิธีเลือกซื้อ",
    "about.table": "ข้อมูลสินค้า",
    "service.eyebrow": "ข้อปฏิบัติด้านบริการ",
    "about.src.eyebrow": "เลือกชมและสอบถาม",
    "brand.timeline.title": "เส้นทางของแบรนด์",
    "brand.timeline.sub": "จากปี 2000 ถึงปัจจุบัน เราพัฒนาสินค้าและบริการสำหรับห้องนอนอย่างต่อเนื่อง",
    "brand.tl1.t": "2000 · ก่อตั้งแบรนด์",
    "brand.tl1.d": "LANGX HOME ก่อตั้งในปี 2000 ภายใต้แนวคิด HOME FURNITURE และเริ่มดำเนินธุรกิจเฟอร์นิเจอร์สำหรับบ้าน",
    "brand.tl2.t": "ขยายกลุ่มสินค้า",
    "brand.tl2.d": "ขยายเป็น 4 หมวดหมู่ ได้แก่ เตียงนอน ตู้ข้างเตียง โต๊ะเครื่องแป้ง และเก้าอี้ เพื่อตอบโจทย์ห้องนอนได้ครบขึ้น",
    "brand.tl3.t": "ให้บริการตลาดไทย",
    "brand.tl3.d": "ใช้ชื่อสินค้าภาษาไทย ราคาสกุลบาท (฿) และที่อยู่ติดต่อในกรุงเทพมหานคร พร้อมช่องทาง LINE และอีเมล",
    "brand.tl4.t": "ปัจจุบัน",
    "brand.tl4.d": "เว็บไซต์แสดงสินค้า 4 หมวดหมู่ 20 รายการ รองรับการใช้งาน 3 ภาษา คือ ไทย จีน และอังกฤษ",
    "brand.scale.title": "ขนาดกิจการ",
    "brand.scale.desc": "LANGX HOME มุ่งเน้นเฟอร์นิเจอร์ห้องนอน โดยจัดกลุ่มสินค้าและบริการสอบถามตามข้อมูลที่แสดงบนเว็บไซต์",
    "brand.scale.1": "4 หมวดหมู่สินค้า: เตียงนอน / ตู้ข้างเตียง / โต๊ะเครื่องแป้ง / เก้าอี้",
    "brand.scale.2": "20 รายการสินค้า แสดงราคาเป็นบาท (฿)",
    "brand.scale.3": "ที่อยู่ติดต่อเขตบางขุนเทียน กรุงเทพมหานคร",
    "brand.scale.4": "รองรับ 3 ภาษา: ไทย / จีน / อังกฤษ ติดต่อทาง LINE หรืออีเมล",
    "detail.price.label": "ราคาโปรโมชัน",
    "form.channel.ph": "โทร / LINE / อีเมล",
    "inquiry.text.title": "ข้อความสอบถามสินค้า",
    "lang.menu": "เลือกภาษา",
    "detail.source.desc": "ภาพสินค้าใช้เพื่อประกอบการเลือกชม กรุณายืนยันสี ขนาด และรายละเอียดกับเจ้าหน้าที่ก่อนสั่งซื้อ",
    "prod.guide.hl": "จุดเด่นของสินค้า",
    "cat.guide.eyebrow": "คู่มือเลือกซื้อ",
    "cat.guide.title": "เลือกเฟอร์นิเจอร์ให้เหมาะกับบ้านคุณ",
    "cat.faq.title": "คำถามที่พบบ่อย",
    "cat.guide.cta": "สอบถามรายละเอียดและจัดส่ง",

  },
  en: {
    "topbar": "Prices in Thai baht (฿) · LINE enquiry +66 95 209 6217",
    "nav.home": "Home",
    "nav.shop": "Products",
    "nav.about": "About us",
    "nav.contact": "Contact",
    "nav.inquiry": "Enquiry list",
    "nav.ask": "Enquire now",
    "drawer.foot": "LANGX HOME · HOME FURNITURE · Prices in THB (฿)",
    "quick.shop": "Shop",
    "quick.inquiry": "List",
    "quick.contact": "Enquire",
    "search.placeholder": "Search by product name or item code...",
    "home.badge": "HOME FURNITURE · Thailand",
    "home.th": "Furniture for your home · Bedroom collection",
    "home.lead": "Beds, bedside tables, dressing tables and lounge chairs, with product images, materials, sizes and prices in Thai baht (฿). Our team is happy to help with any detail.",
    "home.cta1": "Browse products",
    "home.cta2": "Delivery enquiry",
    "home.fact1": "Categories",
    "home.fact2": "Products",
    "home.fact3": "Currency",
    "home.cat.eyebrow": "Categories",
    "home.cat.title": "Shop by category",
    "home.cat.desc": "Beds, bedside tables, dressing tables and lounge chairs, with the number of items currently listed",
    "home.feat.eyebrow": "Featured",
    "home.feat.title": "Featured products",
    "home.feat.desc": "Browse images, model codes and Thai baht prices across all four categories",
    "home.viewall": "View all products",
    "notice.title": "Before you order",
    "notice.desc": "A few simple steps to confirm product and delivery details with confidence",
    "notice.p1": "Clear product details",
    "notice.p1d": "Images, Thai product names, model codes, THB prices, sizes and stock are presented in full",
    "notice.p2": "Confirm before ordering",
    "notice.p2d": "Please confirm colour, size, stock, delivery fee, lead time and assembly via LINE or email",
    "notice.p3": "Easy enquiry",
    "notice.p3d": "Add items to your enquiry list and generate one ready-to-send message for our team",
    "ship.eyebrow": "Delivery",
    "ship.title": "Delivery in Thailand · Enquire before ordering",
    "ship.desc": "Our contact address is in Bang Khun Thian, Bangkok. Send the item, quantity and delivery area via LINE or email, and we will confirm coverage, fee, lead time and assembly before you order.",
    "ship.f1": "Delivery area",
    "ship.f2": "Delivery fee",
    "ship.f3": "Lead time",
    "ship.f4": "Assembly",
    "ship.cta": "Contact us",
    "home.about.eyebrow": "Our brand",
    "home.about.title": "LANGX HOME",
    "home.about.desc": "Founded in 2000, LANGX HOME serves Thailand with four categories of bedroom furniture. Browse Thai product names, THB prices and specifications, and reach us on LINE or by email.",
    "home.about.cta": "About us",
    "ph.box": "Please ask our team about anything not listed here",
    "ph.tba": "Ask our team",
    "ph.fill": "Contact us via LINE or email",
    "ph.ask": "Please confirm with our team",
    "ph.none": "No further details available",
    "card.detail": "View details",
    "card.add": "Add to list",
    "card.ask": "Price on request",
    "card.unit": "THB (฿)",
    "card.size": "Size",
    "card.material": "Material",
    "card.matWood": "Wood construction",
    "card.matTba": "Ask us about materials",
    "card.stock": "Stock",
    "card.stockAsk": "Ask about availability",
    "card.placeholder": "Ask us for details",
    "card.verify": "Details confirmed by our team",
    "shop.eyebrow": "All products",
    "shop.title": "Furniture",
    "shop.desc": "Search, filter by category and sort by price. All prices are in Thai baht (฿)",
    "shop.search": "Search products",
    "shop.cat": "Category",
    "shop.all": "All",
    "shop.sort": "Sort",
    "shop.sort.default": "Recommended",
    "shop.sort.low": "Price: low to high",
    "shop.sort.high": "Price: high to low",
    "shop.sort.name": "Name",
    "shop.reset": "Clear filters",
    "shop.results": "{n} products",
    "shop.empty": "No products found",
    "shop.empty.desc": "Try another keyword or category",
    "shop.filter": "Filter",
    "shop.currency": "All prices in Thai baht (฿). Please confirm with our team before ordering",
    "shop.chip.q": "Keyword",
    "shop.chip.cat": "Category",
    "detail.imgs": "Product images",
    "detail.spec": "Product details",
    "detail.material": "Material",
    "detail.size": "Size",
    "detail.stock": "Availability",
    "detail.code": "Item code (SKU)",
    "detail.spu": "Group code (SPU)",
    "detail.imgcount": "Images",
    "detail.variants": "Other specifications",
    "detail.variant.note": "Specifications are for reference. Please confirm available options with our team.",
    "detail.novariant": "No other specifications listed. Please ask our team for details.",
    "detail.add": "Add to enquiry list",
    "detail.ask": "Enquire about this item",
    "detail.disclaimer": "Prices, materials and sizes are subject to final confirmation by our team. Feel free to ask about anything not listed.",
    "detail.verify": "Please confirm the images and model details with our team before ordering.",
    "detail.source": "About the product images",
    "detail.related": "Related products",
    "detail.notfound": "Product not found",
    "detail.back": "Back to products",
    "about.eyebrow": "Our brand",
    "about.title": "LANGX HOME",
    "about.sub": "HOME FURNITURE",
    "about.lead": "Founded in 2000, LANGX HOME is a home furniture brand for the Thai market. Explore four bedroom categories with prices in Thai baht, and contact our Bangkok team before ordering.",
    "about.fact1": "Brand",
    "about.fact2": "Market",
    "about.fact3": "Currency",
    "about.fact4": "Categories",
    "about.fact5": "Products listed",
    "about.fact6": "Founded",
    "about.market": "Thailand",
    "about.currency": "Thai baht (฿)",
    "about.panel1": "Our story",
    "about.panel1d": "Get to know LANGX HOME",
    "about.panel2": "Our service",
    "about.panel2d": "How we help you shop",
    "about.li1": "Browse four categories with images and THB prices",
    "about.li2": "Confirm specifications, sizes and stock with our team",
    "about.li3": "Shortlist your favourites to build one enquiry message",
    "about.li4": "Confirm delivery details via LINE or email",
    "about.source": "Product details",
    "contact.eyebrow": "Contact us",
    "contact.title": "Contact & delivery enquiry",
    "contact.desc": "Reach us on LINE or by email for products, availability and delivery. Below you will find our Thailand address, delivery steps and an enquiry form.",
    "contact.info": "Thailand contact",
    "contact.phone": "Phone",
    "contact.line": "LINE",
    "contact.email": "Email",
    "contact.address": "Address",
    "contact.hours": "Business hours",
    "contact.ship": "Delivery enquiry",
    "contact.ship.desc": "Send us the item, quantity and delivery area via LINE or email. We will confirm coverage, fee, lead time and assembly before you order.",
    "contact.form.title": "Product enquiry form",
    "contact.form.desc": "Send your enquiry directly to our team. We will reply by LINE or email at the channel you provide.",
    "form.name": "Your name",
    "form.channel": "Preferred reply channel",
    "form.product": "Product of interest",
    "form.qty": "Quantity",
    "form.area": "Delivery area",
    "form.note": "Additional notes",
    "form.submit": "Send enquiry",
    "form.opt.none": "Not specified",
    "form.opt.list": "Use my enquiry list ({n} items)",
    "form.result": "Your enquiry message",
    "form.copy": "Copy message",
    "form.copied": "Copied",
    "form.demo": "Your enquiry has been sent. Our team will reply through the channel you provided.",
    "form.sent": "Your enquiry has been submitted",
    "form.sending": "Sending your enquiry...",
    "form.error": "Could not send. Please try again or contact us on LINE.",
    "form.successTitle": "Your enquiry has been submitted",
    "form.successDesc": "Our team will reply by LINE or email at the channel you provided.",
    "form.mini": "My enquiry list",
    "form.mini.empty": "Your list is empty",
    "form.mini.use": "Use list in form",
    "form.line.product": "Product",
    "form.line.sku": "Item code",
    "form.line.price": "Price",
    "form.line.qty": "Quantity",
    "form.line.area": "Delivery area",
    "form.line.name": "Contact name",
    "form.line.channel": "Reply channel",
    "form.line.note": "Notes",
    "form.required": "Please enter your name and preferred reply channel",
    "inquiry.eyebrow": "Enquiry list",
    "inquiry.title": "Shortlisted items",
    "inquiry.note": "Saved in this browser only, to help you build an enquiry. It is not an order or payment.",
    "inquiry.clear": "Clear list",
    "inquiry.go": "Enquire now",
    "inquiry.empty": "No items in your list yet",
    "inquiry.remove": "Remove",
    "inquiry.added": "Added to your enquiry list",
    "inquiry.exists": "Already in your list",
    "inquiry.removed": "Removed from your list",
    "inquiry.cleared": "List cleared",
    "footer.nav": "Navigation",
    "footer.cat": "Categories",
    "footer.contact": "Contact",
    "footer.about": "LANGX HOME · HOME FURNITURE · Founded in 2000, serving Thailand with bedroom furniture. Prices in Thai baht (฿).",
    "footer.rights": "LANGX HOME · HOME FURNITURE · Thailand",
    "footer.source": "Languages",
    "footer.disclaimer": "Please confirm product and delivery details via LINE or email before ordering",
    "brand.story": "Founded in 2000, LANGX HOME is a home furniture brand for the Thai market, trading under the LANGX HOME name with the original บ้านเรา / HOME FURNITURE logo. Our current range covers four categories — beds, bedside tables, dressing tables and lounge chairs — with 20 listed products. Every item shows its Thai name, model code, price in Thai baht (฿), size and stock. The site is available in Thai, Chinese and English, with LINE and email support so you can confirm every detail before ordering.",
    "brand.historyNote": "The brand information above is based on the categories, products and contact details currently presented on this site.",
    "brand.timeline.title": "Our journey",
    "brand.timeline.sub": "From 2000 to today, we have continued to develop our bedroom furniture range and service",
    "brand.tl1.t": "2000 · Founded",
    "brand.tl1.d": "LANGX HOME was founded in 2000 under the HOME FURNITURE concept and began trading in home furniture.",
    "brand.tl2.t": "Range expanded",
    "brand.tl2.d": "The range grew into four categories — beds, bedside tables, dressing tables and lounge chairs — covering the main furniture needs of a bedroom.",
    "brand.tl3.t": "Serving Thailand",
    "brand.tl3.d": "Thai product information, prices in baht (฿) and a Bangkok contact address, supported by LINE and email enquiries.",
    "brand.tl4.t": "Today",
    "brand.tl4.d": "The site lists 20 products across four categories and can be browsed in Thai, Chinese and English.",
    "brand.scale.title": "Our scale",
    "brand.scale.desc": "LANGX HOME focuses on bedroom furniture, organising its range and enquiry service around four categories.",
    "brand.scale.1": "4 categories: beds / bedside tables / dressing tables / lounge chairs",
    "brand.scale.2": "20 listed products, all priced in Thai baht (฿)",
    "brand.scale.3": "Local contact address in Bang Khun Thian, Bangkok",
    "brand.scale.4": "Thai / Chinese / English service, with LINE and email support",
    "service.title": "Our service",
    "service.lead": "What you can expect when shopping with LANGX HOME",
    "service.1": "Clear information: images, Thai names, original and promotional prices, SKUs, sizes and stock are shown in full. Ask us about anything not listed.",
    "service.2": "Three languages: browse in Thai, Chinese or English, and reach us on LINE or by email.",
    "service.3": "Confirm before ordering: we help you check colour, size, availability and delivery area.",
    "service.4": "After-sales support: delivery, assembly and product questions are handled via LINE or email.",
    "service.note": "Returns, warranty, delivery fees and lead times are subject to confirmation by our team before ordering.",
    "ship.f1v": "Tell us your delivery address and we will confirm coverage",
    "ship.f2v": "Delivery fee depends on your area — please ask",
    "ship.f3v": "Please confirm the lead time before ordering",
    "ship.f4v": "Ask us whether assembly is available",
    "ship.step.title": "How delivery enquiries work",
    "ship.step1": "Send the item code, quantity and delivery address or area",
    "ship.step2": "We confirm coverage, fee, lead time and assembly",
    "ship.step3": "Once details are agreed, delivery is arranged",
    "ship.addr.label": "Thailand contact address",
    "ship.addr.note": "Reach us on LINE or by email for product and delivery enquiries",
    "about.source.title": "Shopping & delivery",
    "about.source.desc": "From browsing to confirming your order, follow the steps below. Our team will confirm every detail with you.",
    "about.src1": "Browse beds, bedside tables, dressing tables and lounge chairs, with images, Thai names, model codes and prices in baht (฿)",
    "about.src2": "Confirm size, material, availability and specifications with our team before ordering",
    "about.src3": "Add your favourite items to the enquiry list to build one message",
    "about.src4": "Confirm delivery area, fee, lead time and assembly via LINE or email",
    "about.addr.title": "Contact & delivery enquiry",
    "form.line.model": "Model / size",
    "about.src.title": "How to order",
    "about.table": "Product information",
    "service.eyebrow": "Service",
    "about.src.eyebrow": "Shop with confidence",
    "detail.price.label": "Promotional price",
    "form.channel.ph": "Phone / LINE / Email",
    "inquiry.text.title": "Product enquiry",
    "lang.menu": "Choose language",
    "detail.source.desc": "Product images are for reference. Please confirm colours, sizes and details with our team before ordering.",
    "prod.guide.hl": "Key highlights",
    "cat.guide.eyebrow": "BUYING GUIDE",
    "cat.guide.title": "How to choose furniture for your home",
    "cat.faq.title": "Frequently asked questions",
    "cat.guide.cta": "Ask about details and delivery",

  },
  zh: {
    "topbar": "价格以泰铢 (฿) 显示 · LINE 咨询 +66 95 209 6217",
    "nav.home": "首页",
    "nav.shop": "商品",
    "nav.about": "品牌介绍",
    "nav.contact": "联系我们",
    "nav.inquiry": "咨询清单",
    "nav.ask": "立即询盘",
    "drawer.foot": "LANGX HOME · HOME FURNITURE · 泰铢 (฿) 标价",
    "quick.shop": "商品",
    "quick.inquiry": "清单",
    "quick.contact": "咨询",
    "search.placeholder": "搜索商品名称或商品编号...",
    "home.badge": "HOME FURNITURE · 泰国市场",
    "home.th": "为家挑选家具 · 卧室系列",
    "home.lead": "床、床头柜、梳妆台与休闲椅，提供商品图片、材质、尺寸与泰铢 (฿) 价格。任何细节都可随时向客服咨询。",
    "home.cta1": "浏览商品",
    "home.cta2": "配送咨询",
    "home.fact1": "商品品类",
    "home.fact2": "商品条目",
    "home.fact3": "标价币种",
    "home.cat.eyebrow": "商品分类",
    "home.cat.title": "按分类浏览",
    "home.cat.desc": "按床、床头柜、梳妆台与休闲椅分类浏览，数量为当前在售条目",
    "home.feat.eyebrow": "精选商品",
    "home.feat.title": "精选商品",
    "home.feat.desc": "按分类查看商品图片、型号与泰铢价格",
    "home.viewall": "查看全部商品",
    "notice.title": "下单前须知",
    "notice.desc": "几个简单步骤，帮你把商品细节与配送安排确认清楚",
    "notice.p1": "商品信息清晰",
    "notice.p1d": "商品图片、泰文名称、型号、泰铢价格、尺寸与库存均如实呈现",
    "notice.p2": "下单前确认",
    "notice.p2d": "颜色、尺寸、库存、运费、时效与组装细节，请通过 LINE 或邮箱与客服确认",
    "notice.p3": "咨询入口",
    "notice.p3d": "把意向商品加入咨询清单，一次生成询盘内容发给客服",
    "ship.eyebrow": "配送咨询",
    "ship.title": "泰国本地配送 · 下单前请先咨询",
    "ship.desc": "联系地址位于曼谷 Bang Khun Thian 区。下单前请把意向商品、数量与收货区域通过 LINE 或邮箱发给客服，确认配送范围、运费、时效以及是否需要组装后再确认订单。",
    "ship.f1": "配送区域",
    "ship.f2": "配送费用",
    "ship.f3": "配送时效",
    "ship.f4": "安装服务",
    "ship.cta": "前往咨询",
    "home.about.eyebrow": "关于品牌",
    "home.about.title": "LANGX HOME",
    "home.about.desc": "LANGX HOME 创立于 2000 年，面向泰国市场提供四大品类卧室家具，展示泰文名称、泰铢价格与规格，并提供 LINE 与邮箱咨询。",
    "home.about.cta": "了解品牌",
    "ph.box": "未列出的信息请向客服咨询",
    "ph.tba": "详询客服",
    "ph.fill": "请通过 LINE 或邮箱联系",
    "ph.ask": "请向客服确认",
    "ph.none": "暂无更多记录",
    "card.detail": "查看详情",
    "card.add": "加入清单",
    "card.ask": "价格待询",
    "card.unit": "泰铢 (฿)",
    "card.size": "尺寸",
    "card.material": "材质",
    "card.matWood": "木质结构",
    "card.matTba": "材质请咨询客服",
    "card.stock": "库存",
    "card.stockAsk": "请咨询库存",
    "card.placeholder": "详情请咨询",
    "card.verify": "规格以客服确认为准",
    "shop.eyebrow": "全部商品",
    "shop.title": "家具商品",
    "shop.desc": "支持搜索、分类筛选与价格排序，全部价格以泰铢 (฿) 显示",
    "shop.search": "搜索商品",
    "shop.cat": "分类",
    "shop.all": "全部",
    "shop.sort": "排序",
    "shop.sort.default": "推荐",
    "shop.sort.low": "价格从低到高",
    "shop.sort.high": "价格从高到低",
    "shop.sort.name": "名称",
    "shop.reset": "清空筛选",
    "shop.results": "共 {n} 款商品",
    "shop.empty": "未找到商品",
    "shop.empty.desc": "换个关键词，或选择其他分类试试",
    "shop.filter": "筛选",
    "shop.currency": "全部价格以泰铢 (฿) 显示，下单前请与客服确认",
    "shop.chip.q": "关键词",
    "shop.chip.cat": "分类",
    "detail.imgs": "商品图片",
    "detail.spec": "商品信息",
    "detail.material": "材质",
    "detail.size": "尺寸",
    "detail.stock": "可用库存",
    "detail.code": "商品编号 (SKU)",
    "detail.spu": "分组编号 (SPU)",
    "detail.imgcount": "商品图片数",
    "detail.variants": "其他可选规格",
    "detail.variant.note": "以上规格仅供参考，实际可选规格请与客服确认",
    "detail.novariant": "暂无其他规格记录，详情请咨询客服",
    "detail.add": "加入咨询清单",
    "detail.ask": "询盘此商品",
    "detail.disclaimer": "价格、材质与尺寸请以客服最终确认为准，未标注项可随时咨询",
    "detail.verify": "该商品的图片与型号细节，请在下单前与客服确认",
    "detail.source": "关于商品图片",
    "detail.related": "同类商品",
    "detail.notfound": "未找到该商品",
    "detail.back": "返回商品列表",
    "about.eyebrow": "关于品牌",
    "about.title": "LANGX HOME",
    "about.sub": "HOME FURNITURE",
    "about.lead": "LANGX HOME 创立于 2000 年，是面向泰国市场的家居家具品牌。网站提供四大品类商品、泰铢标价与曼谷本地联系方式，方便客户在下单前咨询。",
    "about.fact1": "网站名称",
    "about.fact2": "目标市场",
    "about.fact3": "标价币种",
    "about.fact4": "商品品类",
    "about.fact5": "商品条目",
    "about.fact6": "成立年份",
    "about.market": "泰国",
    "about.currency": "泰铢 (฿)",
    "about.panel1": "品牌与由来",
    "about.panel1d": "认识 LANGX HOME",
    "about.panel2": "服务承诺",
    "about.panel2d": "我们如何协助你选购",
    "about.li1": "浏览四大品类商品，查看图片与泰铢价格",
    "about.li2": "向客服确认规格、尺寸与库存",
    "about.li3": "把意向商品加入清单，一次生成询盘内容",
    "about.li4": "通过 LINE 或邮箱确认配送细节",
    "about.source": "商品详情",
    "contact.eyebrow": "联系我们",
    "contact.title": "联系方式与配送咨询",
    "contact.desc": "可通过 LINE 或邮箱咨询商品、库存与配送细节。下方为泰国本地联系地址、配送咨询说明与询盘表单。",
    "contact.info": "泰国本地联系方式",
    "contact.phone": "电话",
    "contact.line": "LINE ID",
    "contact.email": "邮箱",
    "contact.address": "地址",
    "contact.hours": "营业时间",
    "contact.ship": "配送信息咨询",
    "contact.ship.desc": "请把商品编号、数量与收货区域通过 LINE 或邮箱发给客服，下单前确认配送范围、运费、时效与组装服务。",
    "contact.form.title": "商品询盘表单",
    "contact.form.desc": "填写后直接发送给客服，我们会通过你留下的 LINE 或邮箱回复",
    "form.name": "联系人",
    "form.channel": "回复方式（电话 / LINE / 邮箱）",
    "form.product": "意向商品",
    "form.qty": "数量",
    "form.area": "配送区域",
    "form.note": "补充说明",
    "form.submit": "提交询盘",
    "form.opt.none": "未指定",
    "form.opt.list": "使用咨询清单（{n} 款）",
    "form.result": "已生成的询盘内容",
    "form.copy": "复制内容",
    "form.copied": "已复制",
    "form.demo": "询盘已发送，客服会通过你留下的渠道回复",
    "form.sent": "询盘已提交",
    "form.sending": "正在提交询盘...",
    "form.error": "提交失败，请重试或通过 LINE 联系我们",
    "form.successTitle": "询盘已提交",
    "form.successDesc": "客服会通过你留下的 LINE 或邮箱回复",
    "form.mini": "我的咨询清单",
    "form.mini.empty": "清单中还没有商品",
    "form.mini.use": "把清单带入表单",
    "form.line.product": "商品",
    "form.line.sku": "商品编号",
    "form.line.price": "价格",
    "form.line.qty": "数量",
    "form.line.area": "配送区域",
    "form.line.name": "联系人",
    "form.line.channel": "回复方式",
    "form.line.note": "补充说明",
    "form.required": "请填写联系人与回复方式",
    "inquiry.eyebrow": "咨询清单",
    "inquiry.title": "意向商品",
    "inquiry.note": "清单仅保存在本机浏览器，用于生成询盘内容，不是下单或支付",
    "inquiry.clear": "清空清单",
    "inquiry.go": "前往咨询",
    "inquiry.empty": "咨询清单还没有商品",
    "inquiry.remove": "移除",
    "inquiry.added": "已加入咨询清单",
    "inquiry.exists": "该商品已在清单中",
    "inquiry.removed": "已从清单移除",
    "inquiry.cleared": "清单已清空",
    "footer.nav": "主导航",
    "footer.cat": "商品分类",
    "footer.contact": "联系方式",
    "footer.about": "LANGX HOME · HOME FURNITURE · 创立于 2000 年，面向泰国市场提供家居家具，价格以泰铢 (฿) 显示",
    "footer.rights": "LANGX HOME · HOME FURNITURE · Thailand",
    "footer.source": "服务语言",
    "footer.disclaimer": "下单前请通过 LINE 或邮箱与客服确认商品与配送细节",
    "brand.story": "LANGX HOME 创立于 2000 年，是面向泰国市场的家居家具品牌，沿用「LANGX HOME」名称与原版「บ้านเรา / HOME FURNITURE」logo。目前在售商品涵盖床、床头柜、梳妆台与休闲椅四大品类共 20 款，每件均展示泰文名称、型号、泰铢 (฿) 价格、尺寸与库存，并提供泰文、中文、英文三种语言界面与 LINE / 邮箱咨询，方便客户在下单前核对细节。",
    "brand.historyNote": "以上品牌信息依据本站现有商品品类、在售条目与联系方式整理。",
    "service.title": "服务承诺",
    "service.lead": "在 LANGX HOME 选购时，你可以获得以下服务",
    "service.1": "信息如实呈现：商品图、泰文名称、原价与促销价、SKU、尺寸与库存均如实展示；未标注项可向客服咨询。",
    "service.2": "三语咨询：网站支持泰文 / 中文 / 英文界面，可通过 LINE 或邮箱联系。",
    "service.3": "下单前核对：按客户提供的信息协助确认颜色、尺寸、库存与配送区域。",
    "service.4": "售后跟进：配送、安装与商品相关问题可通过 LINE 或邮箱联系，由专人回复。",
    "service.note": "退换货、保修、运费与配送时效等条款，请以下单前客服确认为准。",
    "ship.f1v": "请提供收货地址，由客服确认配送范围",
    "ship.f2v": "运费按收货区域计算，请向客服确认",
    "ship.f3v": "配送时效请在下单前与客服确认",
    "ship.f4v": "是否提供组装服务，请咨询客服",
    "ship.step.title": "配送咨询流程",
    "ship.step1": "提供商品编号、数量与收货地址 / 区域",
    "ship.step2": "客服确认配送范围、运费、时效与是否提供组装",
    "ship.step3": "双方确认细节后再安排发货",
    "ship.addr.label": "泰国联系地址",
    "ship.addr.note": "欢迎通过 LINE 或邮箱咨询商品与配送细节",
    "about.source.title": "选购与配送咨询",
    "about.source.desc": "从浏览商品到确认订单，按下面的步骤完成；所有细节由客服与你确认。",
    "about.src1": "按床、床头柜、梳妆台与休闲椅浏览，查看图片、泰文名称、型号与泰铢 (฿) 价格",
    "about.src2": "下单前向客服确认尺寸、材质、库存与规格",
    "about.src3": "把意向商品加入咨询清单，一次生成询盘内容",
    "about.src4": "通过 LINE 或邮箱确认配送区域、运费、时效与组装服务",
    "about.addr.title": "联系方式与配送咨询",
    "form.line.model": "型号 / 规格",
    "about.src.title": "如何选购",
    "about.table": "商品信息",
    "service.eyebrow": "服务说明",
    "about.src.eyebrow": "选购与咨询",
    "brand.timeline.title": "发展历程",
    "brand.timeline.sub": "从 2000 年创立至今，围绕卧室家具持续完善品类与服务",
    "brand.tl1.t": "2000 · 品牌创立",
    "brand.tl1.d": "LANGX HOME 于 2000 年创立，以 HOME FURNITURE 为定位，开始经营家居家具。",
    "brand.tl2.t": "品类拓展",
    "brand.tl2.d": "逐步形成床、床头柜、梳妆台与休闲椅四大品类，覆盖卧室主要家具需求。",
    "brand.tl3.t": "深耕泰国本地市场",
    "brand.tl3.d": "以泰文商品信息、泰铢 (฿) 标价与曼谷本地联系地址服务客户，并提供 LINE 与邮箱咨询。",
    "brand.tl4.t": "现在",
    "brand.tl4.d": "网站提供 4 大品类、20 款在售商品，支持泰文、中文与英文三种语言浏览与咨询。",
    "brand.scale.title": "经营规模",
    "brand.scale.desc": "LANGX HOME 以卧室家具为核心，围绕四大品类组织商品与咨询服务。",
    "brand.scale.1": "4 大品类：床 / 床头柜 / 梳妆台 / 休闲椅",
    "brand.scale.2": "20 款在售商品，统一以泰铢 (฿) 标价",
    "brand.scale.3": "曼谷 Bang Khun Thian 区本地联系地址",
    "brand.scale.4": "泰文 / 中文 / 英文三语服务，LINE 与邮箱咨询",
    "detail.price.label": "促销价",
    "form.channel.ph": "电话 / LINE / 邮箱",
    "inquiry.text.title": "商品询盘",
    "lang.menu": "选择语言",
    "detail.source.desc": "商品图片供选款参考，颜色、尺寸与细节请在下单前与客服确认",
    "prod.guide.hl": "商品亮点",
    "cat.guide.eyebrow": "选购指南",
    "cat.guide.title": "如何为你的家挑选家具",
    "cat.faq.title": "常见问题",
    "cat.guide.cta": "咨询详情与配送"
  }
};

/* =======================================================================
   4. 状态与工具
   ======================================================================= */
const state = {
  lang: ['th', 'en', 'zh'].indexOf(localStorage.getItem('langx.lang')) >= 0
         ? localStorage.getItem('langx.lang') : 'th',
  inquiry: safeParse(localStorage.getItem('langx.inquiry'), []),
  shop: { cat: 'all', q: '', sort: 'default' },
  galleryIndex: 0,
  lightbox: { images: [], index: 0 },
  formDraft: null
};

function safeParse(str, fallback) {
  try { return JSON.parse(str) || fallback; } catch (e) { return fallback; }
}
function t(key, vars) {
  let s = (I18N[state.lang] && I18N[state.lang][key]) || I18N.th[key] || I18N.zh[key] || key;
  if (vars) Object.keys(vars).forEach(k => { s = s.split('{' + k + '}').join(vars[k]); });
  return s;
}
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}
function thb(n) { return '฿' + Number(n).toLocaleString('en-US'); }
function catById(id) { return DATA.categories.find(c => c.id === id) || DATA.categories[0]; }
function byId(id) { return DATA.products.find(p => p.id === id); }
function catName(c) { return c[state.lang] || c.th; }
function catContent(catId) {
  const all = window.LANGX_CATEGORY_CONTENT || {};
  const doc = all[catId];
  if (!doc) return null;
  return doc[state.lang] || doc.th || null;
}
function materialText(p) {
  const m = p.material || {};
  return m[state.lang] || m.th || t('ph.ask');
}
function productDoc(p) {
  if (!p) return null;
  const all = window.LANGX_PRODUCT_CONTENT || {};
  const doc = all[p.id];
  if (!doc) return null;
  return doc[state.lang] || doc.th || null;
}
function productTitle(p) {
  if (!p) return '';
  const doc = productDoc(p);
  if (doc && doc.name) return doc.name;
  if (state.lang === 'th') return p.titleTh || p.code || p.id;
  const cat = catName(catById(p.category));
  const code = p.nameCode || p.code || p.id;
  return code + (cat ? ' · ' + cat : '');
}
function imgOf(p, i) { return p.images[i] || p.images[0]; }
function sizeOrTba(p) { return p.size ? esc(p.size) : t('ph.tba'); }
function stockText(p) {
  if (p.stock == null) return t('ph.tba');
  if (p.stock === 0) return t('card.stockAsk');
  return t('card.stock') + ' ' + p.stock;
}

/* 真实 URL 路由：/{lang}/{view}/{slug}/，不使用 # 片段切换内容 */
const LANG_CODES = ['th', 'en', 'zh'];
const HTML_LANG = { th: 'th', en: 'en', zh: 'zh-CN' };
let currentRoute = { lang: 'th', view: 'home', parts: [], params: new URLSearchParams(), pathname: '/th/' };

function buildPath(lang, view, parts, query) {
  const seg = ['', lang];
  if (view === 'shop') {
    seg.push('shop');
    if (parts && parts[0]) seg.push(parts[0]);
  } else if (view === 'products') {
    seg.push('products');
    if (parts && parts[0]) seg.push(parts[0]);
  } else if (view === 'about' || view === 'contact') {
    seg.push(view);
  }
  let path = seg.join('/') + '/';
  if (query) path += '?' + String(query).replace(/^\?/, '');
  return path;
}

function legacyHashToPath(hash, lang) {
  const raw = String(hash || '').replace(/^#/, '');
  const qi = raw.indexOf('?');
  const path = qi >= 0 ? raw.slice(0, qi) : raw;
  const query = qi >= 0 ? raw.slice(qi + 1) : '';
  const segs = path.split('/').filter(Boolean);
  const params = new URLSearchParams(query);
  if (!segs.length) return buildPath(lang, 'home');
  if (segs[0] === 'shop') {
    const cat = params.get('cat');
    const parts = cat && cat !== 'all' ? [cat] : [];
    const rest = new URLSearchParams();
    if (params.get('q')) rest.set('q', params.get('q'));
    if (params.get('sort')) rest.set('sort', params.get('sort'));
    return buildPath(lang, 'shop', parts, rest.toString());
  }
  if (segs[0] === 'product' && segs[1]) return buildPath(lang, 'products', [segs[1]]);
  if (segs[0] === 'about' || segs[0] === 'contact') return buildPath(lang, segs[0], [], query);
  return buildPath(lang, 'home');
}

function parseLocation() {
  if ((location.hash || '').indexOf('#/') === 0) {
    history.replaceState(null, '', legacyHashToPath(location.hash, state.lang));
  }
  let segs = location.pathname.split('/').filter(Boolean);
  let lang = LANG_CODES.indexOf(segs[0]) >= 0 ? segs.shift() : null;
  if (!lang) {
    lang = LANG_CODES.indexOf(localStorage.getItem('langx.lang')) >= 0
      ? localStorage.getItem('langx.lang') : 'th';
    history.replaceState(null, '', buildPath(lang, segs[0] || 'home', segs.slice(1), location.search.slice(1)));
  }
  state.lang = lang;
  localStorage.setItem('langx.lang', lang);
  const params = new URLSearchParams(location.search.replace(/^\?/, ''));
  let view = 'home';
  let parts = [];
  if (segs[0] === 'shop') { view = 'shop'; parts = segs[1] ? [segs[1]] : []; }
  else if (segs[0] === 'products') { view = 'products'; parts = segs[1] ? [segs[1]] : []; }
  else if (segs[0] === 'about' || segs[0] === 'contact') { view = segs[0]; }
  currentRoute = { lang: lang, view: view, parts: parts, params: params, pathname: location.pathname };
  return currentRoute;
}

function rewriteLinks(root) {
  root.querySelectorAll('a[href^="#/"]').forEach(a => {
    a.setAttribute('href', legacyHashToPath(a.getAttribute('href'), state.lang));
  });
}

function navigate(url, replace) {
  if (replace) history.replaceState(null, '', url);
  else history.pushState(null, '', url);
  render();
}

function absUrl(path) { return location.origin + path; }

function materialShort(p) { return materialText(p); }
function priceHTML(p) {
  if (p.price == null) {
    return '<div class="price"><span class="price-ask">' + t('card.ask') + '</span><span class="price-unit">' + t('card.unit') + '</span></div>';
  }
  const old = (p.listPrice && p.listPrice > p.price) ? '<del>' + thb(p.listPrice) + '</del>' : '';
  return '<div class="price"><strong>' + thb(p.price) + '</strong>' + old +
         '<span class="price-unit">' + t('card.unit') + '</span></div>';
}
function discount(p) {
  if (!p.price || !p.listPrice || p.listPrice <= p.price) return '';
  return '<span class="sale-badge">-' + Math.round((1 - p.price / p.listPrice) * 100) + '%</span>';
}
function breadcrumb(items) {
  return '<nav class="breadcrumb">' + items.map((it, i) =>
    (i ? '<span class="sep">/</span>' : '') +
    (it.href ? '<a href="' + it.href + '">' + esc(it.label) + '</a>' : '<span>' + esc(it.label) + '</span>')
  ).join('') + '</nav>';
}
function sectionHead(eyebrow, title, desc, extra) {
  return '<div class="section-head reveal"><div><span class="eyebrow">' + esc(eyebrow) + '</span>' +
    '<h2>' + esc(title) + '</h2>' + (desc ? '<p>' + esc(desc) + '</p>' : '') + '</div>' +
    (extra || '') + '</div>';
}

/* =======================================================================
   5. 公共组件
   ======================================================================= */
function productCard(p) {
  const c = catById(p.category);
  const main = esc(p.titleTh);
  const sub = esc(p.nameCode);
  const code = p.hasData ? esc(p.code) : '—';
  const tags = '<span class="tag">' + esc(t('card.size')) + ': ' + sizeOrTba(p) + '</span>' +
               '<span class="tag">' + esc(t('card.material')) + ': ' + esc(materialShort(p)) + '</span>';
  return '<article class="product-card reveal">' +
    '<a class="product-media" href="#/product/' + esc(p.id) + '">' +
      '<img loading="lazy" decoding="async" src="' + esc(imgOf(p, 0).url) + '" alt="' + main + '">' +
      discount(p) +
      (p.hasData ? '' : '<span class="ph-badge">' + esc(t('card.placeholder')) + '</span>') +
    '</a>' +
    '<div class="product-body">' +
      '<div class="product-cat">' + esc(catName(c)) + ' · ' + esc(c.en) + '</div>' +
      '<a class="product-title th" href="#/product/' + esc(p.id) + '">' + main + '</a>' +
      '<div class="product-sub th" title="' + sub + '">' + sub + '</div>' +
      '<div class="product-specs">' + tags + '</div>' +
      '<div class="product-price-row">' + priceHTML(p) +
        '<button class="add-btn" type="button" data-add="' + esc(p.id) + '" title="' + esc(t('card.add')) + '">' +
          '<span data-icon="plus"></span><span>' + esc(t('card.add')) + '</span></button>' +
      '</div>' +
      '<a class="product-link" href="#/product/' + esc(p.id) + '">' + esc(t('card.detail')) +
        ' <span data-icon="arrowRight"></span></a>' +
    '</div>' +
  '</article>';
}

function catCard(c) {
  return '<a class="cat-card reveal" href="#/shop?cat=' + esc(c.id) + '">' +
    '<div class="cat-img"><img loading="lazy" decoding="async" src="' + esc(c.cover) + '" alt="' + esc(catName(c)) + '"></div>' +
    '<div class="cat-meta"><span class="cat-arrow" data-icon="arrowRight"></span>' +
      '<h3 class="th">' + esc(catName(c)) + '</h3>' +
      '<span>' + esc(c.en) + ' · ' + c.count + ' ' + esc(t('home.fact2')) + '</span>' +
    '</div></a>';
}

function shippingFields() {
  const rows = [
    ['truck', 'ship.f1', 'ship.f1v', SITE_CONFIG.shippingArea],
    ['tag', 'ship.f2', 'ship.f2v', SITE_CONFIG.shippingFee],
    ['clock', 'ship.f3', 'ship.f3v', SITE_CONFIG.shippingTime],
    ['box', 'ship.f4', 'ship.f4v', SITE_CONFIG.installation]
  ];
  return rows.map(r =>
    '<div class="shipping-card"><div class="sc-top"><span data-icon="' + r[0] + '"></span>' + esc(t(r[1])) + '</div>' +
    '<div class="sc-value">' + (r[3] ? esc(r[3]) : esc(t(r[2]))) + '</div></div>'
  ).join('');
}

function stepList() {
  return '<ol class="step-list">' + ['ship.step1', 'ship.step2', 'ship.step3'].map((k, i) =>
    '<li><span class="step-no">' + (i + 1) + '</span><span class="th">' + esc(t(k)) + '</span></li>'
  ).join('') + '</ol>';
}

function addressCard() {
  return '<div class="address-card"><div class="ac-label"><span data-icon="pin"></span>' +
    esc(t('ship.addr.label')) + '</div>' +
    '<div class="ac-value th">' + esc(SITE_CONFIG.contactAddress) + '</div>' +
    '<div class="ac-contact"><span data-icon="chat"></span>LINE: ' + esc(SITE_CONFIG.contactLine) +
    '<span data-icon="mail"></span>' + esc(SITE_CONFIG.contactEmail) + '</div>' +
    '<p class="fineprint">' + esc(t('ship.addr.note')) + '</p></div>';
}

function contactMini() {
  return '<div class="contact-mini"><span data-icon="chat"></span>LINE: ' + esc(SITE_CONFIG.contactLine) +
    '<span data-icon="mail"></span>' + esc(SITE_CONFIG.contactEmail) + '</div>';
}

function promiseGrid() {
  return '<div class="promise-grid">' + ['service.1', 'service.2', 'service.3', 'service.4'].map((k, i) =>
    '<div class="promise-card"><span class="pc-no">0' + (i + 1) + '</span>' +
    '<p class="th">' + esc(t(k)) + '</p></div>'
  ).join('') + '</div>';
}

/* =======================================================================
   6. 页面：首页
   ======================================================================= */
function renderHome() {
  const heroShots = (DATA.heroImages && DATA.heroImages.length)
    ? DATA.heroImages : [DATA.categories[0].cover];
  const heroLayers = heroShots.map((u, i) =>
    '<img class="hero-bg' + (i === 0 ? ' is-first' : '') + '" src="' + esc(u) +
    '" alt="" aria-hidden="true" style="--hi:' + i + '">').join('');
  let featured = [];
  DATA.categories.forEach(c => {
    featured = featured.concat(DATA.products.filter(p => p.category === c.id && p.hasData).slice(0, 2));
  });
  if (featured.length < 8) {
    DATA.products.forEach(p => {
      if (featured.length < 8 && featured.indexOf(p) < 0) featured.push(p);
    });
  }
  featured = featured.slice(0, 8);

  return '' +
  '<section class="hero hero-full"><div class="hero-media">' + heroLayers + '<div class="hero-shade"></div></div>' +
    '<div class="container hero-inner">' +
      '<div class="hero-copy reveal">' +
        '<div class="hero-brandline">' +
          '<img class="hero-mark" src="' + esc(DATA.logo) + '" alt="LANGX HOME logo">' +
          '<span class="eyebrow">' + esc(t('home.badge')) + '</span>' +
        '</div>' +
        '<h1>LANGX HOME</h1>' +
        '<div class="hero-th th">' + esc(t('home.th')) + '</div>' +
        '<p class="hero-lead th">' + esc(t('home.lead')) + '</p>' +
        '<div class="hero-actions">' +
          '<a class="btn btn-primary" href="#/shop">' + esc(t('home.cta1')) + ' <span data-icon="arrowRight"></span></a>' +
          '<a class="btn btn-outline" href="#/contact">' + esc(t('home.cta2')) + '</a>' +
        '</div>' +
        '<div class="hero-facts">' +
          '<div class="hero-fact"><strong>' + DATA.categories.length + '</strong><span>' + esc(t('home.fact1')) + '</span></div>' +
          '<div class="hero-fact"><strong>' + DATA.products.length + '</strong><span>' + esc(t('home.fact2')) + '</span></div>' +
          '<div class="hero-fact"><strong>฿</strong><span>' + esc(t('home.fact3')) + ' · THB</span></div>' +
        '</div>' +
      '</div>' +
    '</div></section>' +

  '<section class="section cat-section"><div class="container">' +
    sectionHead(t('home.cat.eyebrow'), t('home.cat.title'), t('home.cat.desc')) +
    '<div class="cat-grid">' + DATA.categories.map(catCard).join('') + '</div>' +
  '</div></section>' +

  '<section class="section"><div class="container">' +
    sectionHead(t('home.feat.eyebrow'), t('home.feat.title'), t('home.feat.desc')) +
    '<div class="product-grid">' + featured.map(productCard).join('') + '</div>' +
    '<div class="section-cta"><a class="btn btn-outline" href="#/shop">' + esc(t('home.viewall')) +
      ' <span data-icon="arrowRight"></span></a></div>' +
  '</div></section>' +

  '<section class="section tight"><div class="container"><div class="notice reveal">' +
    '<div class="notice-icon"><span data-icon="info"></span></div>' +
    '<div style="flex:1"><h3>' + esc(t('notice.title')) + '</h3><p>' + esc(t('notice.desc')) + '</p>' +
      '<div class="notice-points">' +
        '<div><b>' + esc(t('notice.p1')) + '</b>' + esc(t('notice.p1d')) + '</div>' +
        '<div><b>' + esc(t('notice.p2')) + '</b>' + esc(t('notice.p2d')) + '</div>' +
        '<div><b>' + esc(t('notice.p3')) + '</b>' + esc(t('notice.p3d')) + '</div>' +
      '</div></div></div></div></section>' +

  '<section class="section shipping-section"><div class="container shipping-grid">' +
    '<div class="shipping-copy reveal"><span class="eyebrow">' + esc(t('ship.eyebrow')) + '</span>' +
      '<h2 class="th">' + esc(t('ship.title')) + '</h2><p class="th">' + esc(t('ship.desc')) + '</p>' +
      '<a class="btn btn-primary" href="#/contact">' + esc(t('ship.cta')) + ' <span data-icon="arrowRight"></span></a>' +
      contactMini() + '</div>' +
    '<div class="shipping-cards reveal">' + shippingFields() + '</div>' +
  '</div></section>' +

  '<section class="section"><div class="container about-teaser-grid">' +
    '<img class="reveal" src="' + esc(DATA.logo) + '" alt="LANGX HOME logo">' +
    '<div class="about-teaser reveal"><span class="eyebrow">' + esc(t('home.about.eyebrow')) + '</span>' +
      '<h2>' + esc(t('home.about.title')) + '</h2><p class="th">' + esc(t('home.about.desc')) + '</p>' +
      '<div class="info-note th">' + esc(t('service.lead')) + '</div>' +
      contactMini() +
      '<a class="btn btn-outline" href="#/about">' + esc(t('home.about.cta')) + '</a></div>' +
  '</div></section>';
}

/* =======================================================================
   7. 页面：商品分类与列表
   ======================================================================= */
function filteredProducts() {
  const q = state.shop.q.trim().toLowerCase();
  let list = DATA.products.filter(p => {
    if (state.shop.cat !== 'all' && p.category !== state.shop.cat) return false;
    if (!q) return true;
    return [p.titleTh, p.nameCode, p.code, p.spu, p.xlsxSku, catById(p.category).th, catById(p.category).zh, catById(p.category).en]
      .join(' ').toLowerCase().indexOf(q) >= 0;
  });
  const s = state.shop.sort;
  if (s === 'low') list.sort((a, b) => (a.price == null ? Infinity : a.price) - (b.price == null ? Infinity : b.price));
  else if (s === 'high') list.sort((a, b) => (b.price || -1) - (a.price || -1));
  else if (s === 'name') list.sort((a, b) => (a.nameCode || '').localeCompare(b.nameCode || ''));
  else list.sort((a, b) => (b.hasData ? 1 : 0) - (a.hasData ? 1 : 0));
  return list;
}

function renderShopGrid() {
  const grid = document.getElementById('shopGrid');
  if (!grid) return;
  const list = filteredProducts();
  grid.innerHTML = list.length
    ? list.map(productCard).join('')
    : '<div class="empty-state" style="grid-column:1/-1"><div><span data-icon="search"></span></div>' +
      '<h3>' + esc(t('shop.empty')) + '</h3><p>' + esc(t('shop.empty.desc')) + '</p></div>';
  const count = document.getElementById('resultCount');
  if (count) count.innerHTML = esc(t('shop.results', { n: list.length })).replace(String(list.length), '<b>' + list.length + '</b>');
  const chips = document.getElementById('activeChips');
  if (chips) {
    let h = '';
    if (state.shop.q) h += '<span class="chip">' + esc(t('shop.chip.q')) + ': ' + esc(state.shop.q) +
      ' <button type="button" data-clear="q">&times;</button></span>';
    if (state.shop.cat !== 'all') h += '<span class="chip">' + esc(t('shop.chip.cat')) + ': ' +
      esc(catName(catById(state.shop.cat))) + ' <button type="button" data-clear="cat">&times;</button></span>';
    chips.innerHTML = h;
  }
  mountIcons(grid);
  mountIcons(chips || document);
  observeReveals();
}

function renderCategoryGuide(catId) {
  const doc = catContent(catId);
  if (!doc) return '';
  const secs = (doc.sections || []).map((s, i) => {
    const pArr = Array.isArray(s.p) ? s.p : (s.p ? [s.p] : []);
    const uArr = Array.isArray(s.ul) ? s.ul : (s.ul ? [s.ul] : []);
    const paras = pArr.map(x => '<p class="cg-p th">' + esc(x) + '</p>').join('');
    const list = uArr.length
      ? '<ul class="cg-list">' + uArr.map(x => '<li class="th">' + esc(x) + '</li>').join('') + '</ul>'
      : '';
    let table = '';
    if (s.table) {
      table = '<div class="cg-table-wrap"><table class="cg-table"><thead><tr>' +
        s.table.head.map(h => '<th class="th">' + esc(h) + '</th>').join('') +
        '</tr></thead><tbody>' +
        s.table.rows.map(row => '<tr>' + row.map(cell => '<td class="th">' + esc(cell) + '</td>').join('') + '</tr>').join('') +
        '</tbody></table></div>';
    }
    return '<div class="cg-block reveal"><h3 class="cg-h3 th">' + esc(s.h) + '</h3>' + paras + list + table + '</div>';
  }).join('');
  const faq = (doc.faq || []).map(f =>
    '<div class="cg-faq-item reveal"><h4 class="th">' + esc(f.q) + '</h4><p class="th">' + esc(f.a) + '</p></div>'
  ).join('');
  return '' +
  '<section class="section category-guide"><div class="container">' +
    '<div class="cg-head reveal"><span class="eyebrow">' + esc(t('cat.guide.eyebrow')) + '</span>' +
      '<h2 class="th">' + esc(t('cat.guide.title')) + '</h2>' +
      '<p class="cg-lead th">' + esc(doc.lead) + '</p></div>' +
    '<div class="cg-body">' + secs + '</div>' +
    (faq ? '<div class="cg-faq"><h3 class="th">' + esc(t('cat.faq.title')) + '</h3><div class="cg-faq-grid">' + faq + '</div></div>' : '') +
    '<div class="cg-cta"><a class="btn btn-primary" href="' + esc(buildPath(state.lang, 'contact')) + '">' +
      esc(t('cat.guide.cta')) + '<span data-icon="arrowRight"></span></a></div>' +
  '</div></section>';
}

function renderShop() {
  const catRadios = '<label class="' + (state.shop.cat === 'all' ? 'active' : '') + '">' +
      '<input type="radio" name="shopCat" value="all" ' + (state.shop.cat === 'all' ? 'checked' : '') + '>' +
      esc(t('shop.all')) + '<span class="cf-count">' + DATA.products.length + '</span></label>' +
    DATA.categories.map(c => '<label class="' + (state.shop.cat === c.id ? 'active' : '') + '">' +
      '<input type="radio" name="shopCat" value="' + esc(c.id) + '" ' + (state.shop.cat === c.id ? 'checked' : '') + '>' +
      esc(catName(c)) + '<span class="cf-count">' + c.count + '</span></label>').join('');

  const curCat = state.shop.cat !== 'all' ? catById(state.shop.cat) : null;
  const catDoc = curCat ? catContent(curCat.id) : null;
  const headTitle = curCat ? catName(curCat) : t('shop.title');
  const headDesc = catDoc ? catDoc.lead : t('shop.desc');

  return '' +
  '<section class="page-head"><div class="container">' +
    breadcrumb([{ label: t('nav.home'), href: buildPath(state.lang, 'home') }, { label: t('shop.eyebrow') }]) +
    '<div class="page-head-row"><div><span class="eyebrow">' + esc(t('shop.eyebrow')) + '</span>' +
      '<h1 class="th">' + esc(headTitle) + '</h1><p class="th">' + esc(headDesc) + '</p></div></div>' +
  '</div></section>' +
  '<section class="section tight"><div class="container">' +
    '<button class="btn btn-outline btn-sm mobile-filter-toggle" type="button" id="filterToggle">' +
      '<span data-icon="filter"></span> ' + esc(t('shop.filter')) + '</button>' +
    '<div class="shop-layout">' +
      '<aside class="shop-side" id="shopSide">' +
        '<div class="filter-block"><h4>' + esc(t('shop.search')) + '</h4>' +
          '<div class="filter-search"><span data-icon="search"></span>' +
          '<input class="field" id="shopSearch" type="search" placeholder="' + esc(t('search.placeholder')) + '" value="' + esc(state.shop.q) + '"></div></div>' +
        '<div class="filter-block"><h4>' + esc(t('shop.cat')) + '</h4>' +
          '<div class="cat-filter">' + catRadios + '</div></div>' +
        '<div class="filter-block"><h4>' + esc(t('shop.sort')) + '</h4>' +
          '<select class="field" id="shopSort">' +
            ['default', 'low', 'high', 'name'].map(k => '<option value="' + k + '" ' + (state.shop.sort === k ? 'selected' : '') + '>' +
              esc(t('shop.sort.' + k)) + '</option>').join('') + '</select>' +
          '<p class="fineprint">' + esc(t('shop.currency')) + '</p></div>' +
        '<div class="filter-block"><button class="btn btn-ghost btn-sm btn-block" type="button" id="shopReset">' +
          esc(t('shop.reset')) + '</button></div>' +
      '</aside>' +
      '<div class="shop-main">' +
        '<div class="shop-toolbar"><div class="result-count" id="resultCount"></div>' +
          '<select class="field" id="shopSortMobile" style="display:none">' +
            ['default', 'low', 'high', 'name'].map(k => '<option value="' + k + '" ' + (state.shop.sort === k ? 'selected' : '') + '>' +
              esc(t('shop.sort.' + k)) + '</option>').join('') + '</select></div>' +
        '<div class="active-chips" id="activeChips"></div>' +
        '<div class="product-grid" id="shopGrid"></div>' +
      '</div>' +
    '</div>' +
  '</div></section>' +
  (curCat ? renderCategoryGuide(curCat.id) : '');
}

/* =======================================================================
   8. 页面：商品详情
   ======================================================================= */
function renderProductGuide(p) {
  const doc = productDoc(p);
  if (!doc) return '';
  const highlights = (doc.highlights || []).map(x =>
    '<li class="th">' + esc(x) + '</li>').join('');
  const secs = (doc.sections || []).map(s => {
    const pArr = Array.isArray(s.p) ? s.p : (s.p ? [s.p] : []);
    const paras = pArr.map(x => '<p class="cg-p th">' + esc(x) + '</p>').join('');
    const list = (s.ul || []).length
      ? '<ul class="cg-list">' + s.ul.map(x => '<li class="th">' + esc(x) + '</li>').join('') + '</ul>'
      : '';
    return '<div class="cg-block reveal"><h3 class="cg-h3 th">' + esc(s.h) + '</h3>' + paras + list + '</div>';
  }).join('');
  const faq = (doc.faq || []).map(f =>
    '<div class="cg-faq-item reveal"><h4 class="th">' + esc(f.q) + '</h4><p class="th">' + esc(f.a) + '</p></div>'
  ).join('');
  return '' +
  '<section class="section category-guide product-guide"><div class="container">' +
    '<div class="cg-head reveal"><span class="eyebrow">' + esc(t('cat.guide.eyebrow')) + '</span>' +
      '<h2 class="th">' + esc(doc.name) + '</h2>' +
      '<p class="cg-lead th">' + esc(doc.lead) + '</p></div>' +
    (highlights ? '<div class="pg-highlights reveal"><h3 class="th">' + esc(t('prod.guide.hl')) + '</h3>' +
      '<ul class="cg-list">' + highlights + '</ul></div>' : '') +
    '<div class="cg-body">' + secs + '</div>' +
    (faq ? '<div class="cg-faq"><h3 class="th">' + esc(t('cat.faq.title')) + '</h3><div class="cg-faq-grid">' + faq + '</div></div>' : '') +
    '<div class="cg-cta"><a class="btn btn-primary" href="' + esc(productGuidePath(p)) + '">' +
      esc(t('cat.guide.cta')) + '<span data-icon="arrowRight"></span></a></div>' +
  '</div></section>';
}
function productGuidePath(p) {
  return buildPath(state.lang, 'contact', [], 'item=' + encodeURIComponent(p.id));
}

function renderProduct(p) {
  const c = catById(p.category);
  const doc = productDoc(p);
  const main = esc(productTitle(p));
  const sub = esc(p.nameCode);
  state.galleryIndex = 0;

  const specRows = [
    ['cube', 'detail.material', esc(materialText(p))],
    ['ruler', 'detail.size', sizeOrTba(p)],
    ['box', 'detail.stock', esc(stockText(p))],
    ['tag', 'detail.code', p.hasData ? esc(p.code) : esc(t('ph.tba'))],
    ['list', 'detail.spu', p.spu ? esc(p.spu) : esc(t('ph.tba'))],
    ['image', 'detail.imgcount', p.images.length + ' / ' + esc(t('detail.imgs'))]
  ];
  const variants = p.variants.length
    ? '<table class="variant-table"><thead><tr><th>SKU</th><th>' + esc(t('form.line.model')) +
      '</th><th>' + esc(t('card.ask')) + '</th><th>' + esc(t('card.stock')) + '</th></tr></thead><tbody>' +
      p.variants.map(v => '<tr><td>' + esc(v.sku) + '</td><td>' + esc(v.nameCode) + '</td>' +
        '<td class="price-cell">' + (v.price != null ? thb(v.price) : '—') + '</td><td>' + v.stock + '</td></tr>').join('') +
      '</tbody></table>'
    : '<p class="fineprint">' + esc(t('detail.novariant')) + '</p>';

  let related = DATA.products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
  if (related.length < 4) {
    DATA.products.forEach(x => { if (related.length < 4 && x.id !== p.id && related.indexOf(x) < 0) related.push(x); });
  }

  return '' +
  '<section class="page-head"><div class="container">' +
    breadcrumb([
      { label: t('nav.home'), href: '#/' },
      { label: t('shop.eyebrow'), href: '#/shop' },
      { label: catName(c), href: '#/shop?cat=' + c.id },
      { label: p.hasData ? p.code : t('card.placeholder') }
    ]) +
  '</div></section>' +

  '<section class="section tight"><div class="container"><div class="detail-grid">' +
    '<div class="gallery reveal">' +
      '<div class="gallery-main" data-zoom="' + esc(p.id) + ':0"><img id="mainImage" src="' + esc(imgOf(p, 0).url) + '" alt="' + main + '">' +
        '<span class="gallery-zoom"><span data-icon="zoom"></span> ' + esc(t('detail.imgs')) + '</span></div>' +
      '<div class="gallery-thumbs" id="galleryThumbs">' +
        p.images.map((im, i) => '<button type="button" class="' + (i === 0 ? 'active' : '') + '" data-thumb="' + i + '" title="' + esc(im.name) + '">' +
          '<img loading="lazy" src="' + esc(im.url) + '" alt="' + esc(im.name) + '"></button>').join('') +
      '</div>' +
    '</div>' +
    '<div class="detail-info reveal">' +
      '<div class="detail-cat">' + esc(catName(c)) + ' · ' + esc(c.en) + '</div>' +
      '<h1 class="detail-title th">' + main + '</h1>' +
      '<div class="detail-zh th">' + sub + '</div>' +
      '<div class="detail-code"><span>SKU: ' + (p.hasData ? esc(p.code) : '—') + '</span>' +
        '<span>SPU: ' + (p.spu ? esc(p.spu) : '—') + '</span></div>' +
      '<div class="price-box"><div class="pb-label">' + esc(t('detail.price.label')) + '</div>' +
        (p.price != null
          ? '<div class="pb-price">' + thb(p.price) + (p.listPrice > p.price ? '<span class="pb-old"><del>' + thb(p.listPrice) + '</del></span>' : '') + '</div>'
          : '<div class="pb-price" style="font-size:22px">' + esc(t('card.ask')) + '</div>') +
        '<div class="pb-note">' + esc(t('card.unit')) + ' · ' + esc(stockText(p)) + '</div></div>' +
      '<div class="spec-table">' + specRows.map(r =>
        '<div class="spec-row"><div class="spec-key"><span data-icon="' + r[0] + '"></span>' + esc(t(r[1])) + '</div>' +
        '<div class="spec-val th">' + r[2] + '</div></div>').join('') + '</div>' +
      (p.hasData ? '' : '<p class="fineprint" style="margin-top:12px">' + esc(t('ph.none')) + '</p>') +
      '<div class="detail-actions">' +
        '<button class="btn btn-ghost" type="button" data-add="' + esc(p.id) + '"><span data-icon="plus"></span> ' + esc(t('detail.add')) + '</button>' +
        '<a class="btn btn-primary" href="#/contact?item=' + esc(p.id) + '"><span data-icon="chat"></span> ' + esc(t('detail.ask')) + '</a>' +
      '</div>' +
      '<p class="fineprint th">' + esc(t('detail.disclaimer')) + '</p>' +
    '</div>' +
  '</div></div></section>' +

  '<section class="section tight"><div class="container"><div class="detail-columns">' +
    '<div class="reveal"><h3 class="block-title">' + esc(t('detail.imgs')) + ' · ' + p.images.length + '</h3>' +
      '<div class="image-wall">' + p.images.map((im, i) =>
        '<img loading="lazy" decoding="async" src="' + esc(im.url) + '" alt="' + esc(im.name) + '" data-zoom="' + esc(p.id) + ':' + i + '">').join('') +
      '</div>' +
      '<div class="source-card"><h4>' + esc(t('detail.source')) + '</h4>' +
        '<p class="fineprint">' + esc(t('detail.source.desc')) + '</p></div></div>' +
    '<div class="reveal"><h3 class="block-title">' + esc(t('detail.variants')) + '</h3>' + variants +
      '<p class="fineprint" style="margin-top:12px">' + esc(t('detail.variant.note')) + '</p>' +
      '<div class="shipping-inline"><h4>' + esc(t('contact.ship')) + '</h4><p>' + esc(t('contact.ship.desc')) + '</p>' +
        '<a class="btn btn-soft btn-sm" href="#/contact">' + esc(t('ship.cta')) + '</a></div></div>' +
  '</div></div></section>' +

  renderProductGuide(p) +
  (related.length ? '<section class="section related-section"><div class="container">' +
    sectionHead(t('detail.related'), catName(c), '') +
    '<div class="product-grid">' + related.map(productCard).join('') + '</div></div></section>' : '');
}

/* =======================================================================
   9. 页面：品牌介绍
   ======================================================================= */
function renderAbout() {
  const facts = [
    ['about.fact1', 'LANGX HOME'],
    ['about.fact2', t('about.market')],
    ['about.fact3', t('about.currency')],
    ['about.fact4', DATA.categories.length + ' ' + t('home.fact1')],
    ['about.fact5', DATA.products.length + ' ' + t('home.fact2')],
    ['about.fact6', '2000']
  ];
  const timeline = [1, 2, 3, 4].map(i =>
    '<div class="timeline-item reveal"><span class="tl-dot"></span>' +
    '<h4>' + esc(t('brand.tl' + i + '.t')) + '</h4>' +
    '<p class="th">' + esc(t('brand.tl' + i + '.d')) + '</p></div>').join('');
  const scale = ['brand.scale.1', 'brand.scale.2', 'brand.scale.3', 'brand.scale.4'].map((k, i) =>
    '<div class="scale-item"><b>0' + (i + 1) + '</b>' + esc(t(k)) + '</div>').join('');
  const promiseList = ['service.1', 'service.2', 'service.3', 'service.4'].map(k =>
    '<li class="th">' + esc(t(k)) + '</li>').join('');
  const guideList = ['about.src1', 'about.src2', 'about.src3', 'about.src4'].map(k =>
    '<li class="th">' + esc(t(k)) + '</li>').join('');

  return '' +
  '<section class="page-head"><div class="container">' +
    breadcrumb([{ label: t('nav.home'), href: '#/' }, { label: t('nav.about') }]) +
  '</div></section>' +

  '<section class="section about-hero"><div class="container reveal">' +
    '<img src="' + esc(DATA.logo) + '" alt="LANGX HOME logo">' +
    '<span class="eyebrow">' + esc(t('about.eyebrow')) + '</span>' +
    '<h1>LANGX HOME</h1><div class="about-sub">HOME FURNITURE</div>' +
    '<p class="about-lead th">' + esc(t('about.lead')) + '</p>' +
    '<div class="fact-grid">' + facts.map(f =>
      '<div class="fact-card"><div class="fk">' + esc(t(f[0])) + '</div><div class="fv th">' + esc(f[1]) + '</div></div>').join('') +
    '</div>' +
  '</div></section>' +

  '<section class="section tight"><div class="container"><div class="about-cols">' +
    '<div class="about-panel reveal"><h3>' + esc(t('about.panel1')) + '</h3>' +
      '<p class="th">' + esc(t('brand.story')) + '</p>' +
      '<p class="fineprint">' + esc(t('brand.historyNote')) + '</p>' +
      contactMini() + '</div>' +
    '<div class="about-panel reveal"><h3>' + esc(t('service.title')) + '</h3>' +
      '<p class="th">' + esc(t('service.lead')) + '</p>' +
      '<ul class="dash-list">' + promiseList + '</ul>' +
      '<p class="fineprint">' + esc(t('service.note')) + '</p></div>' +
  '</div></div></section>' +

  '<section class="section tight"><div class="container">' +
    sectionHead(t('about.eyebrow'), t('brand.timeline.title'), t('brand.timeline.sub')) +
    '<div class="timeline-grid">' + timeline + '</div>' +
    '<div class="scale-panel reveal"><h3>' + esc(t('brand.scale.title')) + '</h3>' +
      '<p class="th">' + esc(t('brand.scale.desc')) + '</p>' +
      '<div class="scale-grid">' + scale + '</div></div>' +
  '</div></section>' +

  '<section class="section tight"><div class="container">' +
    sectionHead(t('service.eyebrow'), t('service.title'), t('service.lead')) +
    promiseGrid() +
  '</div></section>' +

  '<section class="section tight"><div class="container">' +
    sectionHead(t('about.src.eyebrow'), t('about.source.title'), t('about.source.desc')) +
    '<div class="about-cols">' +
      '<div class="about-panel reveal"><h3>' + esc(t('about.src.title')) + '</h3>' +
        '<ul class="dash-list">' + guideList + '</ul>' +
        '<p class="fineprint" style="margin-top:16px">' + esc(t('service.note')) + '</p></div>' +
      '<div class="about-panel reveal"><h3>' + esc(t('about.addr.title')) + '</h3>' +
        addressCard() +
        '<h4 class="mini-title">' + esc(t('ship.step.title')) + '</h4>' + stepList() +
        '<a class="btn btn-soft btn-sm" href="#/contact">' + esc(t('ship.cta')) +
          ' <span data-icon="arrowRight"></span></a></div>' +
    '</div>' +
  '</div></section>' +

  '<section class="section tight"><div class="container">' +
    sectionHead(t('home.cat.eyebrow'), t('home.cat.title'), t('home.cat.desc')) +
    '<div class="cat-grid">' + DATA.categories.map(catCard).join('') + '</div>' +
  '</div></section>';
}

/* =======================================================================
   10. 页面：联系 / 配送咨询 / 询盘
   ======================================================================= */
function contactCards() {
  const rows = [
    ['phone', 'contact.phone', SITE_CONFIG.contactPhone],
    ['chat', 'contact.line', SITE_CONFIG.contactLine],
    ['mail', 'contact.email', SITE_CONFIG.contactEmail],
    ['pin', 'contact.address', SITE_CONFIG.contactAddress],
    ['clock', 'contact.hours', SITE_CONFIG.contactHours]
  ];
  return rows.map(r => '<div class="contact-card"><div class="cc-top"><span data-icon="' + r[0] + '"></span>' +
    esc(t(r[1])) + '</div><div class="cc-val ' + (r[2] ? '' : 'placeholder') + '">' +
    (r[2] ? esc(r[2]) : esc(t('ph.fill'))) + '</div></div>').join('');
}

function formProductOptions() {
  return '<option value="">' + esc(t('form.opt.none')) + '</option>' +
    '<option value="list">' + esc(t('form.opt.list', { n: state.inquiry.length })) + '</option>' +
    DATA.products.map(p => '<option value="' + esc(p.id) + '">' + esc(p.hasData ? p.code : t('card.placeholder')) +
      ' · ' + esc(p.nameCode) + (p.price != null ? ' · ' + thb(p.price) : '') + '</option>').join('');
}

function renderContact(params) {
  const preset = params.get('item') || '';
  return '' +
  '<section class="page-head"><div class="container">' +
    breadcrumb([{ label: t('nav.home'), href: '#/' }, { label: t('nav.contact') }]) +
    '<div><span class="eyebrow">' + esc(t('contact.eyebrow')) + '</span>' +
      '<h1 class="th">' + esc(t('contact.title')) + '</h1><p class="th">' + esc(t('contact.desc')) + '</p></div>' +
  '</div></section>' +
  '<section class="section tight"><div class="container"><div class="contact-grid">' +
    '<div class="reveal"><h3 class="block-title">' + esc(t('contact.info')) + '</h3>' +
      '<div class="contact-cards">' + contactCards() + '</div>' +
      '<div class="shipping-panel"><h3>' + esc(t('contact.ship')) + '</h3><p class="th">' + esc(t('contact.ship.desc')) + '</p>' +
        addressCard() +
        '<h4 class="mini-title">' + esc(t('ship.step.title')) + '</h4>' + stepList() +
        '<div class="shipping-fields">' + shippingFields() + '</div>' +
        '<p class="fineprint" style="margin-top:14px">' + esc(t('service.note')) + '</p></div></div>' +

    '<div class="reveal"><div class="form-card"><h3>' + esc(t('contact.form.title')) + '</h3>' +
      '<p class="th">' + esc(t('contact.form.desc')) + '</p>' +
      '<form id="inquiryForm" novalidate><div class="form-grid">' +
        '<div class="form-group"><label>' + esc(t('form.name')) + ' <span class="req">*</span></label>' +
          '<input class="field" name="name" placeholder="' + esc(t('form.name')) + '"></div>' +
        '<div class="form-group"><label>' + esc(t('form.channel')) + ' <span class="req">*</span></label>' +
          '<input class="field" name="channel" placeholder="' + esc(t('form.channel.ph')) + '"></div>' +
        '<div class="form-group full"><label>' + esc(t('form.product')) + '</label>' +
          '<select class="field" name="product">' + formProductOptions() + '</select></div>' +
        '<div class="form-group"><label>' + esc(t('form.qty')) + '</label>' +
          '<input class="field" name="qty" type="number" min="1" value="1"></div>' +
        '<div class="form-group"><label>' + esc(t('form.area')) + '</label>' +
          '<input class="field" name="area" placeholder="' + esc(t('form.area')) + '"></div>' +
        '<div class="form-group full"><label>' + esc(t('form.note')) + '</label>' +
          '<textarea class="field" name="note" placeholder="' + esc(t('form.note')) + '"></textarea></div>' +
      '</div><button class="btn btn-primary btn-block" type="submit">' + esc(t('form.submit')) +
        ' <span data-icon="arrowRight"></span></button></form>' +
      '<div class="form-result" id="formResult" aria-live="polite"><h4 id="formResultTitle">' + esc(t('form.result')) + '</h4>' +
        '<pre id="formResultText"></pre><div class="btn-row">' +
        '<button class="btn btn-outline btn-sm" type="button" id="copyResult"><span data-icon="copy"></span> ' + esc(t('form.copy')) + '</button></div>' +
        '<p class="fineprint" id="formResultHint" style="margin-top:12px"></p></div>' +
      '<div class="mini-list"><h4>' + esc(t('form.mini')) + '</h4><ul id="miniList"></ul>' +
        '<button class="btn btn-ghost btn-sm" type="button" id="useList">' + esc(t('form.mini.use')) + '</button></div>' +
    '</div></div>' +
  '</div></div></section>';
}

/* =======================================================================
   11. 页头导航 / 页脚 / 咨询清单
   ======================================================================= */
function renderDropdown() {
  const el = document.getElementById('catDropdown');
  el.innerHTML = '<a class="dropdown-item" href="#/shop"><img src="' + esc(DATA.logo) + '" alt="">' +
      '<span><b>' + esc(t('shop.all')) + '</b><span>' + DATA.products.length + ' ' + esc(t('home.fact2')) + '</span></span></a>' +
    DATA.categories.map(c => '<a class="dropdown-item" href="#/shop?cat=' + esc(c.id) + '">' +
      '<img loading="lazy" src="' + esc(c.cover) + '" alt=""><span><b>' + esc(catName(c)) + '</b>' +
      '<span>' + esc(c.en) + ' · ' + c.count + '</span></span></a>').join('');
}

function renderMobileNav() {
  const links = [['#/', 'nav.home'], ['#/shop', 'nav.shop'], ['#/about', 'nav.about'], ['#/contact', 'nav.contact']];
  document.getElementById('mobileNav').innerHTML =
    links.map(l => '<a href="' + l[0] + '" data-nav="' + (l[0] === '#/' ? 'home' : l[0].slice(2)) + '">' +
      esc(t(l[1])) + '<span data-icon="arrowRight"></span></a>').join('') +
    '<div class="mobile-sub">' + DATA.categories.map(c =>
      '<a href="#/shop?cat=' + esc(c.id) + '"><img loading="lazy" src="' + esc(c.cover) + '" alt="">' +
      esc(catName(c)) + '</a>').join('') + '</div>';
  mountIcons(document.getElementById('mobileNav'));
}

function renderFooter() {
  const navs = [['#/', 'nav.home'], ['#/shop', 'nav.shop'], ['#/about', 'nav.about'], ['#/contact', 'nav.contact']];
  document.getElementById('footerMount').innerHTML =
  '<div class="container footer-grid">' +
    '<div class="footer-brand"><div class="fb-top"><img src="' + esc(DATA.logo) + '" alt="LANGX HOME logo">' +
      '<div><strong>LANGX HOME</strong><small>HOME FURNITURE</small></div></div>' +
      '<p>' + esc(t('footer.about')) + '</p><p style="margin-top:8px">' + esc(t('footer.disclaimer')) + '</p></div>' +
    '<div class="footer-col"><h4>' + esc(t('footer.nav')) + '</h4>' +
      navs.map(n => '<a href="' + n[0] + '">' + esc(t(n[1])) + '</a>').join('') + '</div>' +
    '<div class="footer-col"><h4>' + esc(t('footer.cat')) + '</h4>' +
      DATA.categories.map(c => '<a href="#/shop?cat=' + esc(c.id) + '">' + esc(catName(c)) + '</a>').join('') + '</div>' +
    '<div class="footer-col"><h4>' + esc(t('footer.contact')) + '</h4>' +
      '<span>' + esc(t('contact.phone')) + ': ' + esc(SITE_CONFIG.contactPhone || t('ph.fill')) + '</span>' +
      '<span>' + esc(t('contact.line')) + ': ' + esc(SITE_CONFIG.contactLine || t('ph.tba')) + '</span>' +
      '<span>' + esc(t('contact.email')) + ': ' + esc(SITE_CONFIG.contactEmail || t('ph.tba')) + '</span>' +
      '<span>' + esc(t('contact.address')) + ': ' + esc(SITE_CONFIG.contactAddress || t('ph.tba')) + '</span>' +
      '<a href="#/contact">' + esc(t('ship.cta')) + '</a></div>' +
  '</div>' +
  '<div class="container footer-bottom"><span>' + esc(t('footer.rights')) + '</span>' +
    '<span>' + esc(t('footer.source')) + ': ไทย · 中文 · English</span></div>';
}

function renderInquiry() {
  const box = document.getElementById('inquiryList');
  const items = state.inquiry.map(id => byId(id)).filter(Boolean);
  box.innerHTML = items.length ? items.map(p =>
    '<div class="inq-item"><img loading="lazy" src="' + esc(imgOf(p, 0).url) + '" alt="">' +
      '<div class="ii-body"><a class="ii-title th" href="#/product/' + esc(p.id) + '">' +
        esc(p.titleTh) + '</a>' +
      '<div class="ii-price">' + (p.price != null ? thb(p.price) : esc(t('card.ask'))) + '</div>' +
      '<button class="ii-remove" type="button" data-remove="' + esc(p.id) + '">' + esc(t('inquiry.remove')) + '</button></div></div>'
  ).join('') : '<div class="inq-empty"><div><span data-icon="list"></span></div>' + esc(t('inquiry.empty')) + '</div>';
  mountIcons(box);
  ['inquiryCount', 'inquiryCountMobile'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = items.length;
  });
  const mini = document.getElementById('miniList');
  if (mini) mini.innerHTML = items.length ? items.map(p =>
    '<li><span>' + esc(p.hasData ? p.code : t('card.placeholder')) + '</span>' +
    '<span>' + (p.price != null ? thb(p.price) : esc(t('card.ask'))) + '</span></li>').join('')
    : '<li>' + esc(t('form.mini.empty')) + '</li>';
}

/* =======================================================================
   12. 路由与静态文案
   ======================================================================= */
function applyStaticI18n() {
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
  });
  document.documentElement.lang = HTML_LANG[state.lang] || 'th';
  rewriteLinks(document);
  const label = document.getElementById('langLabel');
  if (label) label.textContent = { th: 'TH', en: 'EN', zh: '中' }[state.lang] || 'TH';
  document.querySelectorAll('#langMenu [data-lang]').forEach(el => {
    el.classList.toggle('active', el.dataset.lang === state.lang);
  });
}

function setLang(lang) {
  const menu = document.getElementById('langMenu');
  const btn = document.getElementById('langBtn');
  if (menu) menu.classList.remove('open');
  if (btn) btn.setAttribute('aria-expanded', 'false');
  if (LANG_CODES.indexOf(lang) < 0 || lang === state.lang) return;
  saveFormDraft();
  const route = currentRoute;
  const target = buildPath(lang, route.view, route.parts, route.params.toString());
  history.pushState(null, '', target);
  state.lang = lang;
  localStorage.setItem('langx.lang', lang);
  applyStaticI18n(); renderDropdown(); renderMobileNav(); renderFooter(); renderInquiry(); render();
}

function updateNav(view) {
  const key = view === 'products' ? 'shop' : view;
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.classList.toggle('active', el.dataset.nav === key);
  });
}

const SEO_DESC = {
  th: {
    home: 'LANGX HOME เฟอร์นิเจอร์สำหรับบ้าน ครบทั้งเตียงนอน ตู้ข้างเตียง โต๊ะเครื่องแป้ง และเก้าอี้ พร้อมราคาเป็นเงินบาทและช่องทางสอบถามผ่าน LINE',
    shop: 'เลือกเฟอร์นิเจอร์บ้านจาก LANGX HOME ทั้งเตียงนอน ตู้ข้างเตียง โต๊ะเครื่องแป้ง และเก้าอี้ แสดงราคาเป็นเงินบาท สอบถามรายละเอียดและการจัดส่งได้เลย',
    about: 'ทำความรู้จัก LANGX HOME แบรนด์เฟอร์นิเจอร์บ้านที่ก่อตั้งปี 2000 ด้วยผลิตภัณฑ์ครบทั้งเตียงนอน ตู้ข้างเตียง โต๊ะเครื่องแป้ง และเก้าอี้',
    contact: 'ติดต่อ LANGX HOME เพื่อสอบถามราคา ขนาด วัสดุ และการจัดส่งเฟอร์นิเจอร์ในกรุงเทพมหานคร ผ่าน LINE อีเมล หรือที่อยู่หน้าร้าน'

  },
  en: {
    home: 'LANGX HOME home furniture in Thailand: beds, bedside tables, dressing tables and chairs, with THB prices and local LINE support.',
    shop: 'Browse LANGX HOME furniture in Thailand: beds, bedside tables, dressing tables and chairs. Prices in THB, with local inquiry and delivery support.',
    about: 'Learn about LANGX HOME, founded in 2000, and our bedroom furniture range covering beds, bedside tables, dressing tables and chairs.',
    contact: 'Contact LANGX HOME in Bangkok for prices, sizes, materials and furniture delivery across Thailand via LINE, email or our local address.'
  },
  zh: {
    home: 'LANGX HOME 泰国家具选品，涵盖床、床头柜、梳妆台与休闲椅，泰铢标价，支持 LINE 与邮箱咨询。',
    shop: '浏览 LANGX HOME 泰国家具商品：床、床头柜、梳妆台与休闲椅，泰铢标价，支持本地咨询与配送咨询。',
    about: '了解 LANGX HOME：2000 年创立，专注卧室家具，覆盖床、床头柜、梳妆台与休闲椅四大品类。',
    contact: '联系曼谷 LANGX HOME，咨询家具价格、尺寸、材质与配送安排，可通过 LINE、邮箱或本地地址联系我们。'
  }
};

function seoDescription(route, product) {
  if (route.view === 'products' && product) {
    const doc = productDoc(product);
    if (doc && doc.lead) return String(doc.lead).slice(0, 155);
    const price = product.price != null ? ' ' + thb(product.price) : '';
    const cat = catById(product.category);
    return String(productTitle(product) || product.code || 'LANGX HOME').slice(0, 150) + price +
      ' · ' + (catName(cat) || 'LANGX HOME') + ' · LANGX HOME';
  }
  if (route.view === 'shop' && route.parts[0]) {
    const cat = catById(route.parts[0]);
    const doc = catContent(cat.id);
    return doc ? String(doc.lead).slice(0, 155) : catName(cat) + ' · ' + SEO_DESC[route.lang].shop;
  }
  return SEO_DESC[route.lang][route.view] || SEO_DESC[route.lang].home;
}

function seoNode(tag, attrs, text) {
  const el = document.createElement(tag);
  Object.keys(attrs || {}).forEach(k => el.setAttribute(k, attrs[k]));
  if (text != null) el.textContent = text;
  el.setAttribute('data-seo', '1');
  document.head.appendChild(el);
  return el;
}

function jsonNode(name, data) {
  const el = document.createElement('script');
  el.type = 'application/ld+json';
  el.setAttribute('data-seo', name);
  el.textContent = JSON.stringify(data);
  document.head.appendChild(el);
}

function applySeoMeta(route, title, product) {
  document.querySelectorAll('[data-seo]').forEach(el => el.remove());
  // index.html 里有一条无标记的初始 description，先接管它，避免与动态 description 并存导致爬虫读到旧文案
  const baseDesc = document.head.querySelector('meta[name="description"]:not([data-seo])');
  if (baseDesc) baseDesc.remove();
  const desc = seoDescription(route, product);
  const canonical = absUrl(location.pathname);
  const ogLocale = { th: 'th_TH', en: 'en_US', zh: 'zh_CN' }[route.lang] || 'th_TH';
  const heroImage = product && product.images && product.images.length
    ? absUrl('/' + product.images[0].url.replace(/^\//, ''))
    : absUrl('/' + DATA.logo.replace(/^\//, ''));

  seoNode('meta', { name: 'description', content: desc });
  seoNode('link', { rel: 'canonical', href: canonical });
  LANG_CODES.forEach(lang => {
    seoNode('link', {
      rel: 'alternate', hreflang: HTML_LANG[lang],
      href: absUrl(buildPath(lang, route.view, route.parts))
    });
  });
  seoNode('link', { rel: 'alternate', hreflang: 'x-default', href: absUrl(buildPath('th', route.view, route.parts)) });
  seoNode('meta', { property: 'og:type', content: route.view === 'products' ? 'product' : 'website' });
  seoNode('meta', { property: 'og:title', content: title });
  seoNode('meta', { property: 'og:description', content: desc });
  seoNode('meta', { property: 'og:url', content: canonical });
  seoNode('meta', { property: 'og:image', content: heroImage });
  seoNode('meta', { property: 'og:image:width', content: '1200' });
  seoNode('meta', { property: 'og:image:height', content: '630' });
  seoNode('meta', { property: 'og:image:alt', content: title });
  seoNode('meta', { property: 'og:locale', content: ogLocale });
  seoNode('meta', { name: 'twitter:card', content: 'summary_large_image' });
  seoNode('meta', { name: 'twitter:title', content: title });
  seoNode('meta', { name: 'twitter:description', content: desc });

  jsonNode('organization', {
    '@context': 'https://schema.org/',
    '@type': 'Organization',
    name: DATA.brand,
    url: 'https://langxhome.com/',
    logo: absUrl('/' + DATA.logo.replace(/^\//, '')),
    image: absUrl('/og-image.png'),
    foundingDate: '2000',
    description: SEO_DESC[route.lang].about,
    email: SITE_CONFIG.contactEmail,
    telephone: SITE_CONFIG.contactLine,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: SITE_CONFIG.contactLine,
      email: SITE_CONFIG.contactEmail,
      availableLanguage: ['th', 'en', 'zh']
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.contactAddress,
      addressLocality: 'กรุงเทพมหานคร',
      addressCountry: 'TH'
    }
  });

  const crumbs = [];
  crumbs.push({ name: t('nav.home'), item: absUrl(buildPath(route.lang, 'home')) });
  if (route.view !== 'home') {
    crumbs.push({ name: t('nav.shop'), item: absUrl(buildPath(route.lang, 'shop')) });
    if (route.view === 'shop' && route.parts[0]) {
      crumbs.push({ name: catName(catById(route.parts[0])), item: canonical });
    }
    if (route.view === 'products' && product) {
      const cat = catById(product.category);
      crumbs.push({ name: catName(cat), item: absUrl(buildPath(route.lang, 'shop', [cat.id])) });
      crumbs.push({ name: productTitle(product), item: canonical });
    }
    if (route.view === 'about') crumbs.push({ name: t('nav.about'), item: canonical });
    if (route.view === 'contact') crumbs.push({ name: t('nav.contact'), item: canonical });
  }
  jsonNode('breadcrumb', {
    '@context': 'https://schema.org/',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem', position: i + 1, name: c.name, item: c.item
    }))
  });

  if (route.view === 'products' && product) {
    const offer = {
      '@type': 'Offer',
      url: canonical,
      priceCurrency: 'THB',
      availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/PreOrder',
      itemCondition: 'https://schema.org/NewCondition'
    };
    if (product.price != null) offer.price = product.price;
    jsonNode('product', {
      '@context': 'https://schema.org/',
      '@type': 'Product',
      name: productTitle(product),
      alternateName: product.titleTh,
      image: product.images.slice(0, 3).map(im => absUrl('/' + im.url.replace(/^\//, ''))),
      description: desc,
      sku: product.code || product.id,
      brand: { '@type': 'Brand', name: DATA.brand },
      category: catName(catById(product.category)),
      offers: offer
    });
  }

  const faqDoc = route.view === 'products' && product
    ? productDoc(product)
    : (route.view === 'shop' && route.parts[0] ? catContent(route.parts[0]) : null);
  if (faqDoc && faqDoc.faq && faqDoc.faq.length) {
    jsonNode('faq', {
      '@context': 'https://schema.org/',
      '@type': 'FAQPage',
      mainEntity: faqDoc.faq.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    });
  }
}

function render() {
  const route = parseLocation();
  applyStaticI18n();
  const params = route.params;

  state.shop.cat = route.view === 'shop' && route.parts[0] ? route.parts[0] : 'all';
  state.shop.q = params.get('q') || '';
  state.shop.sort = params.get('sort') || 'default';

  let html = '';
  let title = '';
  let product = null;

  if (route.view === 'shop') {
    html = renderShop();
    title = route.parts[0]
      ? catName(catById(route.parts[0])) + ' · ' + t('shop.title')
      : t('shop.title');
  } else if (route.view === 'products') {
    product = byId(route.parts[0]);
    if (product) {
      html = renderProduct(product);
      title = String(productTitle(product) || product.code || 'LANGX HOME').slice(0, 70);
    } else {
      title = t('detail.notfound');
      html = '<section class="section"><div class="container"><div class="empty-state"><h3>' +
        esc(title) + '</h3><a class="btn btn-outline btn-sm" href="' +
        esc(buildPath(state.lang, 'shop')) + '" style="margin-top:16px">' +
        esc(t('detail.back')) + '</a></div></div></section>';
    }
  } else if (route.view === 'about') {
    html = renderAbout(); title = t('nav.about');
  } else if (route.view === 'contact') {
    html = renderContact(params); title = t('nav.contact');
  } else {
    html = renderHome();
    title = {
      th: 'LANGX HOME | เฟอร์นิเจอร์สำหรับบ้าน',
      en: 'LANGX HOME | Home Furniture',
      zh: 'LANGX HOME | 泰国家具'
    }[route.lang] || 'LANGX HOME | HOME FURNITURE';
  }

  APP.innerHTML = html;
  rewriteLinks(document);
  mountIcons(APP);
  document.title = title + ' · LANGX HOME';
  applySeoMeta(route, document.title, product);
  updateNav(route.view);
  if (route.view === 'shop') renderShopGrid();
  if (route.view === 'contact') {
    const preset = params.get('item');
    if (preset) { const sel = document.querySelector('#inquiryForm [name="product"]'); if (sel) sel.value = preset; }
    if (state.formDraft) {
      const form = document.getElementById('inquiryForm');
      if (form) Object.keys(state.formDraft).forEach(k => { if (form.elements[k]) form.elements[k].value = state.formDraft[k]; });
      state.formDraft = null;
    }
    renderInquiry();
  }
  observeReveals();
  window.scrollTo(0, 0);
  closeMobileMenu();
  updateToTop();
}

/* =======================================================================
   13. 交互
   ======================================================================= */
let toastTimer;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2300);
}
function trackEvent(name, params) {
  try {
    if (window.dataLayer) window.dataLayer.push(Object.assign({ event: name }, params || {}));
  } catch (err) { /* 追踪失败不影响表单 */ }
}
function showScrim(show) { document.getElementById('scrim').classList.toggle('open', show); }
function closeMobileMenu() {
  document.getElementById('mobileDrawer').classList.remove('open');
  showScrim(false);
}
function openInquiry(show) {
  document.getElementById('inquiryDrawer').classList.toggle('open', show);
  showScrim(show);
}
function addToInquiry(id) {
  if (!byId(id)) return;
  if (state.inquiry.indexOf(id) >= 0) { toast(t('inquiry.exists')); return; }
  state.inquiry.push(id);
  localStorage.setItem('langx.inquiry', JSON.stringify(state.inquiry));
  renderInquiry();
  toast(t('inquiry.added'));
}
function removeFromInquiry(id) {
  state.inquiry = state.inquiry.filter(x => x !== id);
  localStorage.setItem('langx.inquiry', JSON.stringify(state.inquiry));
  renderInquiry();
  toast(t('inquiry.removed'));
}
function updateShopUrl(patch) {
  Object.assign(state.shop, patch);
  const p = new URLSearchParams();
  if (state.shop.q) p.set('q', state.shop.q);
  if (state.shop.sort !== 'default') p.set('sort', state.shop.sort);
  const parts = state.shop.cat !== 'all' ? [state.shop.cat] : [];
  history.replaceState(null, '', buildPath(state.lang, 'shop', parts, p.toString()));
  renderShopGrid();
}

let lightboxImages = [];
function openLightbox(productId, index) {
  const p = byId(productId);
  if (!p) return;
  lightboxImages = p.images;
  state.lightbox.index = index;
  renderLightbox();
  document.getElementById('lightbox').classList.add('open');
}
function renderLightbox() {
  const im = lightboxImages[state.lightbox.index];
  if (!im) return;
  document.getElementById('lightboxImg').src = im.url;
  document.getElementById('lightboxImg').alt = im.name;
  document.getElementById('lightboxCaption').textContent =
    im.name + ' · (' + (state.lightbox.index + 1) + '/' + lightboxImages.length + ') · ' + im.source;
}
function closeLightbox() { document.getElementById('lightbox').classList.remove('open'); }

function buildInquiryText(form) {
  const name = (form.elements.name.value || '').trim();
  const channel = (form.elements.channel.value || '').trim();
  const qty = (form.elements.qty.value || '1').trim();
  const area = (form.elements.area.value || '').trim();
  const note = (form.elements.note.value || '').trim();
  const val = form.elements.product.value;
  const products = val === 'list'
    ? state.inquiry.map(byId).filter(Boolean)
    : [byId(val)].filter(Boolean);
  const lines = [
    'LANGX HOME | ' + t('inquiry.text.title'),
    '----------------------------------------',
    t('form.line.name') + ': ' + (name || '—'),
    t('form.line.channel') + ': ' + (channel || '—'),
    t('form.line.qty') + ': ' + qty,
    t('form.line.area') + ': ' + (area || '—'),
    '----------------------------------------'
  ];
  if (products.length) {
    products.forEach((p, i) => {
      lines.push((i + 1) + '. ' + t('form.line.product') + ': ' + p.titleTh);
      lines.push('   SKU: ' + (p.hasData ? p.code : '—') + ' | ' + t('form.line.price') + ': ' + (p.price != null ? thb(p.price) : t('card.ask')));
      lines.push('   ' + t('detail.material') + ': ' + materialText(p) +
                 ' | ' + t('detail.size') + ': ' + (p.size || t('ph.tba')));
    });
  } else {
    lines.push(t('form.line.product') + ': ' + t('form.opt.none'));
  }
  lines.push('----------------------------------------');
  lines.push(t('form.line.note') + ': ' + (note || '—'));
  lines.push(t('ship.addr.label') + ': ' + SITE_CONFIG.contactAddress);
  lines.push('LINE: ' + SITE_CONFIG.contactLine + ' | ' + t('contact.email') + ': ' + SITE_CONFIG.contactEmail);
  lines.push(t('contact.ship') + ': ' + t('ship.step2'));
  return lines.join('\n');
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve, reject) => {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); resolve(); } catch (e) { reject(e); }
    document.body.removeChild(ta);
  });
}

let revealObserver;
function observeReveals() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in-view'));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); revealObserver.unobserve(e.target); } });
    }, { threshold: .08, rootMargin: '0px 0px 40px 0px' });
  }
  document.querySelectorAll('.reveal:not(.in-view)').forEach(el => revealObserver.observe(el));
}
function updateToTop() { document.getElementById('toTop').classList.toggle('show', window.scrollY > 420); }

function saveFormDraft() {
  const form = document.getElementById('inquiryForm');
  if (!form) return;
  const d = {};
  ['name', 'channel', 'product', 'qty', 'area', 'note'].forEach(k => { d[k] = form.elements[k].value; });
  state.formDraft = d;
}

function bindEvents() {
  // 站内链接统一走 History API；静态资源与外部链接保持原生行为
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a || a.target || a.hasAttribute('download')) return;
    const raw = a.getAttribute('href') || '';
    if (raw.charAt(0) !== '/') return;
    const url = new URL(raw, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname.indexOf('/assets/') === 0 || url.pathname.indexOf('/data/') === 0) return;
    e.preventDefault();
    navigate(url.pathname + url.search);
  }, true);

  // 静态控件
  document.getElementById('menuBtn').addEventListener('click', () => {
    document.getElementById('mobileDrawer').classList.add('open'); showScrim(true);
  });
  document.getElementById('menuClose').addEventListener('click', closeMobileMenu);
  document.getElementById('scrim').addEventListener('click', () => { closeMobileMenu(); openInquiry(false); });
  document.getElementById('inquiryOpen').addEventListener('click', () => openInquiry(true));
  document.getElementById('quickInquiry').addEventListener('click', () => openInquiry(true));
  document.getElementById('inquiryClose').addEventListener('click', () => openInquiry(false));
  document.getElementById('inquiryClear').addEventListener('click', () => {
    state.inquiry = [];
    localStorage.setItem('langx.inquiry', '[]');
    renderInquiry(); toast(t('inquiry.cleared'));
  });
  // 三语切换：点击按钮展开菜单，选择 ไทย / English / 中文
  const langMenu = document.getElementById('langMenu');
  const langBtn = document.getElementById('langBtn');
  langBtn.addEventListener('click', e => {
    e.stopPropagation();
    const open = langMenu.classList.toggle('open');
    langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  langMenu.querySelectorAll('[data-lang]').forEach(el => {
    el.addEventListener('click', e => {
      e.stopPropagation();
      setLang(el.dataset.lang);
    });
  });
  document.addEventListener('click', e => {
    if (!langMenu.contains(e.target) && !langBtn.contains(e.target)) {
      langMenu.classList.remove('open');
      langBtn.setAttribute('aria-expanded', 'false');
    }
  });
  document.getElementById('searchToggle').addEventListener('click', () => {
    const p = document.getElementById('searchPanel');
    p.classList.toggle('open');
    if (p.classList.contains('open')) document.getElementById('globalSearch').focus();
  });
  document.getElementById('searchClose').addEventListener('click', () => {
    document.getElementById('searchPanel').classList.remove('open');
  });
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev').addEventListener('click', () => {
    state.lightbox.index = (state.lightbox.index - 1 + lightboxImages.length) % lightboxImages.length;
    renderLightbox();
  });
  document.getElementById('lightboxNext').addEventListener('click', () => {
    state.lightbox.index = (state.lightbox.index + 1) % lightboxImages.length;
    renderLightbox();
  });
  document.getElementById('lightbox').addEventListener('click', e => {
    if (e.target.id === 'lightbox') closeLightbox();
  });
  document.getElementById('toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', updateToTop, { passive: true });
  window.addEventListener('popstate', render);
  window.addEventListener('hashchange', render);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeLightbox(); closeMobileMenu(); openInquiry(false);
      const lm = document.getElementById('langMenu');
      if (lm) lm.classList.remove('open');
    }
    if (document.getElementById('lightbox').classList.contains('open')) {
      if (e.key === 'ArrowLeft') document.getElementById('lightboxPrev').click();
      if (e.key === 'ArrowRight') document.getElementById('lightboxNext').click();
    }
  });

  // 全局点击委托
  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) { e.preventDefault(); addToInquiry(add.dataset.add); return; }
    const rm = e.target.closest('[data-remove]');
    if (rm) { e.preventDefault(); removeFromInquiry(rm.dataset.remove); return; }
    const zoom = e.target.closest('[data-zoom]');
    if (zoom) {
      e.preventDefault();
      const [pid, idx] = zoom.dataset.zoom.split(':');
      openLightbox(pid, Number(idx));
      return;
    }
    const thumb = e.target.closest('[data-thumb]');
    if (thumb) {
      e.preventDefault(); e.stopPropagation();
      const i = Number(thumb.dataset.thumb);
      state.galleryIndex = i;
      const p = byId(currentRoute.view === 'products' ? currentRoute.parts[0] : null);
      const mi = document.getElementById('mainImage');
      if (p && mi) mi.src = imgOf(p, i).url;
      document.querySelectorAll('#galleryThumbs button').forEach(b => b.classList.toggle('active', Number(b.dataset.thumb) === i));
      const main = document.querySelector('.gallery-main');
      if (main && p) main.dataset.zoom = p.id + ':' + i;
      return;
    }
    const clearChip = e.target.closest('[data-clear]');
    if (clearChip) {
      const key = clearChip.dataset.clear;
      updateShopUrl(key === 'q' ? { q: '' } : { cat: 'all' });
      const search = document.getElementById('shopSearch'); if (search) search.value = state.shop.q;
      document.querySelectorAll('.cat-filter input').forEach(r => { r.checked = r.value === state.shop.cat; });
      document.querySelectorAll('.cat-filter label').forEach(l => l.classList.toggle('active', l.querySelector('input').checked));
      return;
    }
    if (e.target.closest('#filterToggle')) {
      document.getElementById('shopSide').classList.toggle('open');
      return;
    }
    if (e.target.closest('#shopReset')) {
      state.shop = { cat: 'all', q: '', sort: 'default' };
      history.replaceState(null, '', buildPath(state.lang, 'shop'));
      const search = document.getElementById('shopSearch'); if (search) search.value = '';
      const sort = document.getElementById('shopSort'); if (sort) sort.value = 'default';
      document.querySelectorAll('.cat-filter input').forEach(r => { r.checked = r.value === 'all'; });
      document.querySelectorAll('.cat-filter label').forEach(l => l.classList.toggle('active', l.querySelector('input').checked));
      renderShopGrid();
      return;
    }
    if (e.target.closest('#copyResult')) {
      const text = document.getElementById('formResultText').textContent;
      copyText(text).then(() => toast(t('form.copied'))).catch(() => toast('Copy failed'));
      return;
    }
    if (e.target.closest('#useList')) {
      const sel = document.querySelector('#inquiryForm [name="product"]');
      if (sel) { sel.value = 'list'; toast(t('form.mini.use')); }
      return;
    }
    if (e.target.closest('#mobileDrawer a')) closeMobileMenu();
    if (e.target.closest('#inquiryGo')) openInquiry(false);
  });

  // 输入 / 变更委托
  let searchTimer;
  document.addEventListener('input', e => {
    if (e.target.id === 'shopSearch') {
      clearTimeout(searchTimer);
      const v = e.target.value;
      searchTimer = setTimeout(() => updateShopUrl({ q: v }), 280);
    }
    if (e.target.id === 'globalSearch') {
      clearTimeout(searchTimer);
      const v = e.target.value;
      searchTimer = setTimeout(() => {
        navigate(buildPath(state.lang, 'shop', [], 'q=' + encodeURIComponent(v)));
        document.getElementById('searchPanel').classList.remove('open');
      }, 420);
    }
  });
  document.addEventListener('change', e => {
    if (e.target.name === 'shopCat') {
      updateShopUrl({ cat: e.target.value });
      document.querySelectorAll('.cat-filter label').forEach(l => l.classList.toggle('active', l.querySelector('input').checked));
    }
    if (e.target.id === 'shopSort' || e.target.id === 'shopSortMobile') {
      updateShopUrl({ sort: e.target.value });
      const other = e.target.id === 'shopSort' ? 'shopSortMobile' : 'shopSort';
      const o = document.getElementById(other); if (o) o.value = e.target.value;
    }
  });

  // 表单提交
  document.addEventListener('submit', async e => {
    if (e.target.id !== 'inquiryForm') return;
    e.preventDefault();
    const form = e.target;
    const name = form.elements.name.value.trim();
    const channel = form.elements.channel.value.trim();
    if (!name || !channel) { toast(t('form.required')); return; }
    const text = buildInquiryText(form);
    const result = document.getElementById('formResult');
    const resultTitle = document.getElementById('formResultTitle');
    const resultText = document.getElementById('formResultText');
    const resultHint = document.getElementById('formResultHint');
    const submitBtn = form.querySelector('button[type="submit"]');
    if (!result || !resultText) return;
    resultText.textContent = text;
    if (resultTitle) resultTitle.textContent = t('form.result');
    if (resultHint) resultHint.textContent = '';
    result.classList.add('show');
    if (!SITE_CONFIG.inquiryEndpoint) { toast(t('form.sent')); return; }

    if (submitBtn) {
      submitBtn.dataset.original = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.textContent = t('form.sending');
    }
    const q = new URLSearchParams(location.search);
    const payload = {
      _subject: 'LANGX HOME enquiry - ' + name,
      _template: 'table',
      _captcha: 'false',
      name: name,
      channel: channel,
      product: form.elements.product.value,
      qty: form.elements.qty.value,
      area: form.elements.area.value,
      note: form.elements.note.value,
      lang: state.lang,
      page: location.href,
      source: q.get('utm_source') || document.referrer || 'direct',
      utm_medium: q.get('utm_medium') || '',
      utm_campaign: q.get('utm_campaign') || '',
      message: text
    };
    try {
      const res = await fetch(SITE_CONFIG.inquiryEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.status === 'error') throw new Error(data.message || ('HTTP ' + res.status));
      if (resultTitle) resultTitle.textContent = t('form.successTitle');
      if (resultHint) resultHint.textContent = t('form.successDesc');
      toast(t('form.sent'));
      trackEvent('generate_lead', { method: 'form', lang: state.lang, source: payload.source });
    } catch (err) {
      if (resultTitle) resultTitle.textContent = t('form.error');
      if (resultHint) resultHint.textContent = t('form.demo');
      toast(t('form.error'));
      trackEvent('form_submit_error', { lang: state.lang, reason: String(err).slice(0, 80) });
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        if (submitBtn.dataset.original) submitBtn.innerHTML = submitBtn.dataset.original;
      }
    }
  });

  // 图片加载失败时不留空白
  document.addEventListener('error', e => {
    const img = e.target;
    if (img.tagName !== 'IMG' || img.dataset.failed) return;
    img.dataset.failed = '1';
    const d = document.createElement('div');
    d.className = 'img-fallback';
    d.textContent = t('ph.none');
    if (img.parentNode) img.parentNode.replaceChild(d, img);
  }, true);
}

/* =======================================================================
   14. 初始化
   ======================================================================= */
(function init() {
  if (!DATA || !DATA.products || !DATA.products.length) {
    APP.innerHTML = '<div class="container" style="padding:80px 0">数据文件 data/products.js 未加载，请先运行 tools/build_assets.py。</div>';
    return;
  }
  if (SITE_CONFIG.ga4Id) {
    const ga = document.createElement('script');
    ga.async = true;
    ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(SITE_CONFIG.ga4Id);
    document.head.appendChild(ga);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', SITE_CONFIG.ga4Id);
  }
  mountIcons(document);
  applyStaticI18n();
  renderDropdown();
  renderMobileNav();
  renderFooter();
  renderInquiry();
  bindEvents();
  render();
})();

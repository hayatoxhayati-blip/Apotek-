/* =========================================================
   ApotekHijau — Pharmacy Management Web App
   Vanilla JS, no build step. Data tersimpan di localStorage.
   ========================================================= */

/* ---------------- ICONS ---------------- */
const ICONS = {
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  dashboard: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h2.5l2.2 11.2a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L21 7H6"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.8A1.8 1.8 0 0 1 10.8 1h2.4A1.8 1.8 0 0 1 15 2.8V4"/><path d="M9 10h6M9 14h6M9 18h3"/>',
  pill: '<path d="m10.5 20.5-7-7a5 5 0 0 1 7-7l7 7a5 5 0 0 1-7 7Z"/><path d="m8.5 8.5 7 7"/>',
  package: '<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z"/><path d="M3 7l9 5 9-5M12 12v10"/>',
  truck: '<path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-5 3 3 5-7"/>',
  plug: '<path d="M9 2v6M15 2v6"/><path d="M6 8h12v3a6 6 0 0 1-6 6 6 6 0 0 1-6-6V8Z"/><path d="M12 17v5"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.56V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.56V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15 4.6a1.7 1.7 0 0 0 1.88-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.01a1.7 1.7 0 0 0 1.56 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronRight: '<path d="m9 6 6 6-6 6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  logout: '<path d="M10 17l5-5-5-5M15 12H3"/><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  trending: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/><path d="M10 11v5M14 11v5"/>',
  download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 17v3h16v-3"/>',
  printer: '<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6z"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2 6"/><path d="M20 4v7h-7"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9 2 2-2 2 2 2-3 3-2-2-2 2"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.7-7.5 1.1-1.1a5.5 5.5 0 0 0 0-7.8Z"/>',
  stethoscope: '<path d="M6 3v5a5 5 0 0 0 10 0V3"/><path d="M4 3h4M16 3h4"/><path d="M11 13v3a5 5 0 0 0 10 0v-2"/><circle cx="21" cy="12" r="2"/>',
  receipt: '<path d="M5 3h14v18l-3-2-4 2-4-2-3 2V3Z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  box: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 9v12"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  wallet: '<rect x="2" y="6" width="20" height="14" rx="2"/><path d="M2 10h20M16 15h3"/>',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 6h2M13 6h2M9 10h2M13 10h2M9 14h2M13 14h2M10 22v-4h4v4"/>',
  barcode: '<path d="M3 5v14M7 5v14M11 5v10M14 5v14M18 5v10M21 5v14"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  sliders: '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="white"/><circle cx="15" cy="12" r="2" fill="white"/><circle cx="8" cy="18" r="2" fill="white"/>',
  save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M7 3v6h9M7 21v-8h10v8"/>',
  sparkles: '<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3ZM19 17l.7 1.8L21.5 19l-1.8.7L19 21l-.7-1.3L16.5 19l1.8-.2L19 17Z"/>',
  packageOpen: '<path d="m12 2 9 5v4l-9 5-9-5V7l9-5Z"/><path d="M3 12v5l9 5 9-5v-5M12 16v6"/>',
  fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  percent: '<path d="m19 5-14 14"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z"/>'
};
function svgIcon(name){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]||ICONS.info}</svg>`;}
function hydrateIcons(root=document){
  root.querySelectorAll('[data-icon]').forEach(el=>{ if(!el.dataset.done){el.innerHTML=svgIcon(el.dataset.icon);el.dataset.done='1';} });
  root.querySelectorAll('[data-icon-small]').forEach(el=>{ if(!el.dataset.done){el.innerHTML=svgIcon(el.dataset.iconSmall);el.dataset.done='1';} });
}
const I=(name)=>svgIcon(name);

/* ---------------- SEED DATA ---------------- */
const today=new Date();
const iso=(d)=>{const x=new Date(d);return x.toISOString().slice(0,10);};
const addDays=(n)=>{const d=new Date();d.setDate(d.getDate()+n);return iso(d);};
const daysAgo=(n)=>{const d=new Date();d.setDate(d.getDate()-n);return iso(d);};

const seed={
  settings:{
    name:'Apotek Hijau Sehat', address:'Jl. Melati No. 28, RT 05/RW 12, Bandung, Jawa Barat 40234',
    phone:'(022) 7234-8899', email:'halo@apotekhijau.id', license:'SIA 0321/B/2024/KS',
    tax:10, receiptFooter:'Terima kasih telah berbelanja. konsultasikan penggunaan obat dengan apoteker kami.',
    lowStockAlert:true, expiryDays:30, poReminderDays:3,
    maxDisc:{Kasir:5,Apoteker:10,Admin:20,Pemilik:100,Teknisi:0},
    mode:'standalone', apiToken:'ah_live_8f3c91d7e24b6a05', sso:false
  },
  drugs:[
    {id:'OB-001',sku:'SKU-AMX-500',name:'Amoxicillin 500 mg',category:'Antibiotik',form:'Kapsul',strength:'500 mg',unit:'Kapsul',buy:3200,sell:5500,stock:42,min:40,barcode:'8991234500012',active:true,batches:[{no:'AMX-2401',exp:addDays(170),qty:30},{no:'AMX-2405',exp:addDays(18),qty:12}]},
    {id:'OB-002',sku:'SKU-PRM-500',name:'Paracetamol 500 mg',category:'Analgesik',form:'Tablet',strength:'500 mg',unit:'Tablet',buy:450,sell:1000,stock:320,min:100,barcode:'8991234500029',active:true,batches:[{no:'PRM-2501',exp:addDays(420),qty:200},{no:'PRM-2504',exp:addDays(250),qty:120}]},
    {id:'OB-003',sku:'SKU-IBU-400',name:'Ibuprofen 400 mg',category:'Analgesik',form:'Tablet',strength:'400 mg',unit:'Tablet',buy:800,sell:1800,stock:28,min:50,barcode:'8991234500036',active:true,batches:[{no:'IBU-2411',exp:addDays(26),qty:28}]},
    {id:'OB-004',sku:'SKU-CTL-10',name:'Cetirizine 10 mg',category:'Antihistamin',form:'Tablet',strength:'10 mg',unit:'Tablet',buy:600,sell:1500,stock:185,min:60,barcode:'8991234500043',active:true,batches:[{no:'CTL-2502',exp:addDays(300),qty:185}]},
    {id:'OB-005',sku:'SKU-OMP-20',name:'Omeprazol 20 mg',category:'Gaster',form:'Kapsul',strength:'20 mg',unit:'Kapsul',buy:1100,sell:2500,stock:16,min:40,barcode:'8991234500050',active:true,batches:[{no:'OMP-2410',exp:addDays(12),qty:16}]},
    {id:'OB-006',sku:'SKU-VIT-C',name:'Vitamin C 1000 mg',category:'Vitamin',form:'Tablet Effervescent',strength:'1000 mg',unit:'Tablet',buy:1500,sell:3500,stock:96,min:40,barcode:'8991234500067',active:true,batches:[{no:'VTC-2503',exp:addDays(380),qty:96}]},
    {id:'OB-007',sku:'SKU-MET-500',name:'Metformin 500 mg',category:'Antidiabetes',form:'Tablet',strength:'500 mg',unit:'Tablet',buy:500,sell:1200,stock:210,min:80,barcode:'8991234500074',active:true,batches:[{no:'MET-2501',exp:addDays(200),qty:210}]},
    {id:'OB-008',sku:'SKU-AML-5',name:'Amlodipin 5 mg',category:'Antihypertensi',form:'Tablet',strength:'5 mg',unit:'Tablet',buy:700,sell:1800,stock:34,min:50,barcode:'8991234500081',active:true,batches:[{no:'AML-2409',exp:addDays(21),qty:34}]},
    {id:'OB-009',sku:'SKU-ASP-80',name:'Aspirin 80 mg',category:'Kardiovaskular',form:'Tablet',strength:'80 mg',unit:'Tablet',buy:400,sell:900,stock:150,min:50,barcode:'8991234500098',active:true,batches:[{no:'ASP-2502',exp:addDays(330),qty:150}]},
    {id:'OB-010',sku:'SKU-SAL-2',name:'Salbutamol 2 mg',category:'Respirasi',form:'Tablet',strength:'2 mg',unit:'Tablet',buy:550,sell:1400,stock:12,min:30,barcode:'8991234500104',active:true,batches:[{no:'SAL-2412',exp:addDays(9),qty:12}]},
    {id:'OB-011',sku:'SKU-ORL-30',name:'Orlistat 120 mg',category:'Suplemen',form:'Kapsul',strength:'120 mg',unit:'Kapsul',buy:3500,sell:7500,stock:45,min:20,barcode:'8991234500111',active:true,batches:[{no:'ORL-2501',exp:addDays(280),qty:45}]},
    {id:'OB-012',sku:'SKU-ANT-500',name:'Antasida 500 mg',category:'Gaster',form:'Tablet Kunyah',strength:'500 mg',unit:'Tablet',buy:300,sell:800,stock:88,min:40,barcode:'8991234500128',active:true,batches:[{no:'ANT-2503',exp:addDays(190),qty:88}]},
    {id:'OB-013',sku:'SKU-DIP-50',name:'Diphenhydramine 50 mg',category:'Antihistamin',form:'Kapsul',strength:'50 mg',unit:'Kapsul',buy:650,sell:1600,stock:0,min:30,barcode:'8991234500135',active:false,batches:[]},
    {id:'OB-014',sku:'SKU-ERR-400',name:'Erythromycin 400 mg',category:'Antibiotik',form:'Tablet',strength:'400 mg',unit:'Tablet',buy:1400,sell:3000,stock:64,min:30,barcode:'8991234500142',active:true,batches:[{no:'ERY-2501',exp:addDays(150),qty:64}]}
  ],
  patients:[
    {id:'PS-001',name:'Dewi Anggraini',dob:'1989-04-12',gender:'Perempuan',phone:'0812-3344-5566',address:'Jl. Cempaka No. 7, Bandung',allergy:'Penisilin',member:'HM-0001'},
    {id:'PS-002',name:'Budi Santoso',dob:'1978-11-02',gender:'Laki-laki',phone:'0813-2211-9900',address:'Jl. Raya Dago No. 45, Bandung',allergy:'Tidak ada',member:'HM-0002'},
    {id:'PS-003',name:'Siti Nurhaliza',dob:'1995-07-21',gender:'Perempuan',phone:'0821-7788-1234',address:'Jl. Kipas Angin No. 12, Bandung',allergy:'Ibuprofen',member:'HM-0003'},
    {id:'PS-004',name:'Agus Prasetyo',dob:'1965-02-14',gender:'Laki-laki',phone:'0856-4455-7788',address:'Jl. Pasteur No. 88, Bandung',allergy:'Tidak ada',member:'HM-0004'},
    {id:'PS-005',name:'Rina Wulandari',dob:'1992-09-30',gender:'Perempuan',phone:'0811-2233-4455',address:'Jl. Braga No. 21, Bandung',allergy:'Sulfa',member:'HM-0005'},
    {id:'PS-006',name:'Childa Putri',dob:'2001-01-18',gender:'Perempuan',phone:'0822-6677-8899',address:'Jl. Lembang No. 4, Bandung',allergy:'Tidak ada',member:'HM-0006'}
  ],
  suppliers:[
    {id:'SP-001',name:'PT Medika Nusantara',contact:'Rangga Wijaya',phone:'021-5550-1122',email:'sales@medikanusantara.co.id',address:'Jl. Industri No. 10, Jakarta'},
    {id:'SP-002',name:'CV Sehat Farma',contact:'Ibu Sartini',phone:'022-7654-3210',email:'order@sehatfarma.id',address:'Jl. Suci No. 33, Bandung'},
    {id:'SP-003',name:'PT Pharma Indah',contact:'Pak Haryanto',phone:'031-8899-2211',email:'halo@pharmaindah.co.id',address:'Jl. Tambaksari No. 5, Surabaya'},
    {id:'SP-004',name:'UD Bumi Medis',contact:'Mas Arif',phone:'0274-412-889',email:'bumimedis@gmail.com',address:'Jl. Malioboro No. 60, Yogyakarta'}
  ],
  prescriptions:[
    {id:'RS-001',no:'RES-2026-0142',patientId:'PS-001',doctor:'dr. Andi Prasetyo, Sp.PD',date:daysAgo(0),status:'Menunggu',notes:'Resep baru dari klinik. Mohon verifikasi dosis.',items:[{drugId:'OB-001',qty:20,dose:'3x1 sehari setelah makan'},{drugId:'OB-006',qty:10,dose:'1x1 sehari'}]},
    {id:'RS-002',no:'RES-2026-0141',patientId:'PS-003',doctor:'dr. Maya Sari, Sp.A',date:daysAgo(1),status:'Diproses',notes:'Pasien alergi ibuprofen.',items:[{drugId:'OB-002',qty:12,dose:'3x1 sehari'},{drugId:'OB-004',qty:10,dose:'1x1 sehari'}]},
    {id:'RS-003',no:'RES-2026-0140',patientId:'PS-002',doctor:'dr. Rizky Ananda',date:daysAgo(2),status:'Siap Diambil',notes:'Sudah disiapkan, menunggu pasien.',items:[{drugId:'OB-007',qty:60,dose:'2x1 sehari'}]},
    {id:'RS-004',no:'RES-2026-0139',patientId:'PS-004',doctor:'dr. Andi Prasetyo, Sp.PD',date:daysAgo(3),status:'Selesai',notes:'Sudah diserahkan dengan konseling.',items:[{drugId:'OB-008',qty:30,dose:'1x1 pagi'},{drugId:'OB-009',qty:30,dose:'1x1 sore'}]},
    {id:'RS-005',no:'RES-2026-0138',patientId:'PS-005',doctor:'dr. Nina Wati',date:daysAgo(4),status:'Perlu Klarifikasi',notes:'Dosis amoxicillin perlu dikonfirmasi ke dokter.',items:[{drugId:'OB-001',qty:14,dose:'? x1 sehari'}]},
    {id:'RS-006',no:'RES-2026-0137',patientId:'PS-006',doctor:'dr. Maya Sari, Sp.A',date:daysAgo(5),status:'Selesai',notes:'',items:[{drugId:'OB-012',qty:20,dose:'3x1 sehari'}]}
  ],
  purchases:[
    {id:'PO-001',no:'PO-2026-0031',supplierId:'SP-001',date:daysAgo(1),status:'Dipesan',invoice:'',items:[{drugId:'OB-002',qty:200,price:450},{drugId:'OB-006',qty:100,price:1500}]},
    {id:'PO-002',no:'PO-2026-0030',supplierId:'SP-002',date:daysAgo(4),status:'Diterima',invoice:'INV-SF-22014',items:[{drugId:'OB-004',qty:100,price:600},{drugId:'OB-012',qty:80,price:300}]},
    {id:'PO-003',no:'PO-2026-0029',supplierId:'SP-003',date:daysAgo(7),status:'Diterima',invoice:'INV-PI-09121',items:[{drugId:'OB-007',qty:150,price:500}]},
    {id:'PO-004',no:'PO-2026-0028',supplierId:'SP-002',date:daysAgo(9),status:'Draft',invoice:'',items:[{drugId:'OB-005',qty:60,price:1100}]},
    {id:'PO-005',no:'PO-2026-0027',supplierId:'SP-004',date:daysAgo(12),status:'Diterima',invoice:'INV-BM-33810',items:[{drugId:'OB-009',qty:100,price:400},{drugId:'OB-010',qty:50,price:550}]}
  ],
  transactions:[
    {id:'TR-001',no:'TRX-2026-0891',date:iso(today),time:'08:42',type:'OTC',patient:'—',method:'Tunai',subtotal:12500,discount:0,total:12500,items:[{name:'Paracetamol 500 mg',qty:5,price:1000},{name:'Vitamin C 1000 mg',qty:2,price:3500}]},
    {id:'TR-002',no:'TRX-2026-0890',date:iso(today),time:'09:15',type:'Resep',patient:'Dewi Anggraini',method:'QRIS',subtotal:23500,discount:0,total:23500,items:[{name:'Amoxicillin 500 mg',qty:3,price:5500},{name:'Cetirizine 10 mg',qty:2,price:1500},{name:'Vitamin C 1000 mg',qty:3,price:3500}]},
    {id:'TR-003',no:'TRX-2026-0889',date:iso(today),time:'10:03',type:'OTC',patient:'—',method:'Transfer',subtotal:9000,discount:500,total:8500,items:[{name:'Omeprazol 20 mg',qty:2,price:2500},{name:'Antasida 500 mg',qty:5,price:800}]},
    {id:'TR-004',no:'TRX-2026-0888',date:iso(today),time:'11:27',type:'OTC',patient:'—',method:'Tunai',subtotal:18000,discount:0,total:18000,items:[{name:'Metformin 500 mg',qty:10,price:1200},{name:'Aspirin 80 mg',qty:6,price:900}]},
    {id:'TR-005',no:'TRX-2026-0887',date:daysAgo(1),time:'09:44',type:'Resep',patient:'Budi Santoso',method:'QRIS',subtotal:31200,discount:1200,total:30000,items:[{name:'Amlodipin 5 mg',qty:10,price:1800},{name:'Metformin 500 mg',qty:10,price:1200},{name:'Cetirizine 10 mg',qty:2,price:1500}]},
    {id:'TR-006',no:'TRX-2026-0886',date:daysAgo(1),time:'13:10',type:'OTC',patient:'—',method:'Tunai',subtotal:7400,discount:0,total:7400,items:[{name:'Ibuprofen 400 mg',qty:2,price:1800},{name:'Salbutamol 2 mg',qty:2,price:1400},{name:'Paracetamol 500 mg',qty:3,price:1000}]},
    {id:'TR-007',no:'TRX-2026-0885',date:daysAgo(2),time:'10:55',type:'OTC',patient:'—',method:'Transfer',subtotal:15500,discount:0,total:15500,items:[{name:'Vitamin C 1000 mg',qty:3,price:3500},{name:'Erythromycin 400 mg',qty:2,price:3000}]},
    {id:'TR-008',no:'TRX-2026-0884',date:daysAgo(3),time:'15:20',type:'Resep',patient:'Siti Nurhaliza',method:'QRIS',subtotal:42000,discount:2000,total:40000,items:[{name:'Omeprazol 20 mg',qty:10,price:2500},{name:'Amoxicillin 500 mg',qty:5,price:5500}]},
    {id:'TR-009',no:'TRX-2026-0883',date:daysAgo(4),time:'08:30',type:'OTC',patient:'—',method:'Tunai',subtotal:6600,discount:0,total:6600,items:[{name:'Cetirizine 10 mg',qty:2,price:1500},{name:'Antasida 500 mg',qty:4,price:800},{name:'Paracetamol 500 mg',qty:2,price:1000}]},
    {id:'TR-010',no:'TRX-2026-0882',date:daysAgo(5),time:'16:05',type:'OTC',patient:'—',method:'Tunai',subtotal:28000,discount:0,total:28000,items:[{name:'Orlistat 120 mg',qty:4,price:7500}]}
  ],
  users:[
    {id:'US-001',name:'Admin Apotek',email:'admin@apotekhijau.id',role:'Admin',status:'Aktif',last:'Hari ini, 08:12'},
    {id:'US-002',name:'Apoteker Utama',email:'apoteker@apotekhijau.id',role:'Apoteker',status:'Aktif',last:'Hari ini, 07:50'},
    {id:'US-003',name:'Rani Kasir',email:'kasir@apotekhijau.id',role:'Kasir',status:'Aktif',last:'Kemarin, 17:24'},
    {id:'US-004',name:'Dimas Teknisi',email:'teknisi@apotekhijau.id',role:'Teknisi',status:'Aktif',last:'Kemarin, 14:02'},
    {id:'US-005',name:'Pak Heru',email:'pemilik@apotekhijau.id',role:'Pemilik',status:'Aktif',last:'3 hari lalu'},
    {id:'US-006',name:'Sinta Kasir',email:'sinta@apotekhijau.id',role:'Kasir',status:'Nonaktif',last:'2 minggu lalu'}
  ],
  activities:[
    {text:'Transaksi TRX-2026-0891 berhasil',sub:'Kasir · Tunai',time:'08:42'},
    {text:'Resep RES-2026-0142 diterima',sub:'Integrasi klinik',time:'08:20'},
    {text:'Stok Ibuprofen 400 mg menipis',sub:'Peringatan otomatis',time:'07:55'},
    {text:'Penerimaan PO-2026-0030 dicatat',sub:'CV Sehat Farma',time:'Kemarin 16:40'},
    {text:'Data pasien PS-0006 diperbarui',sub:'Apoteker',time:'Kemarin 15:12'}
  ],
  logs:[
    {time:daysAgo(0)+' 08:20',event:'RES-2026-0142 diterima',status:'Berhasil',detail:'Resep elektronik dari Klinik Sehat Bunda'},
    {time:daysAgo(0)+' 08:21',event:'POST /api/v1/prescriptions',status:'Berhasil',detail:'Status diterima dikirim ke klinik'},
    {time:daysAgo(1)+' 14:05',event:'GET /api/v1/patients/PS-002',status:'Berhasil',detail:'Sinkronisasi data pasien'},
    {time:daysAgo(2)+' 09:33',event:'POST /api/v1/stock/availability',status:'Gagal',detail:'Timeout, retry ke-2 berhasil'},
    {time:daysAgo(3)+' 11:17',event:'POST /api/v1/transactions',status:'Berhasil',detail:'Rekonsiliasi transaksi resep'}
  ],
  retur:[
    {id:'RT-001',no:'RET-2026-0005',type:'Penjualan',refNo:'TRX-2026-0886',drugId:'OB-003',drugName:'Ibuprofen 400 mg',qty:1,reason:'Obat dikembalikan pasien',date:daysAgo(1),actor:'Rani Kasir',amount:1800},
    {id:'RT-002',no:'RET-2026-0004',type:'Pembelian',refNo:'PO-2026-0030',drugId:'OB-012',drugName:'Antasida 500 mg',qty:5,reason:'Batch tidak sesuai pesanan',date:daysAgo(2),actor:'Apoteker Utama',amount:1500}
  ],
  audit:[
    {id:'AU-001',iso:new Date().toISOString(),time:new Date().toLocaleString('id-ID'),category:'Stok',actor:'Admin Apotek',action:'Stok masuk',detail:'Paracetamol 500 mg (+200 unit)',reason:'Penerimaan barang PO-2026-0031'},
    {id:'AU-002',iso:new Date(Date.now()-3600000).toISOString(),time:new Date(Date.now()-3600000).toLocaleString('id-ID'),category:'Transaksi',actor:'Rani Kasir',action:'Transaksi TRX-2026-0891',detail:'Penjualan OTC · Rp 12.500',reason:'—'},
    {id:'AU-003',iso:new Date(Date.now()-7200000).toISOString(),time:new Date(Date.now()-7200000).toLocaleString('id-ID'),category:'Resep',actor:'Apoteker Utama',action:'Resep RES-2026-0142',detail:'Status diterima',reason:'Verifikasi awal'}
  ]
};

/* ---------------- STATE ---------------- */
const KEY='apotekhijau-v1';
let state=load();
function load(){
  try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.drugs&&s.settings)return s;}catch(e){}
  return JSON.parse(JSON.stringify(seed));
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
state.cart=state.cart||[];
state.retur=state.retur||[];
state.audit=state.audit||[];
state.selectedDrug=state.selectedDrug||state.drugs[0].id;
state.ui={page:'dashboard',role:'Admin',drugSearch:'',drugCat:'Semua',drugStatus:'Semua',cat:'Semua',kasirSearch:'',payment:'Tunai',trxType:'OTC',trxPatient:'',trxResep:'',resepTab:'Semua',returTab:'Penjualan',laporanTab:'Penjualan',laporanFrom:daysAgo(30),laporanTo:iso(today),patientSearch:'',auditSearch:'',auditCat:'Semua',auditActor:'Semua',auditFrom:daysAgo(30),auditTo:iso(today)};

/* ---------------- UTILS ---------------- */
const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rup=n=>'Rp '+(Number(n)||0).toLocaleString('id-ID');
const num=n=>(Number(n)||0).toLocaleString('id-ID');
const tgl=s=>{if(!s)return '—';const d=new Date(s);return isNaN(d)?s:d.toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'});};
const uid=(p)=>p+'-'+Math.random().toString(36).slice(2,8).toUpperCase();
const nowTime=()=>new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
const drugById=id=>state.drugs.find(d=>d.id===id);
const supById=id=>state.suppliers.find(s=>s.id===id);
const patById=id=>state.patients.find(p=>p.id===id);
const lowStock=()=>state.drugs.filter(d=>d.active&&d.stock<=d.min);
const expiring=()=>state.drugs.filter(d=>d.active&&d.batches.some(b=>daysUntil(b.exp)<=state.settings.expiryDays&&daysUntil(b.exp)>=0));
const daysUntil=s=>Math.ceil((new Date(s+'T00:00:00')-new Date(iso(today)+'T00:00:00'))/86400000);
const activeTransactions=()=>state.transactions.filter(t=>!t.cancelled);
function supplierForDrug(id){
  const p=state.purchases.filter(x=>x.items.some(i=>i.drugId===id)).sort((a,b)=>b.date.localeCompare(a.date))[0];
  if(!p)return null;
  const i=p.items.find(x=>x.drugId===id);
  return {supplier:supById(p.supplierId),no:p.no,date:p.date,price:i.price,qty:i.qty,status:p.status};
}
function audit(category,action,detail,reason='',actor){
  state.audit.unshift({id:uid('AU'),iso:new Date().toISOString(),time:new Date().toLocaleString('id-ID'),category,actor:actor||state.ui.role,action,detail,reason:reason||'—'});
  state.audit=state.audit.slice(0,300);
}
function discLimit(){const m=state.settings.maxDisc||{};const def={Kasir:5,Apoteker:10,Admin:20,Pemilik:100,Teknisi:0};return m[state.ui.role]??def[state.ui.role]??100;}
function maxDiscAmount(){return Math.floor(cartTotals().sub*discLimit()/100);}
function pendingPO(){
  const hari=state.settings.poReminderDays||3;
  return state.purchases.filter(p=>p.status!=='Diterima'&&-daysUntil(p.date)>=hari);
}
function pdfText(s){return String(s==null?'':s).replace(/[^\x20-\x7E]/g,'?').replace(/([\\()])/g,'\\$1');}
function pdfLines(text,max=88){
  const out=[];String(text).replace(/\t/g,'   ').split('\n').forEach(line=>{
    while(line.length>max){let cut=line.lastIndexOf(' ',max);if(cut<1)cut=max;out.push(line.slice(0,cut));line='   '+line.slice(cut).trim();}
    out.push(line);
  });
  return out;
}
function downloadPDF(filename,lines){
  const rows=lines.flatMap(l=>pdfLines(l));
  let content='BT\n/F1 9 Tf\n11 TL\n48 795 Td\n';
  rows.forEach((line,i)=>{if(i)content+='T*\n';content+='('+pdfText(line)+') Tj\n';});
  content+='ET\n';
  const objs=[
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>',
    '<< /Length '+content.length+' >>\nstream\n'+content+'endstream'
  ];
  let pdf='%PDF-1.4\n';const off=[0];
  objs.forEach((o,i)=>{off.push(pdf.length);pdf+=(i+1)+' 0 obj\n'+o+'\nendobj\n';});
  const xref=pdf.length;pdf+='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n';
  for(let i=1;i<=objs.length;i++)pdf+=String(off[i]).padStart(10,'0')+' 00000 n \n';
  pdf+='trailer\n<< /Size '+(objs.length+1)+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF';
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([pdf],{type:'application/pdf'}));a.download=filename;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
const badge=(text,tone)=>`<span class="badge b-${tone}">${esc(text)}</span>`;
function toast(msg,type='ok'){
  const el=document.createElement('div');el.className='toast '+(type==='ok'?'':type);
  el.innerHTML=I(type==='error'?'alert':type==='warn'?'alert':'checkCircle')+`<span>${esc(msg)}</span>`;
  $('#toastRoot').appendChild(el);
  setTimeout(()=>{el.style.opacity='0';el.style.transform='translateX(20px)';el.style.transition='.25s';setTimeout(()=>el.remove(),260);},3000);
}
function logAct(text,sub){state.activities.unshift({text,sub:sub||'Sistem',time:nowTime()});state.activities=state.activities.slice(0,20);}
function modal({title,sub='',body,foot='',size=''}){
  $('#modalRoot').innerHTML=`<div class="modal-overlay" data-act="close-modal-overlay"><div class="modal ${size}" role="dialog" aria-modal="true">`+
    `<div class="modal-head"><div><h3>${esc(title)}</h3>${sub?`<p>${esc(sub)}</p>`:''}</div><button class="icon-btn" data-act="close-modal" aria-label="Tutup">${I('x')}</button></div>`+
    `<div class="modal-body">${body}</div>${foot?`<div class="modal-foot">${foot}</div>`:''}</div></div>`;
  hydrateIcons($('#modalRoot'));
}
function closeModal(){$('#modalRoot').innerHTML='';}
function confirmBox(title,msg,onYes){
  modal({title,sub:'Konfirmasi tindakan',size:'narrow',
    body:`<div class="callout amber">${I('alert')}<div>${esc(msg)}</div></div>`,
    foot:`<button class="btn btn-outline" data-act="close-modal">Batal</button><button class="btn btn-danger" data-act="confirm-yes">Ya, lanjutkan</button>`});
  window.__confirm=onYes;
}
function downloadCSV(filename,rows){
  const csv=rows.map(r=>r.map(v=>`"${String(v==null?'':v).replace(/"/g,'""')}"`).join(';')).join('\r\n');
  const blob=new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8;'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function printHTML(title,html){
  const f=document.createElement('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0;';
  document.body.appendChild(f);
  f.contentWindow.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>body{font-family:Arial,sans-serif;padding:24px;color:#111}h1{font-size:20px;margin:0 0 4px}h2{font-size:14px;margin:0 0 18px}table{width:100%;border-collapse:collapse;font-size:12px}th,td{text-align:left;padding:7px;border-bottom:1px solid #ccc}th{background:#f2f7f4}.r{text-align:right}.b{font-weight:bold}.c{text-align:center;margin:18px 0;color:#555}</style></head><body>${html}</body></html>`);
  f.contentWindow.document.close();
  setTimeout(()=>{f.contentWindow.print();setTimeout(()=>f.remove(),1000);},350);
}

/* ---------------- NAV ---------------- */
const NAV=[
  {group:'Utama',items:[
    {id:'dashboard',label:'Dashboard',icon:'dashboard',roles:['Admin','Apoteker','Kasir','Pemilik','Teknisi']},
    {id:'kasir',label:'Penjualan / Kasir',icon:'cart',roles:['Admin','Apoteker','Kasir']},
    {id:'resep',label:'Resep',icon:'clipboard',roles:['Admin','Apoteker','Kasir','Teknisi'],badge:()=>state.prescriptions.filter(p=>p.status==='Menunggu').length}
  ]},
  {group:'Data Master',items:[
    {id:'obat',label:'Data Obat',icon:'pill',roles:['Admin','Apoteker','Kasir','Teknisi']},
    {id:'pasien',label:'Pasien / Pelanggan',icon:'users',roles:['Admin','Apoteker','Kasir']},
    {id:'pemasok',label:'Pemasok',icon:'building',roles:['Admin','Apoteker','Teknisi','Pemilik']}
  ]},
  {group:'Operasional',items:[
    {id:'persediaan',label:'Persediaan & Kartu Stok',icon:'package',roles:['Admin','Apoteker','Teknisi'],badge:()=>lowStock().length},
    {id:'pembelian',label:'Pembelian',icon:'truck',roles:['Admin','Apoteker','Teknisi','Pemilik'],badge:()=>pendingPO().length},
    {id:'retur',label:'Retur',icon:'refresh',roles:['Admin','Apoteker','Kasir','Teknisi']}
  ]},
  {group:'Sistem',items:[
    {id:'laporan',label:'Laporan',icon:'chart',roles:['Admin','Apoteker','Pemilik']},
    {id:'audit',label:'Riwayat & Audit',icon:'history',roles:['Admin','Apoteker','Pemilik']},
    {id:'integrasi',label:'Integrasi Klinik',icon:'plug',roles:['Admin','Pemilik']},
    {id:'pengguna',label:'Pengguna & Hak Akses',icon:'shield',roles:['Admin','Pemilik']},
    {id:'pengaturan',label:'Pengaturan',icon:'settings',roles:['Admin','Pemilik']}
  ]}
];
const can=(roles)=>roles.includes(state.ui.role);
function visibleNav(){return NAV.map(g=>({...g,items:g.items.filter(i=>can(i.roles))})).filter(g=>g.items.length);}
function renderNav(){
  $('#mainNav').innerHTML=visibleNav().map(g=>`<div class="nav-group"><div class="nav-group-title">${g.group}</div>`+
    g.items.map(i=>{const b=i.badge?i.badge():0;return `<button class="nav-item ${state.ui.page===i.id?'active':''}" data-act="nav" data-page="${i.id}">${I(i.icon)}<span>${i.label}</span>${b?`<span class="nav-badge">${b}</span>`:''}</button>`;}).join('')+`</div>`).join('');
}
function go(page){
  if(!visibleNav().some(g=>g.items.some(i=>i.id===page))){toast('Peran Anda tidak memiliki akses ke menu ini.','error');return;}
  state.ui.page=page;$('#sidebar').classList.remove('open');$('.sidebar-overlay').classList.remove('show');render();
}

/* ---------------- RENDER DISPATCH ---------------- */
const PAGES={dashboard:pageDashboard,kasir:pageKasir,resep:pageResep,obat:pageObat,persediaan:pagePersediaan,pembelian:pagePembelian,retur:pageRetur,pemasok:pagePemasok,pasien:pagePasien,laporan:pageLaporan,audit:pageAudit,integrasi:pageIntegrasi,pengguna:pagePengguna,pengaturan:pagePengaturan};
function render(){
  renderNav();updateChrome();
  const fn=PAGES[state.ui.page]||pageDashboard;
  $('#view').innerHTML=fn();
  hydrateIcons($('#view'));
  window.scrollTo({top:0,behavior:'instant'});
}
function updateChrome(){
  const roleNames={Admin:'Administrator',Apoteker:'Apoteker',Kasir:'Kasir / Petugas',Teknisi:'Tenaga Teknis',Pemilik:'Pemilik'};
  const name=state.ui.role==='Admin'?'Admin Apotek':state.ui.role==='Pemilik'?'Pak Heru':state.ui.role==='Apoteker'?'Apoteker Utama':state.ui.role==='Kasir'?'Rani Kasir':'Dimas Teknisi';
  const initials=name.split(' ').filter((w,i)=>i<2).map(w=>w[0]).join('').toUpperCase();
  $('#topName').textContent=name;$('#sideName').textContent=name;
  $('#topRole').textContent=roleNames[state.ui.role];$('#sideRole').textContent=roleNames[state.ui.role];
  $('#topAvatar').textContent=initials;$('#sideAvatar').textContent=initials;
  $('#modeLabel').textContent=state.settings.mode==='integrated'?'Terintegrasi Klinik':'Standalone';
  $('#modeDesc').textContent=state.settings.mode==='integrated'?'Terhubung API dengan sistem klinik.':'Apotek beroperasi mandiri tanpa sistem klinik.';
  $('#todayChip').textContent=new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  $('#appBrand').innerHTML=`<span class="brand-mark">${I('leaf')}</span><span class="brand-text">Apotek<span>Hijau</span></span>`;
  hydrateIcons($('#appBrand'));
}
function head(title,desc,actions=''){
  return `<div class="page-head"><div><div class="eyebrow">APLIKASI MANAJEMEN APOTEK</div><h1>${title}</h1><p>${desc}</p></div><div class="page-actions">${actions}</div></div>`;
}

/* ---------------- DASHBOARD ---------------- */
function pageDashboard(){
  const h=new Date().getHours();
  const salam=h<11?'Selamat pagi':h<15?'Selamat siang':h<19?'Selamat sore':'Selamat malam';
  const name=state.ui.role==='Admin'?'Admin':state.ui.role;
  const todayTrx=activeTransactions().filter(t=>t.date===iso(today));
  const omzet=todayTrx.reduce((a,t)=>a+t.total,0);
  const ls=lowStock(),ex=expiring();
  const baseline=[85000,72000,96000,110000,78000,125000,62000];
  const week=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-(6-i));const ds=iso(d);return activeTransactions().filter(t=>t.date===ds).reduce((a,t)=>a+t.total,0)||baseline[i];});
  const max=Math.max(...week,1);
  const pts=week.map((v,i)=>[20+i*93,165-(v/max)*125]);
  const line=pts.map(p=>p.join(',')).join(' ');
  const area=`M${pts[0][0]},165 L${pts.map(p=>p.join(',')).join(' L')} L${pts[pts.length-1][0]},165 Z`;
  const labels=['Sen','Sel','Rab','Kam','Jum','Sab','Min'];
  const stat=(icon,label,value,foot,tone='')=>`<div class="card stat-card"><div class="stat-top"><span class="stat-icon ${tone}">${I(icon)}</span></div><div class="stat-label">${label}</div><div class="stat-value">${value}</div><div class="stat-foot">${foot}</div></div>`;
  return head(`${salam}, ${name} 👋`,'Berikut ringkasan aktivitas apotek Anda hari ini.',
    `<button class="btn btn-outline" data-act="nav" data-page="laporan">${I('download')} Laporan</button><button class="btn btn-primary" data-act="nav" data-page="kasir">${I('plus')} Transaksi Baru</button>`)+
  `<div class="grid g-4 mb-16">
    ${stat('wallet','Penjualan Hari Ini',rup(omzet),`<span class="delta">+12,4%</span> dari kemarin`)}
    ${stat('receipt','Transaksi Hari Ini',todayTrx.length,`${todayTrx.filter(t=>t.type==='Resep').length} resep · ${todayTrx.filter(t=>t.type==='OTC').length} OTC`,'blue')}
    ${stat('alert','Stok Menipis',ls.length,`Perlu segera dipesan`,'amber')}
    ${stat('clock','Kedaluwarsa Dekat',ex.length,`Dalam ${state.settings.expiryDays} hari`,'red')}
  </div>
  <div class="grid g-3 mb-16">
    <div class="card" style="grid-column:span 2">
      <div class="card-head"><div><h3>Penjualan 7 Hari Terakhir</h3><p>Total omzet transaksi per hari</p></div><div class="legend"><i></i> Omzet (Rp)</div></div>
      <div class="card-body"><svg class="chart-svg" viewBox="0 0 620 185" preserveAspectRatio="none">
        <defs><linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#15803d"/></linearGradient>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a7f3d0" stop-opacity=".6"/><stop offset="1" stop-color="#a7f3d0" stop-opacity="0"/></linearGradient></defs>
        ${[40,75,110,145].map(y=>`<line class="chart-grid" x1="20" x2="600" y1="${y}" y2="${y}"/>`).join('')}
        <path d="${area}" fill="url(#areaGrad)"/><polyline class="chart-line" points="${line}"/>
        ${pts.map(p=>`<circle class="chart-dot" cx="${p[0]}" cy="${p[1]}" r="4"/>`).join('')}
      </svg><div class="chart-labels">${labels.map(l=>`<span>${l}</span>`).join('')}</div></div>
    </div>
    <div class="card">
      <div class="card-head"><div><h3>Stok Menipis</h3><p>Obat di bawah stok minimum</p></div><button class="btn btn-sm btn-soft" data-act="nav" data-page="persediaan">Lihat semua</button></div>
      <div class="card-body">${ls.slice(0,5).map(d=>{const pct=Math.min(100,Math.round(d.stock/d.min*100));return `<div style="margin-bottom:14px"><div class="row-flex" style="justify-content:space-between;margin-bottom:6px"><div class="row-flex"><span class="avatar-sm">${esc(d.name[0])}</span><div><strong class="small">${esc(d.name)}</strong><div class="tiny muted">${esc(d.sku)}</div></div></div><span class="badge b-amber">${d.stock}/${d.min}</span></div><div class="progress"><span style="width:${pct}%;background:${d.stock===0?'var(--red)':'linear-gradient(90deg,#fbbf24,#f59e0b)'}"></span></div></div>`;}).join('')||'<div class="empty">Semua stok dalam kondisi aman</div>'}</div>
    </div>
  </div>
  <div class="grid g-2">
    <div class="card"><div class="card-head"><div><h3>Obat Mendekati Kedaluwarsa</h3><p>Berdasarkan batch dengan tanggal terdekat</p></div><button class="btn btn-sm btn-outline" data-act="nav" data-page="persediaan">Kelola stok</button></div>
      <div class="table-wrap"><table><thead><tr><th>Obat</th><th>Batch</th><th>Kedaluwarsa</th><th class="right">Sisa</th></tr></thead><tbody>
      ${ex.flatMap(d=>d.batches.filter(b=>daysUntil(b.exp)<=state.settings.expiryDays&&daysUntil(b.exp)>=0).map(b=>`<tr><td><span class="main-cell">${esc(d.name)}</span><div class="sub-cell">${esc(d.sku)}</div></td><td class="small">${esc(b.no)}</td><td>${badge(tgl(b.exp),'red')}<div class="tiny muted">${daysUntil(b.exp)} hari lagi</div></td><td class="right small">${b.qty} ${esc(d.unit)}</td></tr>`)).join('')||'<tr><td colspan="4" class="empty">Tidak ada obat mendekati kedaluwarsa</td></tr>'}
      </tbody></table></div></div>
    <div class="card"><div class="card-head"><div><h3>Aktivitas Terbaru</h3><p>Riwayat kegiatan di aplikasi</p></div><button class="btn btn-sm btn-outline" data-act="notifications">Notifikasi</button></div>
      <div class="card-body"><div class="timeline">${state.activities.slice(0,5).map(a=>`<div class="tl-item"><strong>${esc(a.text)}</strong><p>${esc(a.sub)}</p><time>${esc(a.time)}</time></div>`).join('')}</div></div></div>
  </div>`;
}

/* ---------------- KASIR ---------------- */
function cartItems(){return state.cart.map(c=>({...c,d:drugById(c.id)})).filter(c=>c.d);}
function cartTotals(){
  const items=cartItems();const sub=items.reduce((a,c)=>a+c.qty*c.d.sell,0);
  const disc=Number(state.ui.discount)||0;
  return {items,sub,disc,total:Math.max(0,sub-disc)};
}
function pageKasir(){
  const q=state.ui.kasirSearch.toLowerCase();
  const prods=state.drugs.filter(d=>d.active&&(state.ui.cat==='Semua'||d.category===state.ui.cat)&&(!q||d.name.toLowerCase().includes(q)||d.sku.toLowerCase().includes(q)||d.barcode.includes(q)));
  const cats=['Semua',...new Set(state.drugs.map(d=>d.category))];
  const {items,sub,disc,total}=cartTotals();
  return head('Penjualan / Kasir','Catat transaksi OTC dan resep, kelola keranjang, lalu cetak struk.',
    `<button class="btn btn-outline" data-act="nav" data-page="resep">${I('clipboard')} Daftar Resep</button><button class="btn btn-outline" data-act="riwayat">${I('history')} Riwayat Transaksi</button>`)+
  `<div class="kasir-layout">
    <div class="kasir-left card">
      <div class="card-head"><div><h3>Katalog Obat</h3><p>Pilih produk untuk ditambahkan ke keranjang</p></div><span class="badge b-green">${prods.length} produk</span></div>
      <div class="toolbar" style="border-top:0"><div class="search-box">${I('search')}<input data-live="kasirSearch" value="${esc(state.ui.kasirSearch)}" placeholder="Cari nama / SKU / barcode obat..."/></div><span class="tiny muted">Klik produk untuk menambah</span></div>
      <div class="category-chips">${cats.map(c=>`<button class="chip ${state.ui.cat===c?'active':''}" data-act="cat" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}</div>
      <div class="product-grid">${prods.map(d=>`<button class="product-card ${d.stock===0?'oos':''}" data-act="add-cart" data-id="${d.id}" ${d.stock===0?'disabled':''}>
        <span class="p-icon">${I('pill')}</span><div class="p-name">${esc(d.name)}</div><div class="p-meta">${esc(d.category)} · ${esc(d.strength)}</div>
        <div class="p-bottom"><div><div class="p-price">${rup(d.sell)}</div><div class="p-stock">Stok: ${d.stock} ${esc(d.unit)}</div></div><span class="add-plus">${I('plus')}</span></div></button>`).join('')||'<div class="empty">Produk tidak ditemukan</div>'}</div>
    </div>
    <div class="card cart">
      <div class="card-head"><div><h3>${I('cart')} Keranjang</h3><p>${items.length} item dalam transaksi</p></div><button class="icon-btn" data-act="clear-cart" title="Kosongkan">${I('trash')}</button></div>
      <div class="cart-body">${items.map(c=>`<div class="cart-item"><div class="cart-info"><strong>${esc(c.d.name)}</strong><small>${rup(c.d.sell)} / ${esc(c.d.unit)}</small><div class="qty-ctrl"><button class="qty-btn" data-act="cart-qty" data-id="${c.id}" data-step="-1">−</button><span class="qty-val">${c.qty}</span><button class="qty-btn" data-act="cart-qty" data-id="${c.id}" data-step="1">+</button><button class="icon-action danger" style="margin-left:6px" data-act="cart-remove" data-id="${c.id}">${I('trash')}</button></div></div><div class="cart-price">${rup(c.qty*c.d.sell)}</div></div>`).join('')||`<div class="empty">${I('cart')}<p>Belum ada item.<br/>Klik produk di katalog.</p></div>`}</div>
      <div class="cart-summary">
        <div class="sum-row"><span>Jenis transaksi</span><select class="select" style="height:30px;width:110px" data-change="trxType"><option ${state.ui.trxType==='OTC'?'selected':''}>OTC</option><option ${state.ui.trxType==='Resep'?'selected':''}>Resep</option></select></div>
        ${state.ui.trxType==='Resep'?`<div class="sum-row"><span>Pasien</span><select class="select" style="height:30px;width:132px" data-change="trxPatient"><option value="">Pilih pasien</option>${state.patients.map(p=>`<option value="${p.id}" ${state.ui.trxPatient===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}</select></div><div class="sum-row"><span>No. Resep</span><select class="select" style="height:30px;width:132px" data-change="trxResep"><option value="">Pilih resep</option>${state.prescriptions.filter(r=>r.status!=='Selesai').map(r=>`<option value="${r.id}" ${state.ui.trxResep===r.id?'selected':''}>${esc(r.no)}</option>`).join('')}</select></div>`:''}
        <div class="sum-row"><span>Subtotal</span><strong>${rup(sub)}</strong></div>
        <div class="sum-row"><span>Diskon <span class="muted">maks ${discLimit()}%</span></span><input class="discount-input" type="number" min="0" max="${maxDiscAmount()}" data-live="discount" value="${disc}" placeholder="0"/></div>
        <div class="tiny muted right" style="margin:-2px 0 4px">Batas peran ${esc(state.ui.role)}: ${rup(maxDiscAmount())}</div>
        <div class="sum-row"><span>Metode bayar</span><select class="select" style="height:30px;width:110px" data-change="payment">${['Tunai','QRIS','Transfer','Kartu'].map(m=>`<option ${state.ui.payment===m?'selected':''}>${m}</option>`).join('')}</select></div>
        <div class="sum-row total"><span>Total</span><span>${rup(total)}</span></div>
        <button class="btn btn-primary btn-lg btn-full" style="margin-top:14px" data-act="pay" ${items.length?'':'disabled'}>${I('checkCircle')} Proses Pembayaran</button>
        <div class="tiny muted center" style="margin-top:8px">${state.ui.trxType==='Resep'?'Resep akan ditutup otomatis setelah dibayar.':'Stok akan berkurang otomatis setelah pembayaran.'}</div>
      </div>
    </div>
  </div>`;
}

/* ---------------- RESEP ---------------- */
function resepStatus(s){return {'Menunggu':'b-blue','Diproses':'b-amber','Siap Diambil':'b-violet','Selesai':'b-green','Perlu Klarifikasi':'b-red'}[s]||'b-gray';}
function pageResep(){
  const tabs=['Semua','Menunggu','Diproses','Siap Diambil','Selesai','Perlu Klarifikasi'];
  const list=state.prescriptions.filter(r=>state.ui.resepTab==='Semua'||r.status===state.ui.resepTab);
  return head('Resep','Terima, verifikasi, siapkan, dan serahkan obat kepada pasien.',
    `<button class="btn btn-primary" data-act="new-resep">${I('plus')} Resep Baru</button>`)+
  `<div class="card"><div class="toolbar"><div class="tabs">${tabs.map(t=>`<button class="tab ${state.ui.resepTab===t?'active':''}" data-act="resep-tab" data-tab="${t}">${t}${t==='Menunggu'?` (${state.prescriptions.filter(r=>r.status==='Menunggu').length})`:''}</button>`).join('')}</div><span class="tiny muted" style="margin-left:auto">${list.length} resep ditampilkan</span></div>
   <div class="table-wrap"><table><thead><tr><th>No. Resep</th><th>Pasien</th><th>Dokter / Pemberi</th><th>Tanggal</th><th>Item</th><th>Status</th><th class="right">Aksi</th></tr></thead><tbody>
   ${list.map(r=>`<tr><td><span class="main-cell">${esc(r.no)}</span><div class="sub-cell">${r.id}</div></td><td class="small">${esc(patById(r.patientId)?.name||'—')}</td><td class="small">${esc(r.doctor)}</td><td class="small">${tgl(r.date)}</td><td class="small">${r.items.length} item</td><td>${badge(r.status,resepStatus(r.status).replace('b-',''))}</td>
   <td><div class="table-actions"><button class="icon-action" title="Detail" data-act="resep-detail" data-id="${r.id}">${I('eye')}</button><button class="icon-action" title="Ubah status" data-act="resep-next" data-id="${r.id}">${I('checkCircle')}</button></div></td></tr>`).join('')||'<tr><td colspan="7" class="empty">Tidak ada resep pada kategori ini</td></tr>'}
   </tbody></table></div></div>`;
}

/* ---------------- DATA OBAT ---------------- */
function pageObat(){
  const q=state.ui.drugSearch.toLowerCase();
  const list=state.drugs.filter(d=>(state.ui.drugCat==='Semua'||d.category===state.ui.drugCat)&&(state.ui.drugStatus==='Semua'||(state.ui.drugStatus==='Aktif'?d.active:!d.active))&&(!q||d.name.toLowerCase().includes(q)||d.sku.toLowerCase().includes(q)||d.barcode.includes(q)));
  const cats=['Semua',...new Set(state.drugs.map(d=>d.category))];
  return head('Data Obat','Kelola master data obat: SKU, kategori, bentuk, harga, barcode, dan status.',
    `<button class="btn btn-outline" data-act="export-obat">${I('download')} Ekspor CSV</button><button class="btn btn-primary" data-act="new-obat">${I('plus')} Tambah Obat</button>`)+
  `<div class="card"><div class="toolbar">
    <div class="search-box">${I('search')}<input data-live="drugSearch" value="${esc(state.ui.drugSearch)}" placeholder="Cari nama, SKU, atau barcode..."/></div>
    <select class="select" data-change="drugCat">${cats.map(c=>`<option ${state.ui.drugCat===c?'selected':''}>${esc(c)}</option>`).join('')}</select>
    <select class="select" data-change="drugStatus"><option ${state.ui.drugStatus==='Semua'?'selected':''}>Semua</option><option ${state.ui.drugStatus==='Aktif'?'selected':''}>Aktif</option><option ${state.ui.drugStatus==='Nonaktif'?'selected':''}>Nonaktif</option></select>
    <span class="tiny muted" style="margin-left:auto">${list.length} dari ${state.drugs.length} obat</span></div>
   <div class="table-wrap"><table><thead><tr><th>Kode / SKU</th><th>Nama Obat</th><th>Kategori</th><th>Pemasok</th><th>Stok</th><th>Harga Jual</th><th>Status</th><th class="right">Aksi</th></tr></thead><tbody>
   ${list.map(d=>{const sp=supplierForDrug(d.id);return `<tr><td class="small"><span class="main-cell">${esc(d.sku)}</span><div class="sub-cell">${esc(d.id)}</div></td><td><span class="main-cell">${esc(d.name)}</span><div class="sub-cell">${esc(d.form)} · ${esc(d.strength)} · ${esc(d.unit)}</div></td><td class="small">${esc(d.category)}</td><td class="small">${sp?`<span class="main-cell">${esc(sp.supplier?.name||'—')}</span><div class="sub-cell">${esc(sp.no)} · ${tgl(sp.date)}</div>`:'<span class="muted">—</span>'}</td><td>${badge(d.stock+' '+d.unit,d.stock<=d.min?'amber':'green')}</td><td class="small">${rup(d.sell)}<div class="sub-cell">Beli ${rup(d.buy)}</div></td><td>${badge(d.active?'Aktif':'Nonaktif',d.active?'green':'gray')}</td>
   <td><div class="table-actions"><button class="icon-action" title="Ubah" data-act="edit-obat" data-id="${d.id}">${I('edit')}</button><button class="icon-action" title="${d.active?'Nonaktifkan':'Aktifkan'}" data-act="toggle-obat" data-id="${d.id}">${I(d.active?'x':'check')}</button><button class="icon-action danger" title="Hapus" data-act="del-obat" data-id="${d.id}">${I('trash')}</button></div></td></tr>`;}).join('')||'<tr><td colspan="8" class="empty">Obat tidak ditemukan</td></tr>'}
   </tbody></table></div></div>`;
}
function obatForm(d){
  d=d||{};
  return `<div class="form-grid">
    <div class="field"><label>Nama Obat *</label><input class="input" name="name" value="${esc(d.name||'')}" required placeholder="Contoh: Paracetamol 500 mg"/></div>
    <div class="field"><label>Kode / SKU *</label><input class="input" name="sku" value="${esc(d.sku||'')}" required placeholder="SKU-..." /></div>
    <div class="field"><label>Kategori</label><select class="select" name="category">${[...new Set(state.drugs.map(x=>x.category))].map(c=>`<option ${d.category===c?'selected':''}>${esc(c)}</option>`).join('')}</select></div>
    <div class="field"><label>Bentuk Sediaan</label><select class="select" name="form">${['Tablet','Kapsul','Sirup','Serbuk','Salep','Tablet Kunyah','Tablet Effervescent','Injeksi'].map(f=>`<option ${d.form===f?'selected':''}>${f}</option>`).join('')}</select></div>
    <div class="field"><label>Kekuatan</label><input class="input" name="strength" value="${esc(d.strength||'')}" placeholder="500 mg"/></div>
    <div class="field"><label>Satuan</label><input class="input" name="unit" value="${esc(d.unit||'Tablet')}" required/></div>
    <div class="field"><label>Harga Beli (Rp)</label><input class="input" type="number" min="0" name="buy" value="${d.buy||0}" required/></div>
    <div class="field"><label>Harga Jual (Rp)</label><input class="input" type="number" min="0" name="sell" value="${d.sell||0}" required/></div>
    <div class="field"><label>Stok Awal</label><input class="input" type="number" min="0" name="stock" value="${d.stock||0}"/></div>
    <div class="field"><label>Stok Minimum</label><input class="input" type="number" min="0" name="min" value="${d.min||0}"/></div>
    <div class="field field-full"><label>Barcode</label><input class="input" name="barcode" value="${esc(d.barcode||'')}" placeholder="899..."/></div>
    <label class="check field-full"><input type="checkbox" name="active" ${d.active!==false?'checked':''}/><span>Status aktif (dapat dijual)</span></label>
  </div>`;
}

/* ---------------- PERSEDIAAN ---------------- */
function pagePersediaan(){
  const d=drugById(state.selectedDrug)||state.drugs[0];
  const totalUnit=state.drugs.reduce((a,x)=>a+x.stock,0);
  const totalNilai=state.drugs.reduce((a,x)=>a+x.stock*x.buy,0);
  const ls=lowStock();
  const stat=(icon,label,value,tone='')=>`<div class="card stat-card"><div class="stat-top"><span class="stat-icon ${tone}">${I(icon)}</span></div><div class="stat-label">${label}</div><div class="stat-value" style="font-size:22px">${value}</div></div>`;
  return head('Persediaan & Kartu Stok','Pantau stok masuk/keluar, penyesuaian, batch, dan tanggal kedaluwarsa.',
    `<button class="btn btn-outline" data-act="mutasi" data-type="Keluar">${I('minus')} Stok Keluar</button><button class="btn btn-primary" data-act="mutasi" data-type="Masuk">${I('plus')} Stok Masuk</button>`)+
  `<div class="grid g-3 mb-16">${stat('pill','Total Jenis Obat',state.drugs.length+' SKU')}${stat('package','Total Unit Stok',num(totalUnit)+' unit','blue')}${stat('wallet','Nilai Stok (Modal)',rup(totalNilai),'amber')}</div>
  <div class="grid g-2 mb-16">
    <div class="card"><div class="card-head"><div><h3>Kartu Stok Obat</h3><p>Pilih obat untuk melihat detail &amp; batch</p></div><select class="select" style="max-width:190px" data-change="selectDrug">${state.drugs.map(x=>`<option value="${x.id}" ${x.id===d.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select></div>
      <div class="card-body">
        <div class="row-flex" style="margin-bottom:14px"><span class="stat-icon">${I('pill')}</span><div><strong style="font-size:14px">${esc(d.name)}</strong><div class="tiny muted">${esc(d.sku)} · ${esc(d.category)}</div></div></div>
        <div class="kv"><span>Stok saat ini</span><strong>${d.stock} ${esc(d.unit)}</strong></div>
        <div class="kv"><span>Stok minimum</span><strong>${d.min} ${esc(d.unit)}</strong></div>
        <div class="kv"><span>Harga beli / jual</span><strong>${rup(d.buy)} / ${rup(d.sell)}</strong></div>
        <div class="kv"><span>Status</span><strong>${badge(d.active?'Aktif':'Nonaktif',d.active?'green':'gray')}</strong></div>
        ${(()=>{const sp=supplierForDrug(d.id);return `<div class="kv"><span>Pemasok terakhir</span><strong style="text-align:right">${sp?`${esc(sp.supplier?.name||'—')}<div class="sub-cell">${esc(sp.no)} · ${tgl(sp.date)}</div>`:'<span class="muted">Belum ada riwayat pembelian</span>'}</strong></div>`;})()}
        <div class="divider"></div><div class="section-title"><span class="mini-dot"></span> Batch &amp; Kedaluwarsa</div>
        <div class="table-wrap"><table><thead><tr><th>No. Batch</th><th>Expired</th><th class="right">Qty</th></tr></thead><tbody>${d.batches.map(b=>`<tr><td class="small">${esc(b.no)}</td><td>${badge(tgl(b.exp),daysUntil(b.exp)<=state.settings.expiryDays?'red':'green')}</td><td class="right small">${b.qty}</td></tr>`).join('')||'<tr><td colspan="3" class="empty">Belum ada batch</td></tr>'}</tbody></table></div>
        <div style="display:flex;gap:8px;margin-top:14px"><button class="btn btn-soft btn-sm" data-act="mutasi" data-type="Masuk">${I('plus')} Stok Masuk</button><button class="btn btn-outline btn-sm" data-act="mutasi" data-type="Keluar">${I('minus')} Stok Keluar</button><button class="btn btn-outline btn-sm" data-act="mutasi" data-type="Penyesuaian">${I('sliders')} Penyesuaian</button></div>
      </div></div>
    <div class="card"><div class="card-head"><div><h3>Peringatan Stok</h3><p>Obat dengan stok di bawah minimum</p></div>${badge(ls.length+' obat','amber')}</div>
      <div class="table-wrap"><table><thead><tr><th>Obat</th><th class="right">Stok</th><th class="right">Min.</th><th></th></tr></thead><tbody>
      ${ls.map(x=>`<tr><td><span class="main-cell">${esc(x.name)}</span><div class="sub-cell">${esc(x.sku)}</div></td><td class="right">${badge(String(x.stock),'red')}</td><td class="right small">${x.min}</td><td><button class="btn btn-sm btn-soft" data-act="pilih-obat" data-id="${x.id}">Kartu stok</button></td></tr>`).join('')||'<tr><td colspan="4" class="empty">Semua stok aman</td></tr>'}
      </tbody></table></div>
      <div class="card-body"><div class="callout">${I('info')}<div><strong>Satu sumber data.</strong> Setiap perubahan stok dicatat sebagai riwayat/audit beserta alasan, pengguna, dan waktu.</div></div></div>
    </div>
  </div>`;
}

/* ---------------- PEMBELIAN ---------------- */
function poTotal(p){return p.items.reduce((a,i)=>a+i.qty*i.price,0);}
function pagePembelian(){
  return head('Pembelian & Pemasok','Buat pesanan pembelian, terima barang, dan catat faktur pemasok.',
    `<button class="btn btn-primary" data-act="new-po">${I('plus')} Pesanan Baru</button>`)+
  `<div class="card"><div class="card-head"><div><h3>Pesanan Pembelian</h3><p>${state.purchases.length} dokumen pembelian tercatat</p></div><div class="tabs"><button class="tab active">Semua</button><button class="tab" data-act="po-filter" data-status="Dipesan">Dipesan</button><button class="tab" data-act="po-filter" data-status="Diterima">Diterima</button></div></div>
   <div class="table-wrap"><table><thead><tr><th>No. PO</th><th>Pemasok</th><th>Tanggal</th><th class="right">Total</th><th>Faktur</th><th>Status</th><th class="right">Aksi</th></tr></thead><tbody>
   ${state.purchases.map(p=>`<tr><td><span class="main-cell">${esc(p.no)}</span><div class="sub-cell">${p.id}</div></td><td class="small">${esc(supById(p.supplierId)?.name||'—')}</td><td class="small">${tgl(p.date)}</td><td class="right small">${rup(poTotal(p))}</td><td class="small">${p.invoice?esc(p.invoice):'<span class="muted">—</span>'}</td><td>${badge(p.status,p.status==='Diterima'?'green':p.status==='Dipesan'?'blue':'gray')}</td>
   <td><div class="table-actions">${p.status!=='Diterima'?`<button class="btn btn-sm btn-soft" data-act="terima-po" data-id="${p.id}">${I('check')} Terima</button>`:`<button class="icon-action" title="Detail" data-act="po-detail" data-id="${p.id}">${I('eye')}</button>`}<button class="icon-action danger" title="Hapus" data-act="del-po" data-id="${p.id}">${I('trash')}</button></div></td></tr>`).join('')||'<tr><td colspan="7" class="empty">Belum ada pesanan</td></tr>'}
   </tbody></table></div></div>`;
}

/* ---------------- RETUR ---------------- */
function returRefItems(type,refNo){
  if(type==='Penjualan'){
    const t=state.transactions.find(x=>x.no===refNo);
    return t?t.items.map(i=>({drugId:state.drugs.find(d=>d.name===i.name)?.id||'',name:i.name,price:i.price,qty:i.qty})):[];
  }
  const p=state.purchases.find(x=>x.no===refNo);
  return p?p.items.map(i=>({drugId:i.drugId,name:drugById(i.drugId)?.name||i.drugId,price:i.price,qty:i.qty})):[];
}
function returAlready(type,refNo,drugId){
  return state.retur.filter(r=>r.type===type&&r.refNo===refNo&&r.drugId===drugId).reduce((a,r)=>a+r.qty,0);
}
function populateReturRef(){
  const typeSel=$('#returType'),refSel=$('#returRef');if(!typeSel||!refSel)return;
  const list=typeSel.value==='Penjualan'?activeTransactions():state.purchases;
  refSel.innerHTML=list.map(x=>`<option value="${esc(x.no)}">${esc(x.no)} · ${tgl(x.date)}</option>`).join('');
  populateReturItems();
}
function populateReturItems(){
  const type=$('#returType')?.value,ref=$('#returRef')?.value,sel=$('#returItem');if(!sel)return;
  const items=returRefItems(type,ref);
  sel.innerHTML=items.map(i=>{const sisa=i.qty-returAlready(type,ref,i.drugId);return `<option value="${esc(i.drugId)}" data-price="${i.price}" data-max="${sisa}">${esc(i.name)} · tersisa ${sisa}</option>`;}).join('')||'<option value="">Tidak ada item</option>';
  const q=$('#returQty');if(q&&items.length)q.max=Math.max(1,items[0].qty-returAlready(type,ref,items[0].drugId));
}
function pageRetur(){
  const tab=state.ui.returTab;
  const list=state.retur.filter(r=>tab==='Semua'||r.type===tab);
  const totalNilai=list.reduce((a,r)=>a+(r.amount||0),0);
  return head('Retur','Catat pengembalian barang penjualan/pembelian dan sesuaikan stok otomatis.',
    `<button class="btn btn-primary" data-act="new-retur">${I('plus')} Retur Baru</button>`)+
  `<div class="grid g-3 mb-16">
    <div class="card stat-card"><div class="stat-top"><span class="stat-icon amber">${I('refresh')}</span></div><div class="stat-label">Total Retur</div><div class="stat-value" style="font-size:22px">${state.retur.length}</div></div>
    <div class="card stat-card"><div class="stat-top"><span class="stat-icon blue">${I('receipt')}</span></div><div class="stat-label">Retur Penjualan</div><div class="stat-value" style="font-size:22px">${state.retur.filter(r=>r.type==='Penjualan').length}</div></div>
    <div class="card stat-card"><div class="stat-top"><span class="stat-icon">${I('truck')}</span></div><div class="stat-label">Nilai Retur</div><div class="stat-value" style="font-size:22px">${rup(totalNilai)}</div></div>
  </div>
  <div class="card"><div class="toolbar"><div class="tabs">${['Penjualan','Pembelian','Semua'].map(t=>`<button class="tab ${tab===t?'active':''}" data-act="retur-tab" data-tab="${t}">${t}</button>`).join('')}</div><span class="tiny muted" style="margin-left:auto">${list.length} retur ditampilkan</span></div>
   <div class="table-wrap"><table><thead><tr><th>No. Retur</th><th>Jenis</th><th>Referensi</th><th>Obat</th><th class="right">Qty</th><th class="right">Nilai</th><th>Alasan</th><th>Tanggal / Petugas</th></tr></thead><tbody>
   ${list.map(r=>`<tr><td><span class="main-cell">${esc(r.no)}</span><div class="sub-cell">${esc(r.id)}</div></td><td>${badge(r.type,r.type==='Penjualan'?'blue':'amber')}</td><td class="small">${esc(r.refNo)}</td><td class="small main-cell">${esc(r.drugName)}</td><td class="right small">${r.qty}</td><td class="right small">${rup(r.amount||0)}</td><td class="small">${esc(r.reason)}</td><td class="small">${tgl(r.date)}<div class="sub-cell">${esc(r.actor||'—')}</div></td></tr>`).join('')||'<tr><td colspan="8" class="empty">Belum ada retur pada kategori ini</td></tr>'}
   </tbody></table></div>
   <div class="card-body"><div class="callout">${I('shield')}<div>Retur penjualan menambah stok, retur pembelian mengurangi stok. Semua retur dicatat di <strong>Riwayat &amp; Audit</strong> dengan alasan dan petugas.</div></div></div></div>`;
}
function returForm(){
  modal({title:'Retur Baru',sub:'Pilih transaksi/pesanan, obat, jumlah, dan alasan',size:'wide',
    body:`<form data-form="retur" class="form-grid">
      <div class="field"><label>Jenis Retur</label><select class="select" name="type" id="returType" data-change="returType"><option ${state.ui.returTab!=='Pembelian'?'selected':''}>Penjualan</option><option ${state.ui.returTab==='Pembelian'?'selected':''}>Pembelian</option></select></div>
      <div class="field"><label>No. Referensi</label><select class="select" name="refNo" id="returRef" data-change="returRef"></select></div>
      <div class="field"><label>Obat</label><select class="select" name="drugId" id="returItem"></select></div>
      <div class="field"><label>Jumlah</label><input class="input" type="number" name="qty" id="returQty" min="1" value="1"/></div>
      <div class="field field-full"><label>Alasan Retur *</label><input class="input" name="reason" required placeholder="Contoh: barang rusak / salah kirim"/></div>
      <div class="field field-full"><div class="callout amber">${I('alert')}<div>Jumlah tidak boleh melebihi sisa item yang belum diretur. Stok akan disesuaikan otomatis setelah disimpan.</div></div></div>
      <div class="field-full"><button class="btn btn-primary" type="submit">${I('save')} Simpan Retur</button></div></form>`});
  populateReturRef();
}
function saveRetur(fd){
  const v=k=>String(fd.get(k)||'').trim();
  const type=v('type'),refNo=v('refNo'),drugId=v('drugId'),qty=Number(v('qty'))||0;
  const items=returRefItems(type,refNo),item=items.find(i=>i.drugId===drugId);
  if(!item||!qty){toast('Pilih obat dan jumlah yang valid.','error');return;}
  const sisa=item.qty-returAlready(type,refNo,drugId);
  if(qty>sisa){toast('Jumlah melebihi sisa yang bisa diretur ('+sisa+').','error');return;}
  const d=drugById(drugId);
  if(type==='Penjualan'){
    d.stock+=qty;d.batches.push({no:'RET-'+refNo.slice(-4),exp:addDays(365),qty});
  }else{
    let rem=qty;d.batches.sort((a,b)=>a.exp.localeCompare(b.exp)).forEach(b=>{const take=Math.min(rem,b.qty);b.qty-=take;rem-=take;});
    d.batches=d.batches.filter(b=>b.qty>0);d.stock=Math.max(0,d.stock-qty);
  }
  const r={id:uid('RT'),no:'RET-2026-'+String(6+state.retur.length).padStart(4,'0'),type,refNo,drugId,drugName:item.name,qty,reason:v('reason'),date:iso(today),actor:state.ui.role,amount:item.price*qty};
  state.retur.unshift(r);
  audit('Retur','Retur '+r.no+' ('+type+')',item.name+' · '+qty+' unit · '+refNo,v('reason'));
  logAct('Retur '+r.no+' dicatat',item.name+' · '+qty);save();closeModal();render();toast('Retur disimpan, stok disesuaikan.');
}

/* ---------------- PEMASOK ---------------- */
function supplierDrugs(sid){
  const map=new Map();
  state.purchases.filter(p=>p.supplierId===sid).slice().sort((a,b)=>b.date.localeCompare(a.date)).forEach(p=>{
    p.items.forEach(i=>{if(!map.has(i.drugId))map.set(i.drugId,{drug:drugById(i.drugId),price:i.price,qty:i.qty,no:p.no,date:p.date,status:p.status});});
  });
  return [...map.values()].filter(x=>x.drug);
}
function pagePemasok(){
  const semuaObat=new Set(state.purchases.flatMap(p=>p.items.map(i=>i.drugId))).size;
  return head('Pemasok','Data pemasok, kontak, dan daftar obat yang mereka suplai.',
    `<button class="btn btn-primary" data-act="new-sup">${I('plus')} Tambah Pemasok</button>`)+
  `<div class="card mb-16"><div class="card-body" style="display:flex;gap:26px;align-items:center;flex-wrap:wrap">
    <div class="row-flex"><span class="stat-icon">${I('building')}</span><div><div class="stat-label">Total Pemasok</div><strong style="font-size:18px">${state.suppliers.length}</strong></div></div>
    <div class="row-flex"><span class="stat-icon blue">${I('pill')}</span><div><div class="stat-label">Jenis Obat Tersuplai</div><strong style="font-size:18px">${semuaObat}</strong></div></div>
    <div class="row-flex"><span class="stat-icon amber">${I('truck')}</span><div><div class="stat-label">Pesanan Pembelian</div><strong style="font-size:18px">${state.purchases.length}</strong></div></div>
    <span class="tiny muted" style="margin-left:auto">Daftar obat diambil dari riwayat pesanan pembelian tiap pemasok.</span>
  </div></div>
  <div class="grid g-2">${state.suppliers.map(s=>{
    const obat=supplierDrugs(s.id);
    return `<div class="card"><div class="card-body">
      <div class="row-flex" style="margin-bottom:14px"><span class="stat-icon">${I('building')}</span><div><strong style="font-size:14px">${esc(s.name)}</strong><div class="tiny muted">${esc(s.id)} · ${state.purchases.filter(p=>p.supplierId===s.id).length} pesanan</div></div><div style="margin-left:auto"><button class="icon-action" data-act="edit-sup" data-id="${s.id}" title="Ubah pemasok">${I('edit')}</button></div></div>
      <div class="kv"><span>Kontak</span><strong>${esc(s.contact)}</strong></div><div class="kv"><span>Telepon</span><strong>${esc(s.phone)}</strong></div><div class="kv"><span>Email</span><strong>${esc(s.email)}</strong></div><div class="kv"><span>Alamat</span><strong style="text-align:right;max-width:60%">${esc(s.address)}</strong></div>
      <div class="divider"></div>
      <div class="section-title" style="justify-content:space-between"><span class="row-flex" style="gap:8px"><span class="mini-dot"></span> Daftar Obat dari Pemasok Ini</span>${badge(obat.length+' obat',obat.length?'green':'gray')}</div>
      ${obat.length?`<div class="table-wrap"><table><thead><tr><th>Nama Obat</th><th>SKU</th><th class="right">Harga Beli</th><th class="right">Qty</th></tr></thead><tbody>${obat.map(o=>`<tr><td><span class="main-cell small">${esc(o.drug.name)}</span><div class="sub-cell">${esc(o.drug.category)} · ${esc(o.drug.form)}</div></td><td class="small">${esc(o.drug.sku)}</td><td class="right small">${rup(o.price)}</td><td class="right small">${o.qty} ${esc(o.drug.unit)}<div class="sub-cell">${esc(o.no)}</div></td></tr>`).join('')}</tbody></table></div>`:`<div class="callout">${I('info')}<div>Belum ada obat tercatat. Buat pesanan pembelian untuk pemasok ini agar daftar obat tampil di sini.</div></div>`}
    </div></div>`;
  }).join('')}</div>`;
}

/* ---------------- PASIEN ---------------- */
function pagePasien(){
  const q=state.ui.patientSearch.toLowerCase();
  const list=state.patients.filter(p=>!q||p.name.toLowerCase().includes(q)||p.member.toLowerCase().includes(q)||p.phone.includes(q));
  return head('Pasien / Pelanggan','Profil pasien, riwayat resep, dan catatan alergi dengan pembatasan akses.',
    `<button class="btn btn-primary" data-act="new-pasien">${I('plus')} Tambah Pasien</button>`)+
  `<div class="card"><div class="toolbar"><div class="search-box">${I('search')}<input data-live="patientSearch" value="${esc(state.ui.patientSearch)}" placeholder="Cari nama, No. member, atau telepon..."/></div><span class="tiny muted" style="margin-left:auto">${list.length} pasien</span></div>
   <div class="table-wrap"><table><thead><tr><th>Pasien</th><th>No. Member</th><th>Tanggal Lahir</th><th>Telepon</th><th>Alergi</th><th class="right">Aksi</th></tr></thead><tbody>
   ${list.map(p=>`<tr><td><div class="row-flex"><span class="avatar-sm">${esc(p.name[0])}</span><div><span class="main-cell">${esc(p.name)}</span><div class="sub-cell">${esc(p.gender)} · ${esc(p.id)}</div></div></div></td><td class="small">${esc(p.member)}</td><td class="small">${tgl(p.dob)}</td><td class="small">${esc(p.phone)}</td><td>${badge(p.allergy==='Tidak ada'?'Tidak ada':p.allergy,p.allergy==='Tidak ada'?'green':'amber')}</td><td><div class="table-actions"><button class="icon-action" data-act="pasien-detail" data-id="${p.id}" title="Detail">${I('eye')}</button><button class="icon-action" data-act="edit-pasien" data-id="${p.id}" title="Ubah">${I('edit')}</button><button class="icon-action danger" data-act="del-pasien" data-id="${p.id}" title="Hapus">${I('trash')}</button></div></td></tr>`).join('')||'<tr><td colspan="6" class="empty">Pasien tidak ditemukan</td></tr>'}
   </tbody></table></div></div>`;
}

/* ---------------- LAPORAN ---------------- */
function pageLaporan(){
  const tabs=['Penjualan','Pembelian','Stok','Kedaluwarsa','Stok Menipis','Riwayat Transaksi'];
  const from=state.ui.laporanFrom,to=state.ui.laporanTo;
  const inRange=d=>d>=from&&d<=to;
  const trx=activeTransactions().filter(t=>inRange(t.date));
  const omzet=trx.reduce((a,t)=>a+t.total,0);
  const po=state.purchases.filter(p=>inRange(p.date));
  const belanja=po.reduce((a,p)=>a+poTotal(p),0);
  let headCells=[],rows=[];
  if(state.ui.laporanTab==='Penjualan'){
    headCells=['No. Transaksi','Tanggal','Jenis','Pasien','Metode','Total'];
    rows=trx.map(t=>[t.no,tgl(t.date)+' '+t.time,t.type,t.patient,t.method,rup(t.total)]);
  }else if(state.ui.laporanTab==='Pembelian'){
    headCells=['No. PO','Tanggal','Pemasok','Status','Faktur','Total'];
    rows=po.map(p=>[p.no,tgl(p.date),supById(p.supplierId)?.name||'',p.status,p.invoice||'—',rup(poTotal(p))]);
  }else if(state.ui.laporanTab==='Stok'){
    headCells=['Kode','Nama Obat','Kategori','Stok','Minimum','Nilai Stok'];
    rows=state.drugs.map(d=>[d.sku,d.name,d.category,d.stock+' '+d.unit,d.min,rup(d.stock*d.buy)]);
  }else if(state.ui.laporanTab==='Kedaluwarsa'){
    headCells=['Nama Obat','Batch','Kedaluwarsa','Sisa Hari','Qty','Status'];
    rows=state.drugs.flatMap(d=>d.batches.map(b=>[d.name,b.no,tgl(b.exp),daysUntil(b.exp)+' hari',b.qty,daysUntil(b.exp)<=state.settings.expiryDays?'Perlu perhatian':'Aman']));
  }else if(state.ui.laporanTab==='Stok Menipis'){
    headCells=['Kode','Nama Obat','Kategori','Stok','Minimum','Selisih','Pemasok'];
    rows=lowStock().map(d=>[d.sku,d.name,d.category,d.stock+' '+d.unit,d.min,Math.max(0,d.min-d.stock)+' '+d.unit,supplierForDrug(d.id)?.supplier?.name||'—']);
  }else{
    headCells=['No. Transaksi','Tanggal','Jenis','Pasien','Metode','Total','Status','Alasan Pembatalan'];
    rows=state.transactions.filter(t=>inRange(t.date)).map(t=>[t.no,tgl(t.date)+' '+t.time,t.type,t.patient,t.method,rup(t.total),t.cancelled?'Dibatalkan':'Berhasil',t.cancelReason||'—']);
  }
  let summary;
  if(state.ui.laporanTab==='Penjualan')summary=[
    {l:'Total Transaksi',v:trx.length,i:'receipt'},{l:'Omzet',v:rup(omzet),i:'wallet'},{l:'Rata-rata',v:rup(trx.length?omzet/trx.length:0),i:'chart'},{l:'Transaksi Resep',v:trx.filter(t=>t.type==='Resep').length,i:'clipboard'}
  ];
  else if(state.ui.laporanTab==='Pembelian')summary=[
    {l:'Total PO',v:po.length,i:'truck'},{l:'Total Pembelian',v:rup(belanja),i:'wallet'},{l:'Sudah Diterima',v:po.filter(p=>p.status==='Diterima').length,i:'checkCircle'},{l:'Menunggu',v:po.filter(p=>p.status!=='Diterima').length,i:'clock'}
  ];
  else if(state.ui.laporanTab==='Stok Menipis')summary=[
    {l:'Obat Menipis',v:lowStock().length,i:'alert'},{l:'Stok Habis',v:state.drugs.filter(d=>d.active&&d.stock===0).length,i:'x'},{l:'Total Selisih',v:num(lowStock().reduce((a,d)=>a+Math.max(0,d.min-d.stock),0))+' unit',i:'package'},{l:'Sudah Dipesan',v:pendingPO().length+' PO',i:'truck'}
  ];
  else if(state.ui.laporanTab==='Riwayat Transaksi'){
    const semua=state.transactions.filter(t=>inRange(t.date)),batal=semua.filter(t=>t.cancelled);
    summary=[{l:'Total Transaksi',v:semua.length,i:'receipt'},{l:'Dibatalkan',v:batal.length,i:'x'},{l:'Omzet Bersih',v:rup(semua.filter(t=>!t.cancelled).reduce((a,t)=>a+t.total,0)),i:'wallet'},{l:'Transaksi Resep',v:semua.filter(t=>t.type==='Resep').length,i:'clipboard'}];
  }
  else summary=[{l:'Jenis Obat',v:state.drugs.length,i:'pill'},{l:'Total Unit',v:num(state.drugs.reduce((a,d)=>a+d.stock,0)),i:'package'},{l:'Stok Menipis',v:lowStock().length,i:'alert'},{l:'Batch Dekat ED',v:expiring().length,i:'clock'}];
  return head('Laporan','Lihat dan ekspor laporan penjualan, pembelian, stok, serta obat kedaluwarsa.',
    `<button class="btn btn-outline" data-act="download-laporan-pdf">${I('download')} Unduh PDF</button><button class="btn btn-outline" data-act="print-laporan">${I('printer')} Cetak</button><button class="btn btn-primary" data-act="export-laporan">${I('download')} Ekspor Excel</button>`)+
  `<div class="grid g-4 mb-16">${summary.map(s=>`<div class="card stat-card"><div class="stat-top"><span class="stat-icon">${I(s.i)}</span></div><div class="stat-label">${s.l}</div><div class="stat-value" style="font-size:21px">${s.v}</div></div>`).join('')}</div>
  <div class="card"><div class="toolbar"><div class="tabs">${tabs.map(t=>`<button class="tab ${state.ui.laporanTab===t?'active':''}" data-act="laporan-tab" data-tab="${t}">${t}</button>`).join('')}</div>
    <div style="margin-left:auto;display:flex;gap:8px;align-items:center"><span class="tiny muted">Dari</span><input type="date" class="input" style="width:140px" value="${from}" data-change="laporanFrom"/><span class="tiny muted">Sampai</span><input type="date" class="input" style="width:140px" value="${to}" data-change="laporanTo"/></div></div>
   <div class="table-wrap"><table><thead><tr>${headCells.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((v,i)=>`<td class="${i===r.length-1?'right main-cell':''}">${v}</td>`).join('')}</tr>`).join('')||`<tr><td colspan="${headCells.length}" class="empty">Tidak ada data pada rentang tanggal ini</td></tr>`}</tbody></table></div>
   <div class="card-body" style="display:flex;justify-content:space-between;align-items:center"><span class="tiny muted">Menampilkan ${rows.length} baris · ${state.settings.name}</span><span class="tiny muted">Diekspor dengan format CSV/Excel</span></div>
  </div>`;
}

/* ---------------- RIWAYAT & AUDIT ---------------- */
function pageAudit(){
  const u=state.ui;
  const actors=['Semua',...new Set(state.audit.map(a=>a.actor))];
  const list=state.audit.filter(a=>{
    const d=(a.iso||'').slice(0,10);
    const q=u.auditSearch.toLowerCase();
    return (u.auditCat==='Semua'||a.category===u.auditCat)&&
      (u.auditActor==='Semua'||a.actor===u.auditActor)&&
      (!u.auditFrom||!d||d>=u.auditFrom)&&(!u.auditTo||!d||d<=u.auditTo)&&
      (!q||[a.action,a.detail,a.reason,a.actor,a.category].join(' ').toLowerCase().includes(q));
  });
  const cats=['Semua',...new Set(state.audit.map(a=>a.category))];
  return head('Riwayat & Audit','Jejak semua perubahan: stok, transaksi, resep, retur, pengguna, dan pengaturan.',
    `<button class="btn btn-outline" data-act="export-audit">${I('download')} Ekspor CSV</button>`)+
  `<div class="grid g-3 mb-16">
    <div class="card stat-card"><div class="stat-top"><span class="stat-icon">${I('history')}</span></div><div class="stat-label">Total Catatan</div><div class="stat-value" style="font-size:22px">${state.audit.length}</div></div>
    <div class="card stat-card"><div class="stat-top"><span class="stat-icon amber">${I('sliders')}</span></div><div class="stat-label">Perubahan Stok</div><div class="stat-value" style="font-size:22px">${state.audit.filter(a=>a.category==='Stok').length}</div></div>
    <div class="card stat-card"><div class="stat-top"><span class="stat-icon blue">${I('x')}</span></div><div class="stat-label">Pembatalan & Retur</div><div class="stat-value" style="font-size:22px">${state.audit.filter(a=>a.category==='Pembatalan'||a.category==='Retur').length}</div></div>
  </div>
  <div class="card"><div class="toolbar">
    <div class="search-box">${I('search')}<input data-live="auditSearch" value="${esc(u.auditSearch)}" placeholder="Cari aksi, detail, alasan, atau pengguna..."/></div>
    <select class="select" data-change="auditCat">${cats.map(c=>`<option ${u.auditCat===c?'selected':''}>${esc(c)}</option>`).join('')}</select>
    <select class="select" data-change="auditActor">${actors.map(c=>`<option ${u.auditActor===c?'selected':''}>${esc(c)}</option>`).join('')}</select>
    <input type="date" class="input" style="width:135px" value="${u.auditFrom}" data-change="auditFrom"/>
    <input type="date" class="input" style="width:135px" value="${u.auditTo}" data-change="auditTo"/>
    <span class="tiny muted" style="margin-left:auto">${list.length} catatan</span></div>
   <div class="table-wrap"><table><thead><tr><th>Waktu</th><th>Kategori</th><th>Pengguna</th><th>Aksi</th><th>Detail</th><th>Alasan / Koreksi</th></tr></thead><tbody>
   ${list.map(a=>`<tr><td class="small nowrap">${esc(a.time)}</td><td>${badge(a.category,a.category==='Stok'?'amber':a.category==='Transaksi'?'green':a.category==='Pembatalan'||a.category==='Retur'?'red':'blue')}</td><td class="small">${esc(a.actor)}</td><td class="small main-cell">${esc(a.action)}</td><td class="small">${esc(a.detail)}</td><td class="small">${esc(a.reason||'—')}</td></tr>`).join('')||'<tr><td colspan="6" class="empty">Tidak ada catatan pada filter ini</td></tr>'}
   </tbody></table></div>
   <div class="card-body"><div class="callout">${I('shield')}<div>Setiap tindakan penting dicatat dengan <strong>pengguna, waktu, dan alasan</strong>. Gunakan filter untuk menelusuri koreksi stok maupun pembatalan transaksi.</div></div></div></div>`;
}

/* ---------------- INTEGRASI ---------------- */
function pageIntegrasi(){
  const on=state.settings.mode==='integrated';
  const endpoints=[
    ['GET','/api/v1/patients/{id}','Sinkronisasi identitas pasien minimum','link'],
    ['POST','/api/v1/prescriptions','Terima resep elektronik dari klinik','clipboard'],
    ['PATCH','/api/v1/prescriptions/{id}/status','Kirim status layanan resep','activity'],
    ['GET','/api/v1/stock/availability','Informasi ketersediaan obat','package'],
    ['POST','/api/v1/transactions','Rekonsiliasi penyerahan & biaya','receipt']
  ];
  return head('Integrasi Klinik','Hubungkan apotek dengan sistem klinik melalui API. Mode mandiri tetap tersedia.',
    `<button class="btn btn-outline" data-act="regenerate-token">${I('refresh')} Buat Token Baru</button><button class="btn btn-primary" data-act="test-connection">${I('activity')} Uji Koneksi</button>`)+
  `<div class="card mb-16"><div class="card-body" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
    <span class="stat-icon ${on?'':'blue'}" style="width:46px;height:46px">${I(on?'link':'package')}</span>
    <div style="flex:1;min-width:220px"><strong style="font-size:15px">${on?'Mode Terintegrasi Klinik':'Mode Standalone'}</strong><div class="small muted" style="margin-top:4px">${on?'Apotek menerima resep & data pasien dari klinik melalui API dan mengirim kembali status penyerahan.':'Apotek beroperasi sendiri. Data obat, stok, transaksi, resep, pemasok, dan laporan dikelola di aplikasi ini.'}</div></div>
    ${badge(on?'Aktif':'Nonaktif',on?'green':'gray')}<button class="switch ${on?'on':''}" data-act="toggle-mode" aria-label="Ubah mode"></button>
  </div></div>
  <div class="grid g-2 mb-16">
    <div class="card"><div class="card-head"><div><h3>Dokumentasi Endpoint</h3><p>Autentikasi token · enkripsi koneksi · log integrasi</p></div>${badge('5 endpoint','green')}</div><div class="card-body">
      ${endpoints.map(([m,p,d,ic])=>`<div class="row-flex" style="padding:10px 0;border-bottom:1px solid var(--line)"><span class="stat-icon" style="width:32px;height:32px">${I(ic)}</span><div style="flex:1;min-width:0"><div class="row-flex"><span class="badge ${m==='GET'?'b-blue':m==='POST'?'b-green':'b-amber'} b-plain">${m}</span><code class="small" style="margin-left:8px">${esc(p)}</code></div><div class="tiny muted" style="margin-top:4px">${d}</div></div></div>`).join('')}
    </div></div>
    <div class="card"><div class="card-head"><div><h3>Konfigurasi &amp; Keamanan</h3><p>Pengaturan koneksi dan identitas pengguna</p></div></div><div class="card-body">
      <div class="field" style="margin-bottom:16px"><label>API Token</label><div class="row-flex"><input class="input" id="apiToken" value="${esc(state.settings.apiToken)}" readonly/><button class="btn btn-outline btn-icon" data-act="copy-token" title="Salin">${I('copy')}</button></div><div class="tiny muted" style="margin-top:5px">Simpan token dengan aman. Jangan bagikan kepada pihak lain.</div></div>
      <div class="setting-row"><div><strong>Single Sign-On (SSO)</strong><p>Pemetaan akun antara klinik dan apotek</p></div><button class="switch ${state.settings.sso?'on':''}" data-act="toggle-sso"></button></div>
      <div class="setting-row"><div><strong>Log integrasi</strong><p>Catat setiap permintaan dan respons API</p></div>${badge('Aktif','green')}</div>
      <div class="setting-row"><div><strong>Mekanisme retry</strong><p>Pengiriman ulang otomatis saat koneksi gagal</p></div>${badge('3x','blue')}</div>
      <div class="callout" style="margin-top:16px">${I('shield')}<div>Data pasien dan resep hanya ditampilkan kepada petugas berwenang sesuai prinsip <strong>access by role</strong>.</div></div>
    </div></div>
  </div>
  <div class="card"><div class="card-head"><div><h3>Log Sinkronisasi</h3><p>Riwayat pertukaran data dengan sistem klinik</p></div><button class="icon-btn" data-act="test-connection" title="Uji koneksi">${I('refresh')}</button></div>
   <div class="table-wrap"><table><thead><tr><th>Waktu</th><th>Event</th><th>Detail</th><th>Status</th></tr></thead><tbody>${state.logs.map(l=>`<tr><td class="small">${esc(l.time)}</td><td class="small main-cell">${esc(l.event)}</td><td class="small">${esc(l.detail)}</td><td>${badge(l.status,l.status==='Berhasil'?'green':'red')}</td></tr>`).join('')}</tbody></table></div></div>`;
}

/* ---------------- PENGGUNA ---------------- */
const ROLE_MATRIX=[
  ['Dashboard','✓','✓','✓','✓','✓'],['Penjualan / Kasir','✓','✓','✓','—','—'],
  ['Resep','✓','✓','✓','—','✓'],['Data Obat','✓','✓','✓','—','✓'],
  ['Persediaan','✓','✓','—','—','✓'],['Pembelian & Pemasok','✓','✓','—','✓','✓'],
  ['Pasien','✓','✓','✓','—','—'],['Laporan','✓','✓','—','✓','—'],
  ['Integrasi Klinik','✓','—','—','✓','—'],['Pengguna & Hak Akses','✓','—','—','✓','—']
];
function pagePengguna(){
  return head('Pengguna & Hak Akses','Kelola akun dan pastikan setiap peran hanya mendapat menu sesuai kewenangannya.',
    `<button class="btn btn-primary" data-act="new-user">${I('plus')} Tambah Pengguna</button>`)+
  `<div class="card mb-16"><div class="card-head"><div><h3>Daftar Pengguna</h3><p>${state.users.length} akun terdaftar</p></div></div><div class="table-wrap"><table><thead><tr><th>Nama</th><th>Email</th><th>Peran</th><th>Status</th><th>Login Terakhir</th><th class="right">Aksi</th></tr></thead><tbody>
   ${state.users.map(u=>`<tr><td><div class="row-flex"><span class="avatar-sm">${esc(u.name[0])}</span><span class="main-cell">${esc(u.name)}</span></div></td><td class="small">${esc(u.email)}</td><td>${badge(u.role,u.role==='Admin'?'green':u.role==='Apoteker'?'blue':u.role==='Pemilik'?'violet':'gray')}</td><td>${badge(u.status,u.status==='Aktif'?'green':'red')}</td><td class="small muted">${esc(u.last)}</td><td><div class="table-actions"><button class="icon-action" data-act="toggle-user" data-id="${u.id}" title="Ubah status">${I(u.status==='Aktif'?'x':'check')}</button><button class="icon-action danger" data-act="del-user" data-id="${u.id}" title="Hapus">${I('trash')}</button></div></td></tr>`).join('')}
   </tbody></table></div></div>
  <div class="card"><div class="card-head"><div><h3>Matriks Hak Akses</h3><p>Rincian menu yang tersedia untuk setiap peran</p></div>${I('shield')}</div><div class="table-wrap"><table><thead><tr><th>Modul</th><th>Admin</th><th>Apoteker</th><th>Kasir</th><th>Pemilik</th><th>Teknisi</th></tr></thead><tbody>
   ${ROLE_MATRIX.map(r=>`<tr>${r.map((v,i)=>`<td class="${i===0?'main-cell small':'center'}">${i===0?v:(v==='✓'?`<span style="color:var(--g-600)">${I('check')}</span>`:'<span class="muted">—</span>')}</td>`).join('')}</tr>`).join('')}
   </tbody></table></div></div>`;
}

/* ---------------- PENGATURAN ---------------- */
function pagePengaturan(){
  const s=state.settings;
  return head('Pengaturan','Profil apotek, format struk, pajak, satuan, dan konfigurasi operasional.',
    `<button class="btn btn-primary" data-act="submit-settings">${I('save')} Simpan Perubahan</button>`)+
  `<div class="grid g-2">
   <div class="card"><div class="card-head"><div><h3>Profil Apotek</h3><p>Informasi yang tampil pada struk &amp; laporan</p></div>${I('building')}</div><div class="card-body">
    <form data-form="settings" class="form-grid">
    <div class="field field-full"><label>Nama Apotek</label><input class="input" name="name" value="${esc(s.name)}" required/></div>
    <div class="field field-full"><label>Alamat</label><textarea class="textarea" name="address">${esc(s.address)}</textarea></div>
    <div class="field"><label>Telepon</label><input class="input" name="phone" value="${esc(s.phone)}"/></div>
    <div class="field"><label>Email</label><input class="input" name="email" value="${esc(s.email)}"/></div>
    <div class="field"><label>No. Izin (SIA)</label><input class="input" name="license" value="${esc(s.license)}"/></div>
    <div class="field"><label>Pajak / Biaya (%)</label><input class="input" type="number" min="0" max="100" name="tax" value="${s.tax}"/></div>
    <div class="field field-full"><div class="section-title"><span class="mini-dot"></span> Batas Diskon per Peran (%)</div></div>
    ${['Kasir','Apoteker','Admin','Pemilik','Teknisi'].map(r=>`<div class="field"><label>${r}</label><input class="input" type="number" min="0" max="100" name="disc${r}" value="${(s.maxDisc||{})[r]??0}"/></div>`).join('')}
    <div class="field field-full"><label>Catatan Kaki Struk</label><textarea class="textarea" name="receiptFooter">${esc(s.receiptFooter)}</textarea></div>
    <div class="field-full"><button class="btn btn-primary" type="submit">${I('save')} Simpan Pengaturan</button></div></form>
   </div></div>
   <div class="card"><div class="card-head"><div><h3>Konfigurasi Operasional</h3><p>Peringatan &amp; preferensi sistem</p></div>${I('sliders')}</div><div class="card-body">
    <div class="setting-row"><div><strong>Peringatan stok minimum</strong><p>Tampilkan notifikasi saat stok di bawah minimum</p></div><button class="switch ${s.lowStockAlert?'on':''}" data-act="toggle-setting" data-key="lowStockAlert"></button></div>
    <div class="setting-row"><div><strong>Ambang kedaluwarsa</strong><p>Hari menjelang kedaluwarsa untuk peringatan</p></div><input class="input" style="width:80px" type="number" min="1" value="${s.expiryDays}" data-change="expiryDays"/></div>
    <div class="setting-row"><div><strong>Pengingat PO belum diterima</strong><p>Hari sejak pesanan dibuat sebelum muncul di notifikasi</p></div><input class="input" style="width:80px" type="number" min="1" value="${s.poReminderDays||3}" data-change="poReminderDays"/></div>
    <div class="setting-row"><div><strong>Mode operasional</strong><p>Standalone atau terintegrasi dengan klinik</p></div>${badge(s.mode==='integrated'?'Terintegrasi':'Standalone',s.mode==='integrated'?'green':'blue')}</div>
    <div class="setting-row"><div><strong>Satuan bawaan</strong><p>Tablet, kapsul, botol, tube, dll.</p></div><button class="btn btn-sm btn-outline" data-act="satuan">Kelola</button></div>
    <div class="setting-row"><div><strong>Format struk</strong><p>Ukuran kertas 58 mm · header &amp; footer custom</p></div><button class="btn btn-sm btn-outline" data-act="format-struk">Pratinjau</button></div>
    <div class="divider"></div><div class="section-title"><span class="mini-dot"></span> Keamanan &amp; Data</div>
    <div class="callout">${I('shield')}<div>Data pasien dan resep dilindungi. Lakukan pencadangan berkala dan pantau riwayat aktivitas pengguna.</div></div>
    <div style="display:flex;gap:8px;margin-top:16px"><button class="btn btn-outline btn-sm" data-act="backup">${I('download')} Cadangkan Data</button><button class="btn btn-danger btn-sm" data-act="reset-data">${I('refresh')} Reset Data Demo</button></div>
   </div></div>
  </div>`;
}

/* ---------------- ACTIONS ---------------- */
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act]');if(!el)return;
  const a=el.dataset.act,d=el.dataset;
  if(a==='close-modal-overlay'&&e.target!==el)return;
  switch(a){
    case 'nav':go(d.page);break;
    case 'close-modal':case 'close-modal-overlay':closeModal();break;
    case 'confirm-yes':{const fn=window.__confirm;closeModal();if(fn)fn();break;}
    case 'open-sidebar':$('#sidebar').classList.add('open');$('.sidebar-overlay').classList.add('show');break;
    case 'close-sidebar':$('#sidebar').classList.remove('open');$('.sidebar-overlay').classList.remove('show');break;
    case 'logout':showLogin();break;
    case 'forgot':toast('Tautan penggantian kata sandi dikirim ke email terdaftar.','ok');break;
    case 'account':accountModal();break;
    case 'notifications':notificationsModal();break;
    case 'notif-terima-po':closeModal();go('pembelian');terimaPoModal(d.id);break;
    case 'switch-role':state.ui.role=d.role;if(!visibleNav().some(g=>g.items.some(i=>i.id===state.ui.page)))state.ui.page='dashboard';closeModal();render();toast('Ber masuk sebagai '+d.role);break;
    case 'global-search':globalSearchModal($('#globalSearch')?.value||'');break;
    case 'goto-obat':state.ui.drugSearch=drugById(d.id)?.name||'';closeModal();go('obat');break;
    case 'goto-pasien':state.ui.patientSearch=patById(d.id)?.name||'';closeModal();go('pasien');break;
    case 'goto-resep':closeModal();go('resep');resepDetail(d.id);break;
    case 'goto-trx':closeModal();riwayatModal();break;
    case 'cat':state.ui.cat=d.cat;render();break;
    case 'resep-tab':state.ui.resepTab=d.tab;render();break;
    case 'laporan-tab':state.ui.laporanTab=d.tab;render();break;
    case 'retur-tab':state.ui.returTab=d.tab;render();break;
    case 'new-retur':returForm();break;
    case 'cancel-trx':cancelModal(d.id);break;
    case 'export-audit':downloadCSV('riwayat-audit.csv',[['Waktu','Kategori','Pengguna','Aksi','Detail','Alasan'],...state.audit.map(a=>[a.time,a.category,a.actor,a.action,a.detail,a.reason])]);toast('Riwayat audit diekspor.');break;
    case 'po-filter':toast('Filter: '+d.status);break;
    case 'add-cart':addCart(d.id);break;
    case 'cart-qty':changeQty(d.id,parseInt(d.step));break;
    case 'cart-remove':state.cart=state.cart.filter(c=>c.id!==d.id);save();render();break;
    case 'clear-cart':state.cart=[];state.ui.discount=0;save();render();toast('Keranjang dikosongkan.');break;
    case 'pay':pay();break;
    case 'riwayat':riwayatModal();break;
    case 'new-resep':resepForm();break;
    case 'add-resep-row':addResepRow();break;
    case 'remove-resep-row':el.closest('.resep-row')?.remove();break;
    case 'resep-detail':resepDetail(d.id);break;
    case 'resep-next':resepNext(d.id);break;
    case 'new-obat':obatModal(null);break;
    case 'edit-obat':obatModal(drugById(d.id));break;
    case 'toggle-obat':{const x=drugById(d.id);x.active=!x.active;logAct('Status '+x.name+' diubah',x.active?'Aktif':'Nonaktif');audit('Data Obat','Status '+x.name+' → '+(x.active?'Aktif':'Nonaktif'),x.sku,'Perubahan status');save();render();toast('Status obat diperbarui.');break;}
    case 'del-obat':confirmBox('Hapus obat','Obat akan dihapus dari master data. Riwayat transaksi tetap tersimpan.',()=>{const x=drugById(d.id);state.drugs=state.drugs.filter(y=>y.id!==d.id);audit('Data Obat','Obat '+(x?.name||d.id)+' dihapus',x?.sku||'','Penghapusan data master');save();render();toast('Obat dihapus.','warn');});break;
    case 'export-obat':downloadCSV('data-obat.csv',[['Kode','SKU','Nama','Kategori','Bentuk','Kekuatan','Satuan','Harga Beli','Harga Jual','Stok','Minimal','Barcode','Status'],...state.drugs.map(x=>[x.id,x.sku,x.name,x.category,x.form,x.strength,x.unit,x.buy,x.sell,x.stock,x.min,x.barcode,x.active?'Aktif':'Nonaktif'])]);toast('Data obat diekspor ke CSV.');break;
    case 'pilih-obat':state.selectedDrug=d.id;render();break;
    case 'mutasi':mutasiModal(d.type);break;
    case 'new-po':poForm();break;
    case 'terima-po':terimaPoModal(d.id);break;
    case 'po-detail':poDetail(d.id);break;
    case 'del-po':confirmBox('Hapus pesanan','Pesanan pembelian akan dihapus dari daftar.',()=>{state.purchases=state.purchases.filter(p=>p.id!==d.id);save();render();toast('Pesanan dihapus.','warn');});break;
    case 'new-sup':supModal(null);break;
    case 'edit-sup':supModal(state.suppliers.find(s=>s.id===d.id));break;
    case 'new-pasien':pasienModal(null);break;
    case 'edit-pasien':pasienModal(state.patients.find(p=>p.id===d.id));break;
    case 'pasien-detail':pasienDetail(d.id);break;
    case 'del-pasien':confirmBox('Hapus pasien','Data pasien akan dihapus. Pastikan tidak ada resep aktif terkait.',()=>{state.patients=state.patients.filter(p=>p.id!==d.id);save();render();toast('Pasien dihapus.','warn');});break;
    case 'export-laporan':exportLaporan();break;
    case 'download-laporan-pdf':downloadLaporanPDF();break;
    case 'print-laporan':printLaporan();break;
    case 'toggle-mode':state.settings.mode=state.settings.mode==='integrated'?'standalone':'integrated';state.logs.unshift({time:new Date().toLocaleString('id-ID'),event:'Perubahan mode operasional',status:'Berhasil',detail:state.settings.mode==='integrated'?'Mode terintegrasi diaktifkan':'Kembali ke mode standalone'});audit('Integrasi','Mode operasional diubah',state.settings.mode==='integrated'?'Terintegrasi Klinik':'Standalone');save();render();toast('Mode operasional: '+(state.settings.mode==='integrated'?'Terintegrasi Klinik':'Standalone'));break;
    case 'toggle-sso':state.settings.sso=!state.settings.sso;save();render();toast('Pengaturan SSO diperbarui.');break;
    case 'test-connection':state.logs.unshift({time:new Date().toLocaleString('id-ID'),event:'Uji koneksi API',status:state.settings.mode==='integrated'?'Berhasil':'Gagal',detail:state.settings.mode==='integrated'?'Koneksi terenkripsi berhasil, token valid':'Mode standalone aktif — integrasi belum diaktifkan'});save();render();toast(state.settings.mode==='integrated'?'Koneksi API berhasil.':'Aktifkan mode terintegrasi terlebih dahulu.',state.settings.mode==='integrated'?'ok':'warn');break;
    case 'regenerate-token':state.settings.apiToken='ah_live_'+Math.random().toString(36).slice(2,18);save();render();toast('Token API baru telah dibuat.');break;
    case 'copy-token':{const inp=$('#apiToken');inp.select();try{document.execCommand('copy');toast('Token disalin ke clipboard.');}catch(err){toast('Gagal menyalin token.','error');}break;}
    case 'new-user':userModal();break;
    case 'toggle-user':{const u=state.users.find(x=>x.id===d.id);u.status=u.status==='Aktif'?'Nonaktif':'Aktif';audit('Pengguna','Status '+u.name+' → '+u.status,u.email,'Perubahan akses');save();render();toast('Status pengguna diperbarui.');break;}
    case 'del-user':confirmBox('Hapus pengguna','Akses pengguna akan dicabut permanen.',()=>{const u=state.users.find(x=>x.id===d.id);state.users=state.users.filter(x=>x.id!==d.id);audit('Pengguna','Pengguna '+(u?.name||d.id)+' dihapus',u?.email||'','Pencabutan akses');save();render();toast('Pengguna dihapus.','warn');});break;
    case 'toggle-setting':state.settings[d.key]=!state.settings[d.key];save();render();break;
    case 'submit-settings':$('form[data-form="settings"]')?.requestSubmit();break;
    case 'satuan':toast('Satuan bawaan: Tablet, Kapsul, Botol, Tube, Sachet.');break;
    case 'format-struk':previewStruk();break;
    case 'backup':downloadCSV('cadangan-apotekhijau.csv',[['Kunci','Nilai'],...Object.entries(state).filter(([k])=>!['ui','cart','selectedDrug'].includes(k)).map(([k,v])=>[k,JSON.stringify(v)])]);toast('Cadangan data diunduh.');break;
    case 'reset-data':confirmBox('Reset data demo','Seluruh perubahan akan dikembalikan ke data contoh awal.',()=>{const ui=state.ui;localStorage.removeItem(KEY);state=load();state.ui=ui;state.cart=[];state.selectedDrug=state.drugs[0].id;save();render();toast('Data demo dikembalikan ke awal.');});break;
    default:break;
  }
});
document.addEventListener('submit',e=>{
  const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();
  const fd=new FormData(f),v=k=>String(fd.get(k)||'').trim();
  switch(f.dataset.form){
    case 'login':doLogin();break;
    case 'obat':saveObat(fd);break;
    case 'stock':saveMutasi(fd);break;
    case 'resep':saveResep(fd);break;
    case 'po':savePo(fd);break;
    case 'receive':receivePo(fd);break;
    case 'retur':saveRetur(fd);break;
    case 'cancel-trx':saveCancel(fd);break;
    case 'sup':saveSup(fd);break;
    case 'pasien':savePasien(fd);break;
    case 'user':saveUser(fd);break;
    case 'settings':{
      const s=state.settings;['name','address','phone','email','license','receiptFooter'].forEach(k=>s[k]=v(k));
      s.tax=Number(v('tax'))||0;
      s.maxDisc={Kasir:Number(v('discKasir'))||0,Apoteker:Number(v('discApoteker'))||0,Admin:Number(v('discAdmin'))||0,Pemilik:Number(v('discPemilik'))||0,Teknisi:Number(v('discTeknisi'))||0};
      audit('Pengaturan','Profil apotek diperbarui',s.name,'Perubahan data operasional & batas diskon');save();render();toast('Pengaturan berhasil disimpan.');break;
    }
  }
});
document.addEventListener('input',e=>{
  const el=e.target,k=el.dataset.live;if(!k)return;
  state.ui[k]=el.value;
  if(k==='discount'){
    const limit=maxDiscAmount();let val=Number(state.ui.discount)||0;
    if(val>limit){val=limit;state.ui.discount=val;toast('Diskon dibatasi '+discLimit()+'% ('+rup(limit)+') untuk peran '+state.ui.role+'.','warn');}
  }
  if(k==='kasirSearch'||k==='drugSearch'||k==='discount'||k==='patientSearch'||k==='auditSearch'){
    const pos=el.selectionStart??el.value.length;render();const again=document.querySelector(`[data-live="${k}"]`);
    if(again){again.focus();try{again.setSelectionRange(pos,pos);}catch(err){}}
  }
});
document.addEventListener('change',e=>{
  const el=e.target,k=el.dataset.change;if(!k)return;
  if(k==='returType'){populateReturRef();return;}
  if(k==='returRef'){populateReturItems();return;}
  if(k==='trxResep'){isiKeranjangResep(el.value);return;}
  if(k==='selectDrug')state.selectedDrug=el.value;
  else if(k==='expiryDays')state.settings.expiryDays=Number(el.value)||30;
  else if(k==='poReminderDays')state.settings.poReminderDays=Number(el.value)||3;
  else state.ui[k]=el.value;
  save();render();
});
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#app').classList.contains('hidden')?$('#loginEmail').focus():globalSearchModal($('#globalSearch')?.value||'');}
  if(e.key==='Escape')closeModal();
});
$('#globalSearch').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();globalSearchModal(e.target.value);}});

/* ---------------- LOGIN ---------------- */
const ROLE_OPTS=[['Admin','shield'],['Apoteker','stethoscope'],['Kasir','cart'],['Pemilik','user']];
function renderRolePicker(){
  $('#rolePicker').innerHTML=ROLE_OPTS.map(([r,ic])=>`<button type="button" class="role-opt ${state.ui.role===r?'active':''}" data-act="pick-role" data-role="${r}">${I(ic)}<span>${r}</span></button>`).join('');
  hydrateIcons($('#rolePicker'));
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act="pick-role"]');if(!el)return;
  state.ui.role=el.dataset.role;
  const emails={Admin:'admin@apotekhijau.id',Apoteker:'apoteker@apotekhijau.id',Kasir:'kasir@apotekhijau.id',Pemilik:'pemilik@apotekhijau.id'};
  $('#loginEmail').value=emails[state.ui.role];renderRolePicker();
});
function showLogin(){
  $('#app').classList.add('hidden');$('#loginScreen').classList.remove('hidden');
  $('#loginBrandMark').innerHTML=I('leaf');hydrateIcons($('#loginScreen'));renderRolePicker();
}
function doLogin(){
  $('#loginScreen').classList.add('hidden');$('#app').classList.remove('hidden');
  render();toast('Selamat datang, '+state.ui.role+'!');
}
function accountModal(){
  const roles=Object.keys(ROLE_OPTS).length?ROLE_OPTS.map(r=>r[0]):[];
  modal({title:'Akun Saya',sub:'Profil dan pengalihan peran (mode demo)',
    body:`<div class="row-flex" style="margin-bottom:16px"><span class="avatar" style="width:44px;height:44px;font-size:14px">${esc($('#topAvatar').textContent)}</span><div><strong id="accName" style="font-size:14px">${esc($('#topName').textContent)}</strong><div class="tiny muted">${esc($('#topRole').textContent)}</div></div></div>
    <div class="section-title">Beralih peran untuk mencoba hak akses</div><div class="tabs">${roles.map(r=>`<button class="tab ${state.ui.role===r?'active':''}" data-act="switch-role" data-role="${r}">${r}</button>`).join('')}</div>
    <div class="divider"></div><div class="kv"><span>Email</span><strong>${esc(state.users.find(u=>u.role===state.ui.role)?.email||'—')}</strong></div><div class="kv"><span>Hak akses</span><strong>${visibleNav().reduce((a,g)=>a+g.items.length,0)} modul tersedia</strong></div>
    <div class="divider"></div><button class="btn btn-danger" data-act="logout">${I('logout')} Keluar dari akun</button>`});
}
function notificationsModal(){
  const ls=lowStock(),ex=expiring(),wait=state.prescriptions.filter(p=>p.status==='Menunggu'),po=pendingPO();
  modal({title:'Pusat Notifikasi',sub:'Peringatan otomatis berdasarkan data terkini',
    body:`<div class="grid g-4 mb-16"><div class="card stat-card"><div class="stat-icon amber">${I('alert')}</div><div class="stat-value" style="font-size:21px">${ls.length}</div><div class="stat-label">Stok menipis</div></div><div class="card stat-card"><div class="stat-icon red">${I('clock')}</div><div class="stat-value" style="font-size:21px">${ex.length}</div><div class="stat-label">Dekat kedaluwarsa</div></div><div class="card stat-card"><div class="stat-icon blue">${I('clipboard')}</div><div class="stat-value" style="font-size:21px">${wait.length}</div><div class="stat-label">Resep menunggu</div></div><div class="card stat-card"><div class="stat-icon">${I('truck')}</div><div class="stat-value" style="font-size:21px">${po.length}</div><div class="stat-label">PO belum diterima</div></div></div>
    <div class="section-title">Perlu Perhatian</div>
    ${po.map(p=>`<div class="row-flex" style="padding:9px 0;border-bottom:1px solid var(--line)"><span class="stat-icon" style="width:30px;height:30px">${I('truck')}</span><div><strong class="small">${esc(p.no)} · ${esc(supById(p.supplierId)?.name||'—')}</strong><div class="tiny muted">Dipesan ${tgl(p.date)} · sudah ${-daysUntil(p.date)} hari belum diterima</div></div>${can(['Admin','Apoteker','Teknisi','Pemilik'])?`<button class="btn btn-sm btn-soft" style="margin-left:auto" data-act="notif-terima-po" data-id="${p.id}">Terima</button>`:''}</div>`).join('')}
    ${ls.map(d=>`<div class="row-flex" style="padding:9px 0;border-bottom:1px solid var(--line)"><span class="stat-icon amber" style="width:30px;height:30px">${I('package')}</span><div><strong class="small">${esc(d.name)}</strong><div class="tiny muted">Sisa ${d.stock} ${d.unit}, minimum ${d.min}</div></div>${can(['Admin','Apoteker','Teknisi'])?`<button class="btn btn-sm btn-soft" style="margin-left:auto" data-act="nav" data-page="persediaan">Kelola</button>`:''}</div>`).join('')}
    ${ex.slice(0,3).map(d=>`<div class="row-flex" style="padding:9px 0;border-bottom:1px solid var(--line)"><span class="stat-icon red" style="width:30px;height:30px">${I('clock')}</span><div><strong class="small">${esc(d.name)}</strong><div class="tiny muted">Batch ${esc(d.batches[0]?.no||'—')} · ${daysUntil(d.batches[0]?.exp||iso(today))} hari lagi</div></div></div>`).join('')}`,
    foot:`<button class="btn btn-outline" data-act="close-modal">Tutup</button>`});
}
function searchResults(q){
  if(!q)return `<div class="callout">${I('info')}<div>Mulai ketik untuk mencari obat, pasien, resep, atau transaksi.</div></div>`;
  const s=q.toLowerCase();
  const drugs=state.drugs.filter(d=>d.name.toLowerCase().includes(s)||d.sku.toLowerCase().includes(s)||d.barcode.includes(s));
  const pats=state.patients.filter(p=>p.name.toLowerCase().includes(s)||p.member.toLowerCase().includes(s));
  const res=state.prescriptions.filter(r=>r.no.toLowerCase().includes(s)||(patById(r.patientId)?.name||'').toLowerCase().includes(s));
  const trx=state.transactions.filter(t=>t.no.toLowerCase().includes(s));
  const total=drugs.length+pats.length+res.length+trx.length;
  if(!total)return `<div class="empty">${I('search')}<p>Tidak ada hasil untuk "${esc(q)}"</p></div>`;
  const row=(icon,title,sub,act,id)=>`<div class="row-flex" style="padding:8px 0;border-bottom:1px solid var(--line)"><span class="stat-icon" style="width:30px;height:30px">${I(icon)}</span><div style="flex:1;min-width:0"><strong class="small">${esc(title)}</strong><div class="tiny muted">${esc(sub)}</div></div>${act?`<button class="btn btn-sm btn-soft" data-act="${act}" data-id="${id}">Buka</button>`:''}</div>`;
  return `<div class="tiny muted" style="margin-bottom:8px">${total} hasil ditemukan</div>`+
    (drugs.length?`<div class="section-title">Obat</div>`+drugs.slice(0,5).map(d=>row('pill',d.name,d.sku+' · stok '+d.stock,'goto-obat',d.id)).join(''):'')+
    (pats.length?`<div class="section-title" style="margin-top:14px">Pasien</div>`+pats.slice(0,5).map(p=>row('users',p.name,p.member+' · '+p.phone,'goto-pasien',p.id)).join(''):'')+
    ((res.length||trx.length)?`<div class="section-title" style="margin-top:14px">Resep &amp; Transaksi</div>`+[...res.slice(0,4).map(r=>row('clipboard',r.no,'Resep · '+tgl(r.date),'goto-resep',r.id)),...trx.slice(0,4).map(t=>row('receipt',t.no,'Transaksi · '+rup(t.total),'goto-trx',t.id))].join(''):'');
}
function globalSearchModal(q=''){
  modal({title:'Pencarian Global',sub:'Cari obat, resep, pasien, atau transaksi',
    body:`<div class="search-box" style="height:42px;margin-bottom:14px">${I('search')}<input id="gqInput" value="${esc(q)}" placeholder="Ketik kata kunci..." autocomplete="off"/></div><div id="gqResults">${searchResults(q.trim())}</div>`,
    foot:`<button class="btn btn-outline" data-act="close-modal">Tutup</button>`});
  const inp=$('#gqInput');inp.focus();inp.setSelectionRange(inp.value.length,inp.value.length);
  inp.addEventListener('input',()=>{$('#gqResults').innerHTML=searchResults(inp.value.trim());});
}

/* ---------------- KASIR ACTIONS ---------------- */
function isiKeranjangResep(id){
  const r=state.prescriptions.find(x=>x.id===id);if(!r)return;
  state.cart=[];
  r.items.forEach(i=>{const d=drugById(i.drugId);if(d&&d.stock>0)state.cart.push({id:d.id,qty:Math.min(i.qty||1,d.stock)});});
  state.ui.trxPatient=r.patientId;state.ui.trxResep=id;state.ui.discount=0;
  save();render();toast('Item resep '+r.no+' dimasukkan ke keranjang.');
}
function addCart(id){
  const d=drugById(id);if(!d||d.stock<=0){toast('Stok habis.','error');return;}
  const c=state.cart.find(x=>x.id===id);
  if(c){if(c.qty>=d.stock){toast('Stok tidak mencukupi.','error');return;}c.qty++;}
  else state.cart.push({id,qty:1});
  save();render();toast(d.name+' ditambahkan.');
}
function changeQty(id,step){
  const c=state.cart.find(x=>x.id===id),d=drugById(id);if(!c)return;
  c.qty+=step;if(c.qty<1)state.cart=state.cart.filter(x=>x.id!==id);
  else if(c.qty>d.stock){c.qty=d.stock;toast('Stok maksimal '+d.stock+'.','warn');}
  save();render();
}
function pay(){
  const {items,sub}=cartTotals();if(!items.length)return;
  for(const c of items){if(c.qty>c.d.stock){toast('Stok '+c.d.name+' tidak mencukupi.','error');return;}}
  let disc=Number(state.ui.discount)||0;const limit=maxDiscAmount();
  if(disc>limit){disc=limit;toast('Diskon dibatasi '+discLimit()+'% ('+rup(limit)+') untuk peran '+state.ui.role+'.','warn');}
  const total=Math.max(0,sub-disc);
  const type=state.ui.trxType||'OTC';
  let patient='—',resep=null;
  if(type==='Resep'){
    resep=state.prescriptions.find(x=>x.id===state.ui.trxResep);
    if(!resep){toast('Pilih nomor resep terlebih dahulu.','error');return;}
    patient=patById(state.ui.trxPatient||resep.patientId)?.name||patById(resep.patientId)?.name||'—';
  }
  const method=document.querySelector('[data-change="payment"]')?.value||state.ui.payment||'Tunai';
  const no='TRX-2026-'+String(891+state.transactions.length).padStart(4,'0');
  const t={id:uid('TR'),no,date:iso(today),time:nowTime(),type,patient,resepId:resep?.id||null,method,subtotal:sub,discount:disc,total,items:items.map(c=>({name:c.d.name,qty:c.qty,price:c.d.sell}))};
  state.transactions.unshift(t);
  items.forEach(c=>{
    c.d.stock-=c.qty;
    let remain=c.qty;
    c.d.batches.sort((a,b)=>a.exp.localeCompare(b.exp)).forEach(b=>{const take=Math.min(remain,b.qty);b.qty-=take;remain-=take;});
    c.d.batches=c.d.batches.filter(b=>b.qty>0);
  });
  if(resep){resep.status='Selesai';resep.notes=(resep.notes?resep.notes+'. ':'')+'Diserahkan via '+no;}
  state.cart=[];state.ui.discount=0;state.ui.trxType='OTC';state.ui.trxPatient='';state.ui.trxResep='';
  logAct('Transaksi '+no+' berhasil',type+' · '+method+' · '+rup(total));
  audit('Transaksi','Transaksi '+no+' berhasil',rup(total)+' · '+type+' · '+method);save();render();
  receiptModal(t);
}
function receiptModal(t){
  modal({title:'Struk Pembayaran',sub:'Transaksi berhasil disimpan',
    body:`<div class="receipt"><h2>${esc(state.settings.name)}</h2><div class="rc-center">${esc(state.settings.address)}</div><div class="rc-center">Telp: ${esc(state.settings.phone)} · ${esc(state.settings.license)}</div><div class="rc-line"></div><div class="rc-row"><span>${esc(t.no)}</span><span>${esc(t.date)} ${esc(t.time)}</span></div><div class="rc-row"><span>Kasir</span><span>${esc(state.ui.role)}</span></div>${t.patient&&t.patient!=='—'?`<div class="rc-row"><span>Pasien</span><span>${esc(t.patient)}</span></div>${t.resepId?`<div class="rc-row"><span>Resep</span><span>${esc(state.prescriptions.find(r=>r.id===t.resepId)?.no||'—')}</span></div>`:''}`:''}<div class="rc-line"></div>${t.items.map(i=>`<div class="rc-row"><span>${esc(i.name)}<br/>&nbsp;&nbsp;${i.qty} x ${rup(i.price)}</span><span>${rup(i.qty*i.price)}</span></div>`).join('')}<div class="rc-line"></div><div class="rc-row"><span>Subtotal</span><span>${rup(t.subtotal)}</span></div><div class="rc-row"><span>Diskon</span><span>- ${rup(t.discount)}</span></div><div class="rc-row rc-total"><span>TOTAL (${esc(t.method)})</span><span>${rup(t.total)}</span></div><div class="rc-line"></div><div class="rc-center">${esc(state.settings.receiptFooter)}</div><div class="rc-center">-- Terima Kasih --</div></div>`,
    foot:`<button class="btn btn-outline" data-act="close-modal">Tutup</button><button class="btn btn-outline" data-act="download-receipt-pdf" data-id="${t.id}">${I('download')} Unduh PDF</button><button class="btn btn-primary" data-act="print-receipt" data-id="${t.id}">${I('printer')} Cetak Struk</button>`});
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act="download-receipt-pdf"]');if(!el)return;
  const t=state.transactions.find(x=>x.id===el.dataset.id);if(!t)return;
  const lines=[state.settings.name,state.settings.address,'Telp: '+state.settings.phone+' | '+state.settings.license,'',
    t.no+'  '+t.date+' '+t.time,'Kasir: '+state.ui.role];
  if(t.patient&&t.patient!=='—')lines.push('Pasien: '+t.patient);
  if(t.resepId)lines.push('Resep: '+(state.prescriptions.find(r=>r.id===t.resepId)?.no||'-'));
  lines.push('','------------------------------');
  t.items.forEach(i=>lines.push(i.name+'  '+i.qty+' x Rp '+num(i.price)+'  = Rp '+num(i.qty*i.price)));
  lines.push('------------------------------','Subtotal: Rp '+num(t.subtotal),'Diskon: -Rp '+num(t.discount),'TOTAL ('+t.method+'): Rp '+num(t.total),'',state.settings.receiptFooter,'','-- Terima Kasih --');
  downloadPDF('struk-'+t.no+'.pdf',lines);toast('Struk PDF diunduh.');
});
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-act="print-receipt"]');if(!el)return;
  const t=state.transactions.find(x=>x.id===el.dataset.id);if(!t)return;
  printHTML('Struk '+t.no,`<h1 class="c">${esc(state.settings.name)}</h1><h2 class="c">${esc(state.settings.address)}</h2><p class="c">Telp ${esc(state.settings.phone)} · ${esc(state.settings.license)}</p><table><tr><th>${esc(t.no)}</th><th class="r">${esc(t.date)} ${esc(t.time)}</th></tr></table><table>${t.items.map(i=>`<tr><td>${esc(i.name)} (${i.qty} x ${rup(i.price)})</td><td class="r">${rup(i.qty*i.price)}</td></tr>`).join('')}<tr><td>Subtotal</td><td class="r">${rup(t.subtotal)}</td></tr><tr><td>Diskon</td><td class="r">-${rup(t.discount)}</td></tr><tr><td class="b">TOTAL (${esc(t.method)})</td><td class="r b">${rup(t.total)}</td></tr></table><p class="c">${esc(state.settings.receiptFooter)}</p>`);
});
function riwayatModal(){
  const batal=state.transactions.filter(t=>t.cancelled).length;
  modal({title:'Riwayat Transaksi',sub:`${state.transactions.length} transaksi tercatat · ${batal} dibatalkan`,size:'wide',
    body:`<div class="table-wrap"><table><thead><tr><th>No</th><th>Tanggal</th><th>Jenis</th><th>Metode</th><th class="right">Total</th><th>Status</th><th class="right">Aksi / Alasan</th></tr></thead><tbody>${state.transactions.map(t=>`<tr><td class="small main-cell">${esc(t.no)}</td><td class="small">${tgl(t.date)} ${esc(t.time)}</td><td>${badge(t.type,t.type==='Resep'?'blue':'green')}</td><td class="small">${esc(t.method)}</td><td class="right small">${rup(t.total)}</td><td>${t.cancelled?badge('Dibatalkan','red'):badge('Berhasil','green')}</td><td>${t.cancelled?`<span class="tiny muted">${esc(t.cancelReason||'—')}</span>`:`<button class="btn btn-sm btn-danger" data-act="cancel-trx" data-id="${t.id}">Batalkan</button>`}</td></tr>`).join('')}</tbody></table></div>
    <div class="callout" style="margin-top:12px">${I('info')}<div>Pembatalan transaksi mengembalikan stok dan tercatat di <strong>Riwayat &amp; Audit</strong> beserta alasan, pengguna, dan waktu.</div></div>`,
    foot:`<button class="btn btn-outline" data-act="close-modal">Tutup</button>`});
}
function cancelModal(id){
  const t=state.transactions.find(x=>x.id===id);if(!t||t.cancelled)return;
  modal({title:'Batalkan Transaksi',sub:t.no+' · '+rup(t.total),size:'narrow',
    body:`<form data-form="cancel-trx" class="form-grid"><input type="hidden" name="id" value="${t.id}"/>
      <div class="field field-full"><label>Alasan pembatalan *</label><select class="select" name="reason"><option>Transaksi salah input</option><option>Barang dikembalikan pasien</option><option>Pembayaran gagal</option><option>Lainnya</option></select></div>
      <div class="field field-full"><label>Catatan tambahan</label><textarea class="textarea" name="note" placeholder="Detail pembatalan..."></textarea></div>
      <div class="field field-full"><div class="callout amber">${I('alert')}<div>Stok dari transaksi ini akan dikembalikan ke persediaan.</div></div></div>
      <div class="field-full"><button class="btn btn-danger" type="submit">${I('x')} Batalkan Transaksi</button></div></form>`});
}
function saveCancel(fd){
  const v=k=>String(fd.get(k)||'').trim();
  const t=state.transactions.find(x=>x.id===v('id'));if(!t||t.cancelled)return;
  t.cancelled=true;t.cancelReason=v('reason')+(v('note')?' — '+v('note'):'');
  t.cancelledAt=new Date().toLocaleString('id-ID');t.cancelledBy=state.ui.role;
  t.items.forEach(i=>{const d=state.drugs.find(x=>x.name===i.name);if(d){d.stock+=i.qty;d.batches.push({no:'BATAL-'+t.no.slice(-4),exp:addDays(365),qty:i.qty});}});
  audit('Pembatalan','Transaksi '+t.no+' dibatalkan',rup(t.total),t.cancelReason);
  logAct('Transaksi '+t.no+' dibatalkan',t.cancelReason);save();closeModal();riwayatModal();toast('Transaksi dibatalkan, stok dikembalikan.','warn');
}

/* ---------------- RESEP ACTIONS ---------------- */
function resepItemRow(drugId='OB-001',qty=1,dose=''){
  return `<div class="resep-row form-grid" style="grid-template-columns:2fr .7fr 1.4fr auto;gap:8px;align-items:end;margin-bottom:8px">
    <div class="field"><label>Obat</label><select class="select" name="drug">${state.drugs.map(d=>`<option value="${d.id}" ${d.id===drugId?'selected':''}>${esc(d.name)} (stok ${d.stock})</option>`).join('')}</select></div>
    <div class="field"><label>Jumlah</label><input class="input" type="number" name="qty" min="1" value="${qty}"/></div>
    <div class="field"><label>Aturan pakai</label><input class="input" name="dose" value="${esc(dose)}" placeholder="3x1 sehari"/></div>
    <button type="button" class="btn btn-danger btn-icon" data-act="remove-resep-row" style="margin-bottom:1px">${I('trash')}</button></div>`;
}
function addResepRow(){const box=$('#resepItems');if(box){box.insertAdjacentHTML('beforeend',resepItemRow());hydrateIcons(box);}}
function resepForm(){
  modal({title:'Resep Baru',sub:'Input resep dengan identitas pasien dan item obat',
    body:`<form data-form="resep" class="form-grid">
      <div class="field"><label>No. Resep</label><input class="input" name="no" value="RES-2026-${String(143+state.prescriptions.length).padStart(4,'0')}" readonly/></div>
      <div class="field"><label>Tanggal</label><input class="input" type="date" name="date" value="${iso(today)}"/></div>
      <div class="field"><label>Pasien *</label><select class="select" name="patientId">${state.patients.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select></div>
      <div class="field"><label>Dokter / Pemberi Resep *</label><input class="input" name="doctor" required placeholder="dr. Nama, Sp..." value="dr. Andi Prasetyo, Sp.PD"/></div>
      <div class="field field-full"><div class="section-title"><span class="mini-dot"></span> Item Obat</div></div>
      <div class="field-full" id="resepItems">${resepItemRow()}</div>
      <div class="field-full"><button type="button" class="btn btn-outline btn-sm" data-act="add-resep-row">${I('plus')} Tambah Item</button></div>
      <div class="field field-full"><label>Catatan</label><textarea class="textarea" name="notes" placeholder="Catatan verifikasi / penyerahan..."></textarea></div>
      <div class="field-full"><button class="btn btn-primary" type="submit">${I('save')} Simpan Resep</button></div></form>`,
    size:'wide'});
}
function saveResep(fd){
  const v=k=>String(fd.get(k)||'').trim();
  const items=Array.from(document.querySelectorAll('#resepItems .resep-row')).map(r=>({drugId:r.querySelector('[name="drug"]').value,qty:Number(r.querySelector('[name="qty"]').value)||1,dose:r.querySelector('[name="dose"]').value}));
  if(!items.length){toast('Tambahkan minimal satu item obat.','error');return;}
  const r={id:uid('RS'),no:v('no'),patientId:v('patientId'),doctor:v('doctor'),date:v('date')||iso(today),status:'Menunggu',notes:v('notes'),items};
  state.prescriptions.unshift(r);logAct('Resep '+r.no+' diterima','Input manual');save();closeModal();render();toast('Resep berhasil disimpan.');
}
function resepDetail(id){
  const r=state.prescriptions.find(x=>x.id===id);if(!r)return;
  modal({title:r.no,sub:'Detail resep · '+tgl(r.date),
    body:`<div class="kv"><span>Pasien</span><strong>${esc(patById(r.patientId)?.name||'—')}</strong></div><div class="kv"><span>Dokter</span><strong>${esc(r.doctor)}</strong></div><div class="kv"><span>Status</span><strong>${badge(r.status,resepStatus(r.status).replace('b-',''))}</strong></div>
      <div class="divider"></div><div class="section-title"><span class="mini-dot"></span> Item Obat</div>
      <table><thead><tr><th>Obat</th><th class="right">Qty</th><th>Aturan Pakai</th></tr></thead><tbody>${r.items.map(i=>`<tr><td class="small main-cell">${esc(drugById(i.drugId)?.name||i.drugId)}</td><td class="right small">${i.qty}</td><td class="small">${esc(i.dose||'—')}</td></tr>`).join('')}</tbody></table>
      ${r.notes?`<div class="callout" style="margin-top:14px">${I('info')}<div>${esc(r.notes)}</div></div>`:''}`,
    foot:`<button class="btn btn-outline" data-act="close-modal">Tutup</button><button class="btn btn-primary" data-act="resep-next" data-id="${r.id}">${I('check')} Lanjutkan Status</button>`});
}
function resepNext(id){
  const r=state.prescriptions.find(x=>x.id===id);if(!r)return;
  const flow={'Menunggu':'Diproses','Diproses':'Siap Diambil','Siap Diambil':'Selesai','Perlu Klarifikasi':'Diproses'};
  if(r.status==='Selesai'){toast('Resep sudah selesai.','warn');return;}
  r.status=flow[r.status]||'Diproses';logAct('Resep '+r.no+' → '+r.status,'Alur pelayanan resep');
  audit('Resep','Resep '+r.no+' → '+r.status,'Alur pelayanan resep',r.notes);save();closeModal();render();toast('Status resep: '+r.status);
}

/* ---------------- OBAT ACTIONS ---------------- */
function obatModal(d){
  modal({title:d?'Ubah Data Obat':'Tambah Obat Baru',sub:d?d.sku:'Lengkapi informasi master obat',size:'wide',
    body:`<form data-form="obat">${obatForm(d)}<div style="margin-top:18px;display:flex;justify-content:flex-end;gap:9px"><button type="button" class="btn btn-outline" data-act="close-modal">Batal</button><button class="btn btn-primary" type="submit">${I('save')} Simpan</button></div></form>`});
  if(d){const f=$('[data-form="obat"]');f.dataset.editId=d.id;}
}
function saveObat(fd){
  const v=k=>String(fd.get(k)||'').trim();
  const edit=$('[data-form="obat"]')?.dataset.editId;
  const data={sku:v('sku'),name:v('name'),category:v('category'),form:v('form'),strength:v('strength'),unit:v('unit'),buy:Number(v('buy'))||0,sell:Number(v('sell'))||0,min:Number(v('min'))||0,barcode:v('barcode'),active:!!fd.get('active')};
  if(edit){Object.assign(drugById(edit),data);logAct('Data '+data.name+' diperbarui','Master data obat');audit('Data Obat','Data '+data.name+' diperbarui',data.sku,'Perubahan master data');}
  else{
    const stock=Number(v('stock'))||0;
    state.drugs.push({id:uid('OB'),...data,stock,batches:stock?[{no:'NEW-'+Date.now().toString().slice(-6),exp:addDays(365),qty:stock}]:[]});
    logAct('Obat '+data.name+' ditambahkan','Master data obat');audit('Data Obat','Obat '+data.name+' ditambahkan',data.sku,'Stok awal '+stock);
  }
  save();closeModal();render();toast(edit?'Data obat diperbarui.':'Obat baru ditambahkan.');
}

/* ---------------- STOK ACTIONS ---------------- */
function mutasiModal(type){
  const d=drugById(state.selectedDrug);if(!d)return;
  modal({title:'Mutasi Stok — '+type,sub:d.name+' · stok saat ini '+d.stock+' '+d.unit,
    body:`<form data-form="stock" class="form-grid">
      <input type="hidden" name="type" value="${type}"/>
      <div class="field"><label>Jumlah</label><input class="input" type="number" name="qty" min="1" value="10" required/></div>
      <div class="field"><label>No. Batch</label><input class="input" name="batch" value="${esc(d.batches[0]?.no||'BATCH-'+new Date().getFullYear())}"/></div>
      <div class="field"><label>Tanggal Kedaluwarsa</label><input class="input" type="date" name="exp" value="${addDays(365)}"/></div>
      <div class="field"><label>Alasan / Keterangan</label><input class="input" name="reason" placeholder="${type==='Masuk'?'Penerimaan barang':type==='Keluar'?'Penjualan / penggunaan':'Koreksi stok'}"/></div>
      <div class="field field-full"><div class="callout">${I('info')}<div>Setiap mutasi tercatat pada kartu stok dan riwayat audit beserta waktu serta alasan.</div></div></div>
      <div class="field-full"><button class="btn btn-primary" type="submit">${I('save')} Simpan Mutasi</button></div></form>`});
}
function saveMutasi(fd){
  const v=k=>String(fd.get(k)||'').trim();
  const d=drugById(state.selectedDrug),qty=Number(v('qty'))||0,type=v('type');
  if(!qty){toast('Jumlah harus lebih dari 0.','error');return;}
  if(type==='Keluar'&&qty>d.stock){toast('Stok tidak mencukupi.','error');return;}
  if(type==='Keluar'){
    let rem=qty;d.batches.sort((a,b)=>a.exp.localeCompare(b.exp)).forEach(b=>{const take=Math.min(rem,b.qty);b.qty-=take;rem-=take;});
    d.batches=d.batches.filter(b=>b.qty>0);d.stock-=qty;
  }else{
    d.stock+=qty;const b=d.batches.find(x=>x.no===v('batch'));
    if(b)b.qty+=qty;else d.batches.push({no:v('batch')||'BATCH-'+Date.now().toString().slice(-6),exp:v('exp')||addDays(365),qty});
  }
  logAct(type+' stok '+d.name+' ('+qty+' '+d.unit+')',v('reason')||'Mutasi manual');
  audit('Stok',type+' stok '+d.name,qty+' '+d.unit+' · '+d.sku,v('reason')||'Mutasi manual');
  save();closeModal();render();toast('Mutasi stok berhasil disimpan.');
}

/* ---------------- PEMBELIAN ACTIONS ---------------- */
function poItemRow(drugId='OB-002',qty=50,price=500){
  return `<div class="po-row form-grid" style="grid-template-columns:2fr .7fr .9fr auto;gap:8px;align-items:end;margin-bottom:8px">
    <div class="field"><label>Obat</label><select class="select" name="drug">${state.drugs.map(d=>`<option value="${d.id}" ${d.id===drugId?'selected':''}>${esc(d.name)}</option>`).join('')}</select></div>
    <div class="field"><label>Qty</label><input class="input" type="number" name="qty" min="1" value="${qty}"/></div>
    <div class="field"><label>Harga Beli</label><input class="input" type="number" name="price" min="0" value="${price}"/></div>
    <button type="button" class="btn btn-danger btn-icon" data-act="remove-po-row" style="margin-bottom:1px">${I('trash')}</button></div>`;
}
document.addEventListener('click',e=>{if(e.target.closest('[data-act="remove-po-row"]'))e.target.closest('.po-row')?.remove();});
function poForm(){
  modal({title:'Pesanan Pembelian Baru',sub:'Buat PO dan pilih pemasok',size:'wide',
    body:`<form data-form="po" class="form-grid">
      <div class="field"><label>No. PO</label><input class="input" name="no" value="PO-2026-${String(32+state.purchases.length).padStart(4,'0')}" readonly/></div>
      <div class="field"><label>Tanggal</label><input class="input" type="date" name="date" value="${iso(today)}"/></div>
      <div class="field field-full"><label>Pemasok</label><select class="select" name="supplierId">${state.suppliers.map(s=>`<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></div>
      <div class="field field-full"><div class="section-title"><span class="mini-dot"></span> Item Pesanan</div></div>
      <div class="field-full" id="poItems">${poItemRow()}</div>
      <div class="field-full"><button type="button" class="btn btn-outline btn-sm" data-act="add-po-row">${I('plus')} Tambah Item</button></div>
      <div class="field-full"><button class="btn btn-primary" type="submit">${I('save')} Simpan Pesanan</button></div></form>`});
}
document.addEventListener('click',e=>{if(e.target.closest('[data-act="add-po-row"]')){const b=$('#poItems');if(b){b.insertAdjacentHTML('beforeend',poItemRow());hydrateIcons(b);}}});
function savePo(fd){
  const v=k=>String(fd.get(k)||'').trim();
  const items=Array.from(document.querySelectorAll('#poItems .po-row')).map(r=>({drugId:r.querySelector('[name="drug"]').value,qty:Number(r.querySelector('[name="qty"]').value)||1,price:Number(r.querySelector('[name="price"]').value)||0}));
  const p={id:uid('PO'),no:v('no'),supplierId:v('supplierId'),date:v('date')||iso(today),status:'Dipesan',invoice:'',items};
  state.purchases.unshift(p);logAct('Pesanan '+p.no+' dibuat',supById(p.supplierId)?.name||'');save();closeModal();render();toast('Pesanan pembelian disimpan.');
}
function terimaPoModal(id){
  const p=state.purchases.find(x=>x.id===id);if(!p)return;
  modal({title:'Terima Barang — '+p.no,sub:'Periksa jumlah, batch, dan tanggal kedaluwarsa',
    body:`<form data-form="receive" class="form-grid"><input type="hidden" name="id" value="${p.id}"/>
      <div class="field field-full"><div class="callout">${I('info')}<div>${p.items.map(i=>drugById(i.drugId)?.name+' ('+i.qty+')').join(', ')}<br/>Pemasok: ${esc(supById(p.supplierId)?.name||'—')}</div></div></div>
      <div class="field"><label>No. Batch</label><input class="input" name="batch" value="RCV-${p.id.slice(-4)}" required/></div>
      <div class="field"><label>Tanggal Kedaluwarsa</label><input class="input" type="date" name="exp" value="${addDays(365)}" required/></div>
      <div class="field"><label>No. Faktur</label><input class="input" name="invoice" value="INV-${p.id.slice(-4)}"/></div>
      <div class="field"><label>Catatan</label><input class="input" name="note" placeholder="Kondisi barang baik"/></div>
      <div class="field-full"><button class="btn btn-primary" type="submit">${I('check')} Simpan Penerimaan</button></div></form>`});
}
function receivePo(fd){
  const v=k=>String(fd.get(k)||'').trim();
  const p=state.purchases.find(x=>x.id===v('id'));if(!p)return;
  p.items.forEach(i=>{
    const d=drugById(i.drugId);if(!d)return;
    d.stock+=i.qty;d.buy=i.price;
    const b=d.batches.find(x=>x.no===v('batch'));
    if(b)b.qty+=i.qty;else d.batches.push({no:v('batch'),exp:v('exp'),qty:i.qty});
  });
  p.status='Diterima';p.invoice=v('invoice');
  logAct('Penerimaan '+p.no+' dicatat',supById(p.supplierId)?.name||'');
  audit('Pembelian','Penerimaan '+p.no,supById(p.supplierId)?.name||'',v('note'));save();closeModal();render();toast('Barang diterima, stok bertambah.');
}
function poDetail(id){
  const p=state.purchases.find(x=>x.id===id);if(!p)return;
  modal({title:p.no,sub:'Detail pesanan pembelian · '+tgl(p.date),
    body:`<div class="kv"><span>Pemasok</span><strong>${esc(supById(p.supplierId)?.name||'—')}</strong></div><div class="kv"><span>Status</span><strong>${badge(p.status,p.status==='Diterima'?'green':'blue')}</strong></div><div class="kv"><span>Faktur</span><strong>${esc(p.invoice||'—')}</strong></div><div class="divider"></div>
      <table><thead><tr><th>Obat</th><th class="right">Qty</th><th class="right">Harga</th><th class="right">Subtotal</th></tr></thead><tbody>${p.items.map(i=>`<tr><td class="small">${esc(drugById(i.drugId)?.name||'')}</td><td class="right small">${i.qty}</td><td class="right small">${rup(i.price)}</td><td class="right small">${rup(i.qty*i.price)}</td></tr>`).join('')}</tbody></table>
      <div class="kv" style="border-top:1px solid var(--line);margin-top:8px;padding-top:12px"><span>Total</span><strong style="color:var(--g-700)">${rup(poTotal(p))}</strong></div>`,
    foot:`<button class="btn btn-outline" data-act="close-modal">Tutup</button>`});
}

/* ---------------- PEMASOK ACTIONS ---------------- */
function supModal(s){
  s=s||{};
  modal({title:s.id?'Ubah Pemasok':'Tambah Pemasok',sub:'Data kontak dan alamat pemasok',
    body:`<form data-form="sup" class="form-grid"><input type="hidden" name="id" value="${esc(s.id||'')}"/>
      <div class="field field-full"><label>Nama Perusahaan *</label><input class="input" name="name" value="${esc(s.name||'')}" required/></div>
      <div class="field"><label>Kontak Person</label><input class="input" name="contact" value="${esc(s.contact||'')}"/></div>
      <div class="field"><label>Telepon</label><input class="input" name="phone" value="${esc(s.phone||'')}"/></div>
      <div class="field field-full"><label>Email</label><input class="input" name="email" value="${esc(s.email||'')}"/></div>
      <div class="field field-full"><label>Alamat</label><textarea class="textarea" name="address">${esc(s.address||'')}</textarea></div>
      <div class="field-full"><button class="btn btn-primary" type="submit">${I('save')} Simpan</button></div></form>`});
  if(s.id)$('[data-form="sup"]').dataset.editId=s.id;
}
function saveSup(fd){
  const v=k=>String(fd.get(k)||'').trim();const edit=$('[data-form="sup"]')?.dataset.editId;
  const data={name:v('name'),contact:v('contact'),phone:v('phone'),email:v('email'),address:v('address')};
  if(edit)Object.assign(state.suppliers.find(s=>s.id===edit),data);
  else state.suppliers.push({id:uid('SP'),...data});
  save();closeModal();render();toast('Data pemasok disimpan.');
}

/* ---------------- PASIEN ACTIONS ---------------- */
function pasienModal(p){
  p=p||{};
  modal({title:p.id?'Ubah Data Pasien':'Tambah Pasien / Pelanggan',sub:'Data identitas dan catatan alergi',size:'wide',
    body:`<form data-form="pasien" class="form-grid"><input type="hidden" name="id" value="${esc(p.id||'')}"/>
      <div class="field"><label>Nama Lengkap *</label><input class="input" name="name" value="${esc(p.name||'')}" required/></div>
      <div class="field"><label>No. Member</label><input class="input" name="member" value="${esc(p.member||uid('HM'))}"/></div>
      <div class="field"><label>Tanggal Lahir</label><input class="input" type="date" name="dob" value="${esc(p.dob||'')}"/></div>
      <div class="field"><label>Jenis Kelamin</label><select class="select" name="gender"><option ${p.gender==='Perempuan'?'selected':''}>Perempuan</option><option ${p.gender==='Laki-laki'?'selected':''}>Laki-laki</option></select></div>
      <div class="field"><label>Telepon</label><input class="input" name="phone" value="${esc(p.phone||'')}"/></div>
      <div class="field"><label>Alergi</label><input class="input" name="allergy" value="${esc(p.allergy||'Tidak ada')}"/></div>
      <div class="field field-full"><label>Alamat</label><textarea class="textarea" name="address">${esc(p.address||'')}</textarea></div>
      <div class="field-full"><button class="btn btn-primary" type="submit">${I('save')} Simpan Data</button></div></form>`});
  if(p.id)$('[data-form="pasien"]').dataset.editId=p.id;
}
function savePasien(fd){
  const v=k=>String(fd.get(k)||'').trim();const edit=$('[data-form="pasien"]')?.dataset.editId;
  const data={name:v('name'),member:v('member'),dob:v('dob'),gender:v('gender'),phone:v('phone'),allergy:v('allergy'),address:v('address')};
  if(edit)Object.assign(state.patients.find(p=>p.id===edit),data);
  else state.patients.push({id:uid('PS'),...data});
  save();closeModal();render();toast('Data pasien disimpan.');
}
function pasienDetail(id){
  const p=patById(id);if(!p)return;
  const res=state.prescriptions.filter(r=>r.patientId===id),trx=state.transactions.filter(t=>t.patient===p.name);
  modal({title:p.name,sub:'Profil pasien · '+p.id,size:'wide',
    body:`<div class="grid g-2"><div><div class="kv"><span>No. Member</span><strong>${esc(p.member)}</strong></div><div class="kv"><span>Tanggal Lahir</span><strong>${tgl(p.dob)}</strong></div><div class="kv"><span>Jenis Kelamin</span><strong>${esc(p.gender)}</strong></div><div class="kv"><span>Telepon</span><strong>${esc(p.phone)}</strong></div><div class="kv"><span>Alamat</span><strong>${esc(p.address||'—')}</strong></div></div>
    <div><div class="callout ${p.allergy!=='Tidak ada'?'amber':''}">${I('alert')}<div><strong>Catatan Alergi:</strong> ${esc(p.allergy)}</div></div>
    <div class="section-title" style="margin-top:16px">Riwayat Resep (${res.length})</div>${res.map(r=>`<div class="small" style="padding:6px 0;border-bottom:1px solid var(--line)">${esc(r.no)} · ${tgl(r.date)} · ${badge(r.status,resepStatus(r.status).replace('b-',''))}</div>`).join('')||'<div class="tiny muted">Belum ada resep</div>'}
    <div class="section-title" style="margin-top:14px">Riwayat Transaksi (${trx.length})</div>${trx.map(t=>`<div class="small" style="padding:6px 0;border-bottom:1px solid var(--line)">${esc(t.no)} · ${rup(t.total)}</div>`).join('')||'<div class="tiny muted">Belum ada transaksi</div>'}</div></div>`,
    foot:`<button class="btn btn-outline" data-act="close-modal">Tutup</button>`});
}

/* ---------------- LAPORAN ACTIONS ---------------- */
function laporanRows(){
  const from=state.ui.laporanFrom,to=state.ui.laporanTo,inRange=d=>d>=from&&d<=to;
  if(state.ui.laporanTab==='Penjualan')return {title:'Laporan Penjualan',head:['No. Transaksi','Tanggal','Jenis','Pasien','Metode','Total'],rows:activeTransactions().filter(t=>inRange(t.date)).map(t=>[t.no,tgl(t.date)+' '+t.time,t.type,t.patient,t.method,t.total])};
  if(state.ui.laporanTab==='Pembelian')return {title:'Laporan Pembelian',head:['No. PO','Tanggal','Pemasok','Status','Faktur','Total'],rows:state.purchases.filter(p=>inRange(p.date)).map(p=>[p.no,tgl(p.date),supById(p.supplierId)?.name||'',p.status,p.invoice||'—',poTotal(p)])};
  if(state.ui.laporanTab==='Stok')return {title:'Laporan Stok',head:['Kode','Nama Obat','Kategori','Stok','Minimum','Nilai Stok'],rows:state.drugs.map(d=>[d.sku,d.name,d.category,d.stock+' '+d.unit,d.min,d.stock*d.buy])};
  if(state.ui.laporanTab==='Kedaluwarsa')return {title:'Laporan Kedaluwarsa',head:['Nama Obat','Batch','Kedaluwarsa','Sisa Hari','Qty','Status'],rows:state.drugs.flatMap(d=>d.batches.map(b=>[d.name,b.no,tgl(b.exp),daysUntil(b.exp)+' hari',b.qty,daysUntil(b.exp)<=state.settings.expiryDays?'Perlu perhatian':'Aman']))};
  if(state.ui.laporanTab==='Stok Menipis')return {title:'Laporan Stok Menipis',head:['Kode','Nama Obat','Kategori','Stok','Minimum','Selisih','Pemasok'],rows:lowStock().map(d=>[d.sku,d.name,d.category,d.stock+' '+d.unit,d.min,Math.max(0,d.min-d.stock)+' '+d.unit,supplierForDrug(d.id)?.supplier?.name||'—'])};
  return {title:'Laporan Riwayat Transaksi',head:['No. Transaksi','Tanggal','Jenis','Pasien','Metode','Total','Status','Alasan Pembatalan'],rows:state.transactions.filter(t=>inRange(t.date)).map(t=>[t.no,tgl(t.date)+' '+t.time,t.type,t.patient,t.method,t.total,t.cancelled?'Dibatalkan':'Berhasil',t.cancelReason||'—'])};
}
function exportLaporan(){const r=laporanRows();downloadCSV(r.title.toLowerCase().replace(/\s+/g,'-')+'.csv',[r.head,...r.rows]);toast(r.title+' diekspor ke Excel (CSV).');}
function downloadLaporanPDF(){
  const r=laporanRows();
  const lines=[state.settings.name,state.settings.address,'Telp: '+state.settings.phone+' | '+state.settings.license,'',
    r.title,'Periode: '+tgl(state.ui.laporanFrom)+' s/d '+tgl(state.ui.laporanTo),'',
    r.head.join(' | '),'-'.repeat(90),...r.rows.map(row=>row.map(v=>String(v)).join(' | ')),'','Menampilkan '+r.rows.length+' baris'];
  downloadPDF(r.title.toLowerCase().replace(/\s+/g,'-')+'.pdf',lines);toast(r.title+' PDF diunduh.');
}
function printLaporan(){
  const r=laporanRows();
  printHTML(r.title,`<h1 class="c">${esc(state.settings.name)}</h1><h2 class="c">${esc(r.title)}</h2><p class="c">Periode ${tgl(state.ui.laporanFrom)} s/d ${tgl(state.ui.laporanTo)}</p><table><thead><tr>${r.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${r.rows.map(row=>`<tr>${row.map(v=>`<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
}

/* ---------------- PENGGUNA ACTIONS ---------------- */
function userModal(){
  modal({title:'Tambah Pengguna',sub:'Akun baru dengan peran tertentu',
    body:`<form data-form="user" class="form-grid">
      <div class="field field-full"><label>Nama Lengkap *</label><input class="input" name="name" required placeholder="Nama pengguna"/></div>
      <div class="field field-full"><label>Email *</label><input class="input" type="email" name="email" required placeholder="nama@apotekhijau.id"/></div>
      <div class="field"><label>Peran</label><select class="select" name="role">${ROLE_OPTS.map(r=>`<option>${r[0]}</option>`).join('')}<option>Teknisi</option></select></div>
      <div class="field"><label>Kata Sandi Awal</label><input class="input" type="password" value="apotek123" name="pass"/></div>
      <div class="field-full"><button class="btn btn-primary" type="submit">${I('save')} Buat Akun</button></div></form>`});
}
function saveUser(fd){
  const v=k=>String(fd.get(k)||'').trim();
  state.users.push({id:uid('US'),name:v('name'),email:v('email'),role:v('role'),status:'Aktif',last:'Baru dibuat'});
  logAct('Pengguna '+v('name')+' dibuat','Role '+v('role'));audit('Pengguna','Pengguna '+v('name')+' dibuat',v('email'),'Role '+v('role'));save();closeModal();render();toast('Akun pengguna dibuat.');
}
function previewStruk(){
  modal({title:'Pratinjau Format Struk',sub:'Ukuran kertas 58 mm',
    body:`<div class="receipt" style="max-width:300px;margin:auto;border:1px dashed #bbb;padding:16px"><h2>${esc(state.settings.name)}</h2><div class="rc-center">${esc(state.settings.address)}</div><div class="rc-center">${esc(state.settings.phone)}</div><div class="rc-line"></div><div class="rc-row"><span>TRX-2026-0891</span><span>${iso(today)}</span></div><div class="rc-line"></div><div class="rc-row"><span>Paracetamol 500 mg</span><span>Rp 5.000</span></div><div class="rc-line"></div><div class="rc-row rc-total"><span>TOTAL</span><span>Rp 5.000</span></div><div class="rc-line"></div><div class="rc-center">${esc(state.settings.receiptFooter)}</div></div>`,
    foot:`<button class="btn btn-outline" data-act="close-modal">Tutup</button>`});
}

/* ---------------- INIT ---------------- */
function init(){
  $('#loginBrandMark').innerHTML=I('leaf');
  hydrateIcons(document);renderRolePicker();
  $('#loginForm').addEventListener('submit',e=>{e.preventDefault();doLogin();});
  render();
}
init();

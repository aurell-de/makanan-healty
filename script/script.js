/* ================= DATA ================= */
const makanan = [
  // foto: taruh gambar di folder "images" dengan nama sesuai di bawah (jpg). Kalau belum ada, otomatis tampil emoji.
  // gizi per 100 g (perkiraan): [protein, karbohidrat, lemak, serat] dalam gram
  { nama: "Bayam",        grup: "Sayur",   kkal: 23,   foto: "images/bayam.jpeg",   gizi: [2.9, 3.6, 0.4, 2.2],   info: "Kaya zat besi, folat, dan vitamin K.", tips: "Tumis sebentar atau buat sup bening agar vitaminnya tidak banyak hilang." },
  { nama: "Brokoli",      grup: "Sayur",   kkal: 34,   foto: "images/brokoli.jpeg", gizi: [2.8, 6.6, 0.4, 2.6],   info: "Sumber vitamin C dan serat yang tinggi.", tips: "Kukus 3 sampai 5 menit supaya tetap renyah dan bergizi." },
  { nama: "Wortel",       grup: "Sayur",   kkal: 41,   foto: "images/wortel.jpg",  gizi: [0.9, 9.6, 0.2, 2.8],   info: "Beta-karoten baik untuk kesehatan mata.", tips: "Beta-karoten lebih mudah diserap bila dimasak dengan sedikit minyak." },
  { nama: "Kangkung",     grup: "Sayur",   kkal: 19,   foto: "images/kangkung.jpg", gizi: [2.6, 3.1, 0.2, 2.1],  info: "Murah, mudah didapat, kaya vitamin A.", tips: "Tumis cepat dengan bawang putih, hindari terlalu banyak minyak." },
  { nama: "Apel",         grup: "Buah",    kkal: 52,   foto: "images/apel.jpg",    gizi: [0.3, 13.8, 0.2, 2.4],  info: "Berserat tinggi, membuat kenyang lebih lama.", tips: "Makan dengan kulitnya (setelah dicuci bersih) agar seratnya utuh." },
  { nama: "Pisang",       grup: "Buah",    kkal: 89,   foto: "images/pisang.jpg",  gizi: [1.1, 22.8, 0.3, 2.6],  info: "Sumber kalium dan energi cepat.", tips: "Cocok untuk camilan sebelum olahraga atau tambahan sarapan." },
  { nama: "Pepaya",       grup: "Buah",    kkal: 43,   foto: "images/pepaya.jpg",  gizi: [0.5, 10.8, 0.3, 1.7],  info: "Melancarkan pencernaan, kaya vitamin C.", tips: "Makan segar saat perut kosong atau sebagai pencuci mulut." },
  { nama: "Jeruk",        grup: "Buah",    kkal: 47,   foto: "images/jeruk.jpg",   gizi: [0.9, 11.8, 0.1, 2.4],  info: "Vitamin C untuk mendukung daya tahan tubuh.", tips: "Lebih baik dimakan langsung daripada dijus agar seratnya tidak terbuang." },
  { nama: "Alpukat",      grup: "Buah",    kkal: 160,  foto: "images/alpukat.jpg", gizi: [2.0, 8.5, 14.7, 6.7],  info: "Lemak tak jenuh tunggal yang baik untuk jantung.", tips: "Kalorinya cukup tinggi, cukup setengah buah per porsi." },
  { nama: "Dada ayam",    grup: "Protein", kkal: 165,  foto: "images/dada ayam.jpg",    gizi: [31, 0, 3.6, 0],        info: "Protein tinggi dengan lemak rendah bila tanpa kulit.", tips: "Pilih direbus, dipanggang, atau dikukus dibanding digoreng." },
  { nama: "Ikan kembung", grup: "Protein", kkal: 103,  foto: "images/ikan.jpg",    gizi: [20, 0, 3, 0],          info: "Sumber protein dan asam lemak omega-3.", tips: "Pepes atau bakar lebih sehat daripada digoreng." },
  { nama: "Telur",        grup: "Protein", kkal: 155,  foto: "images/telor.jpg",   gizi: [13, 1.1, 11, 0],       info: "Protein lengkap dan terjangkau.", tips: "Telur rebus adalah pilihan terbaik karena tanpa tambahan minyak." },
  { nama: "Tempe",        grup: "Protein", kkal: 192,  foto: "images/tempe.jpg",   gizi: [20.3, 7.6, 10.8, null], info: "Protein nabati hasil fermentasi, baik untuk pencernaan.", tips: "Kukus, panggang, atau tumis. Kurangi digoreng terlalu kering." },
  { nama: "Tahu",         grup: "Protein", kkal: 76,   foto: "images/tahu.jpg",    gizi: [8.1, 1.9, 4.8, 0.3],   info: "Protein nabati rendah kalori.", tips: "Cocok ditumis dengan sayur atau dikukus jadi pepes." },
  { nama: "Nasi merah",   grup: "Karbohidrat", kkal: 111,  foto: "images/nasi-merah.jpg", gizi: [2.6, 23, 0.9, 1.8], info: "Lebih banyak serat dibanding nasi putih.", tips: "Batasi sekitar sepertiga piring sesuai pedoman Isi Piringku." },
  { nama: "Ubi jalar",    grup: "Karbohidrat", kkal: 86,   foto: "images/ubi.jpg",     gizi: [1.6, 20.1, 0.1, 3.0], info: "Karbohidrat kompleks dengan vitamin A tinggi.", tips: "Kukus atau panggang dengan kulitnya, tanpa tambahan gula." },
  { nama: "Oatmeal",      grup: "Karbohidrat", kkal: 68,   foto: "images/oatmeal.jpg", gizi: [2.4, 12, 1.4, 1.7],   info: "Serat beta-glukan membantu menjaga kolesterol.", tips: "Tambahkan potongan buah sebagai pemanis alami." },
  { nama: "Jagung rebus", grup: "Karbohidrat", kkal: 96, foto: "images/jagung.jpg",  gizi: [3.4, 21, 1.5, 2.4],   info: "Sumber serat dan energi yang tahan lama.", tips: "Rebus atau bakar tanpa mentega berlebih." }
];

const menuMingguan = {
  Senin:  { sarapan: ["Oatmeal pisang", "Oatmeal dengan irisan pisang dan sedikit madu."],
            siang:   ["Nasi merah, pepes ikan, tumis kangkung", "Seimbang antara karbohidrat, protein, dan sayur."],
            malam:   ["Sup ayam sayuran", "Ringan, hangat, dan mudah dicerna."] },
  Selasa: { sarapan: ["Telur rebus dan roti gandum", "Tambahkan tomat atau timun segar."],
            siang:   ["Gado-gado dengan tempe", "Bumbu kacang secukupnya."],
            malam:   ["Tumis tahu brokoli", "Sajikan dengan nasi merah setengah porsi."] },
  Rabu:   { sarapan: ["Ubi jalar kukus dan teh tawar", "Sumber karbohidrat kompleks."],
            siang:   ["Ayam panggang, nasi merah, lalapan", "Panggang tanpa kulit untuk lemak lebih rendah."],
            malam:   ["Pecel sayur", "Kaya serat dengan porsi sayur yang banyak."] },
  Kamis:  { sarapan: ["Smoothie pepaya dan yogurt", "Tanpa tambahan gula."],
            siang:   ["Soto ayam bening dengan sayur", "Pilih kuah bening dan kurangi santan."],
            malam:   ["Ikan kukus, bayam bening", "Rendah lemak dan kaya protein."] },
  Jumat:  { sarapan: ["Roti gandum alpukat", "Lemak sehat untuk rasa kenyang."],
            siang:   ["Nasi jagung, tempe bacem, sayur asem", "Menu tradisional yang bergizi."],
            malam:   ["Capcay telur", "Banyak sayur dengan protein dari telur."] },
  Sabtu:  { sarapan: ["Bubur ayam tanpa gorengan", "Tambahkan banyak sayur dan seledri."],
            siang:   ["Pepes tahu, nasi merah, lalapan", "Dibungkus daun pisang, minim minyak."],
            malam:   ["Sup brokoli wortel", "Cocok untuk makan malam yang ringan."] },
  Minggu: { sarapan: ["Pancake pisang oat", "Tanpa tepung terigu berlebih."],
            siang:   ["Ikan bakar, nasi merah, urap sayur", "Bakar dengan bumbu rempah, bukan gosong."],
            malam:   ["Salad buah dan sayur", "Segar, ringan, dan penuh vitamin."] }
};

/* ================= TEMA ================= */
const rootEl = document.documentElement;
const themeBtn = document.getElementById("themeBtn");
try {
  const saved = localStorage.getItem("tema");
  if (saved) rootEl.setAttribute("data-theme", saved);
} catch (e) {}
themeBtn.addEventListener("click", () => {
  const sistemGelap = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const aktif = rootEl.getAttribute("data-theme") || (sistemGelap ? "dark" : "light");
  const baru = aktif === "dark" ? "light" : "dark";
  rootEl.setAttribute("data-theme", baru);
  try { localStorage.setItem("tema", baru); } catch (e) {}
});

/* ================= NAVBAR MOBILE ================= */
const menuBtn = document.getElementById("menuBtn");
const navList = document.getElementById("navList");
menuBtn.addEventListener("click", () => {
  const buka = navList.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", buka);
});
navList.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navList.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

/* ================= DAFTAR MAKANAN ================= */
const grupList = ["Semua", "Sayur", "Buah", "Protein", "Karbohidrat"];
let grupAktif = "Semua";
const chips = document.getElementById("chips");
const grid = document.getElementById("foodGrid");
const cari = document.getElementById("cari");

grupList.forEach((g) => {
  const b = document.createElement("button");
  b.className = "chip";
  b.textContent = g;
  b.setAttribute("aria-pressed", g === grupAktif);
  b.addEventListener("click", () => {
    grupAktif = g;
    [...chips.children].forEach((c) => c.setAttribute("aria-pressed", c.textContent === g));
    tampilkanMakanan();
  });
  chips.appendChild(b);
});

function buatFoto(m, kelas) {
  const wadah = document.createElement("div");
  wadah.className = kelas;
  const fallback = () => {
    wadah.innerHTML = '<span class="foto-emoji" aria-hidden="true">' + m.emoji + "</span>";
  };
  const img = document.createElement("img");
  img.src = m.foto;
  img.alt = m.nama;
  img.loading = "lazy";
  img.addEventListener("error", fallback);
  wadah.appendChild(img);
  return wadah;
}

function tampilkanMakanan() {
  const kata = cari.value.trim().toLowerCase();
  const hasil = makanan.filter((m) =>
    (grupAktif === "Semua" || m.grup === grupAktif) &&
    m.nama.toLowerCase().includes(kata)
  );
  grid.innerHTML = "";
  if (!hasil.length) {
    grid.innerHTML = '<p class="empty">Bahan makanan tidak ditemukan. Coba kata kunci lain.</p>';
    return;
  }
  hasil.forEach((m) => {
    const el = document.createElement("article");
    el.className = "card";
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", "Lihat detail " + m.nama);
    el.appendChild(buatFoto(m, "card-foto"));
    const isi = document.createElement("div");
    isi.className = "card-isi";
    isi.innerHTML =
      "<h3>" + m.nama + "</h3>" +
      '<span class="tag">' + m.grup + "</span>" +
      '<span class="kkal">± ' + m.kkal + " kkal / 100 g</span>" +
      '<span class="lihat">Lihat detail →</span>';
    el.appendChild(isi);
    el.addEventListener("click", () => bukaDetail(m));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); bukaDetail(m); }
    });
    grid.appendChild(el);
  });
}

/* ---------- Pop-up detail ---------- */
const dlg = document.createElement("dialog");
dlg.className = "detail";
dlg.setAttribute("aria-label", "Detail bahan makanan");
document.body.appendChild(dlg);

function bukaDetail(m) {
  const [protein, karbo, lemak, serat] = m.gizi;
  const nilai = (v) => (v === null ? "–" : v + " g");
  dlg.innerHTML = "";
  const fotoEl = buatFoto(m, "detail-foto");
  const im = fotoEl.querySelector("img");
  dlg.style.width = "";
  if (im) {
    /* foto tegak: kotak dibuat lebih sempit supaya tidak terlalu tinggi */
    const atur = () => {
      dlg.style.width = im.naturalHeight > im.naturalWidth ? "min(340px, calc(100% - 32px))" : "";
    };
    if (im.complete) atur(); else im.addEventListener("load", atur);
  }
  dlg.appendChild(fotoEl);

  const isi = document.createElement("div");
  isi.className = "detail-isi";
  isi.innerHTML =
    '<button class="detail-tutup" type="button" aria-label="Tutup">✕</button>' +
    '<span class="tag">' + m.grup + "</span>" +
    "<h3>" + m.nama + "</h3>" +
    "<p>" + m.info + "</p>" +
    '<div class="gizi">' +
      '<div><strong>' + m.kkal + '</strong><span>kkal</span></div>' +
      '<div><strong>' + nilai(protein) + '</strong><span>protein</span></div>' +
      '<div><strong>' + nilai(karbo) + '</strong><span>karbohidrat</span></div>' +
      '<div><strong>' + nilai(lemak) + '</strong><span>lemak</span></div>' +
      '<div><strong>' + nilai(serat) + '</strong><span>serat</span></div>' +
    "</div>" +
    '<p class="detail-tips"><b>Tips olah:</b> ' + m.tips + "</p>" +
    '<p class="detail-catatan">Nilai gizi per 100 g, bersifat perkiraan.</p>';
  dlg.appendChild(isi);
  isi.querySelector(".detail-tutup").addEventListener("click", () => dlg.close());
  dlg.showModal();
}
/* klik area gelap di luar kotak untuk menutup */
dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
cari.addEventListener("input", tampilkanMakanan);
tampilkanMakanan();

/* ================= KALKULATOR BMI ================= */
const bmiForm = document.getElementById("bmiForm");
const bmiHasil = document.getElementById("bmiHasil");

bmiForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const berat = parseFloat(document.getElementById("berat").value);
  const tinggiCm = parseFloat(document.getElementById("tinggi").value);

  if (!(berat > 0) || !(tinggiCm > 0)) {
    bmiHasil.innerHTML = '<span style="color:var(--carrot);font-weight:600">Isi berat dan tinggi badan dengan angka yang valid.</span>';
    return;
  }
  const m = tinggiCm / 100;
  const bmi = berat / (m * m);

  /* Kategori mengacu pada batas Kemenkes RI */
  let kategori, saran;
  if (bmi < 18.5)      { kategori = "Berat badan kurang";  saran = "Tambah asupan energi dan protein secara bertahap."; }
  else if (bmi <= 25)  { kategori = "Berat badan normal";  saran = "Pertahankan pola makan seimbang dan aktif bergerak."; }
  else if (bmi <= 27)  { kategori = "Berat badan berlebih"; saran = "Kurangi gula dan gorengan, tambah aktivitas fisik."; }
  else                 { kategori = "Obesitas";            saran = "Konsultasikan dengan ahli gizi atau dokter."; }

  const posisi = Math.min(Math.max((bmi - 15) / (35 - 15), 0), 1) * 100;

  bmiHasil.innerHTML =
    '<span style="color:var(--muted);font-size:.85rem">BMI kamu</span>' +
    '<div class="angka">' + bmi.toFixed(1) + "</div>" +
    '<div class="kategori">' + kategori + "</div>" +
    '<p style="color:var(--muted);font-size:.92rem">' + saran + "</p>" +
    '<div class="skala" aria-hidden="true"><span style="left:' + posisi + '%"></span></div>';
});

/* ================= MENU SEMINGGU ================= */
const hariList = Object.keys(menuMingguan);
const tabs = document.getElementById("tabs");
const menuGrid = document.getElementById("menuGrid");
const waktuLabel = { sarapan: "Sarapan", siang: "Makan siang", malam: "Makan malam" };

function tampilkanMenu(hari) {
  [...tabs.children].forEach((t) => t.setAttribute("aria-selected", t.textContent === hari));
  menuGrid.innerHTML = "";
  Object.entries(menuMingguan[hari]).forEach(([waktu, [judul, desk]]) => {
    const el = document.createElement("div");
    el.className = "menu-item";
    el.innerHTML = "<small>" + waktuLabel[waktu] + "</small><h3>" + judul + "</h3><p>" + desk + "</p>";
    menuGrid.appendChild(el);
  });
}

hariList.forEach((h) => {
  const b = document.createElement("button");
  b.className = "tab";
  b.setAttribute("role", "tab");
  b.textContent = h;
  b.addEventListener("click", () => tampilkanMenu(h));
  tabs.appendChild(b);
});

const namaHari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
tampilkanMenu(namaHari[new Date().getDay()]);

/* ================= FOOTER ================= */
document.getElementById("tahun").textContent = new Date().getFullYear();
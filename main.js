/* Pengaturan umum situs: ubah nama dan tagline di sini */
const SITUS = {
  nama: "ACHMAD GHIFARI",
  tagline: "Coretan Dakwah, membangun generasi membina umat."
};

function formatTanggal(iso) {
  const tgl = new Date(iso + "T00:00:00");
  return tgl.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

function buatKartu(k, prefix) {
  return `
    <a class="kartu" href="${prefix}${k.file}">
      <div class="meta"><span class="label">${k.jenis}</span>${formatTanggal(k.tanggal)}</div>
      <h3>${k.judul}</h3>
      <p>${k.ringkasan}</p>
    </a>`;
}

function urutkanTerbaru(daftar) {
  return [...daftar].sort((a, b) => b.tanggal.localeCompare(a.tanggal));
}

/* Beranda: tampilkan 5 karya terbaru */
const elTerbaru = document.getElementById("karya-terbaru");
if (elTerbaru) {
  elTerbaru.innerHTML = urutkanTerbaru(DAFTAR_KARYA).slice(0, 5).map(k => buatKartu(k, "")).join("");
}

/* Halaman karya: pencarian + filter jenis */
const elDaftar = document.getElementById("daftar-karya");
if (elDaftar) {
  const elCari = document.getElementById("cari");
  const elJenis = document.getElementById("jenis");

  const jenisUnik = [...new Set(DAFTAR_KARYA.map(k => k.jenis))];
  jenisUnik.forEach(j => {
    const opt = document.createElement("option");
    opt.value = j;
    opt.textContent = j;
    elJenis.appendChild(opt);
  });

  function tampilkan() {
    const kata = elCari.value.trim().toLowerCase();
    const jenis = elJenis.value;
    const hasil = urutkanTerbaru(DAFTAR_KARYA).filter(k => {
      const cocokJenis = !jenis || k.jenis === jenis;
      const cocokKata = !kata || (k.judul + " " + k.ringkasan).toLowerCase().includes(kata);
      return cocokJenis && cocokKata;
    });
    elDaftar.innerHTML = hasil.length
      ? hasil.map(k => buatKartu(k, "")).join("")
      : '<p style="color:var(--teks-lembut)">Tidak ada karya yang cocok.</p>';
  }

  elCari.addEventListener("input", tampilkan);
  elJenis.addEventListener("change", tampilkan);
  tampilkan();
}

/* Isi nama situs di semua halaman */
document.querySelectorAll("[data-nama]").forEach(el => (el.textContent = SITUS.nama));
document.querySelectorAll("[data-tagline]").forEach(el => (el.textContent = SITUS.tagline));
document.querySelectorAll("[data-tahun]").forEach(el => (el.textContent = new Date().getFullYear()));

const daftarProduk = [
  {
    id: 1,
    nama: "Cincin Solitaire Malia",
    kategori: "cincin",
    spec: "Emas Putih 18K • 3.2 Gram",
    harga: 4850000,
    gambar: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    nama: "Kalung Aurelia Pendant",
    kategori: "kalung",
    spec: "Emas Kuning 22K • 5.0 Gram",
    harga: 7200000,
    gambar: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    nama: "Gelang Seraphina Chain",
    kategori: "gelang",
    spec: "Rose Gold 18K • 4.5 Gram",
    harga: 6150000,
    gambar: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    nama: "Anting Pearl Drop Aurum",
    kategori: "anting",
    spec: "Emas 18K & Mutiara Air Tawar",
    harga: 3400000,
    gambar: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    nama: "Cincin Eternity Crown",
    kategori: "cincin",
    spec: "Emas Kuning 18K • 2.8 Gram",
    harga: 4100000,
    gambar: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    nama: "Kalung Lunaria Layer",
    kategori: "kalung",
    spec: "Rose Gold 18K • 4.1 Gram",
    harga: 5900000,
    gambar: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=600&q=80"
  }
];

let keranjang = [];

function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

// Tampilkan katalog produk
function tampilkanProduk(kategori = "semua") {
  const container = document.getElementById("produk-list");
  container.innerHTML = "";

  const hasilFilter = kategori === "semua"
    ? daftarProduk
    : daftarProduk.filter(item => item.kategori === kategori);

  hasilFilter.forEach(produk => {
    container.innerHTML += `
      <div class="produk-card">
        <img src="${produk.gambar}" alt="${produk.nama}">
        <div class="produk-info">
          <span class="produk-kat">${produk.kategori}</span>
          <h3>${produk.nama}</h3>
          <p class="produk-spec">${produk.spec}</p>
          <p class="produk-harga">${formatRupiah(produk.harga)}</p>
          <button class="btn-beli" onclick="tambahKeKeranjang(${produk.id})">+ Tambah ke Keranjang</button>
        </div>
      </div>
    `;
  });
}

// Filter kategori
function filterProduk(kategori, btn) {
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  tampilkanProduk(kategori);
}

// Tambah ke keranjang
function tambahKeKeranjang(id) {
  const produk = daftarProduk.find(p => p.id === id);
  keranjang.push(produk);
  updateKeranjang();
}

// Hapus dari keranjang
function hapusDariKeranjang(index) {
  keranjang.splice(index, 1);
  updateKeranjang();
}

// Update tampilan keranjang
function updateKeranjang() {
  document.getElementById("cart-count").innerText = keranjang.length;
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  if (keranjang.length === 0) {
    cartItems.innerHTML = "<p style='color:#78716c; text-align:center;'>Keranjang masih kosong.</p>";
    cartTotal.innerText = "Rp 0";
    return;
  }

  let total = 0;
  cartItems.innerHTML = "";

  keranjang.forEach((item, index) => {
    total += item.harga;
    cartItems.innerHTML += `
      <div class="cart-item">
        <div>
          <strong>${item.nama}</strong><br>
          <small style="color:#b45309;">${formatRupiah(item.harga)}</small>
        </div>
        <button class="btn-hapus-item" onclick="hapusDariKeranjang(${index})">Hapus</button>
      </div>
    `;
  });

  cartTotal.innerText = formatRupiah(total);
}

// Buka/tutup modal keranjang
function toggleCart() {
  const modal = document.getElementById("cart-modal");
  modal.style.display = modal.style.display === "flex" ? "none" : "flex";
}

// Kirim pesanan ke WhatsApp
function checkoutWA() {
  if (keranjang.length === 0) {
    alert("Keranjang belanja masih kosong!");
    return;
  }

  let pesan = "Halo Aurum Malia, saya ingin memesan perhiasan berikut:%0A%0A";
  let total = 0;

  keranjang.forEach((item, i) => {
    pesan += `${i + 1}. ${item.nama} (${formatRupiah(item.harga)})%0A`;
    total += item.harga;
  });

  pesan += `%0A*Total Estimasi: ${formatRupiah(total)}*`;
  
  // Ganti nomor 6281234567890 dengan nomor WA toko kamu
  window.open(`https://wa.me/6281234567890?text=${pesan}`, "_blank");
}

// Jalankan pertama kali
tampilkanProduk();
updateKeranjang();
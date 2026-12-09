function renderHeaderInfo() {
  document.getElementById("store-name").textContent = TOKO_CONFIG.namaToko;
  document.getElementById("service-strip").textContent = TOKO_CONFIG.infoStrip;
}

function renderBanners() {
  const track = document.getElementById("banner-track");
  track.innerHTML = TOKO_CONFIG.banners.map((b) => `
    <div class="banner-card ${b.warna}">
      <span class="banner-badge">${b.badge}</span>
      <h3>${b.judul}</h3>
      <p>${b.subjudul}</p>
    </div>
  `).join("");
}

function renderCategories(activeCategory) {
  const grid = document.getElementById("category-grid");
  grid.innerHTML = KATEGORI_LIST.map((kat) => `
    <button class="category-card ${activeCategory === kat.id ? "active" : ""}" data-cat="${kat.id}">
      <span class="category-icon">${kat.ikon}</span>
      <span class="category-name">${kat.nama}</span>
    </button>
  `).join("");
}

function renderProducts(list) {
  const grid = document.getElementById("product-grid");
  document.getElementById("product-count").textContent = `${list.length} item`;

  if (list.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#616e7c; padding:24px 0;">Produk tidak ditemukan. Gunakan tombol <strong>+ Titip Link</strong> di atas.</p>`;
    return;
  }

  grid.innerHTML = list.map((p) => {
    const inCart = CartState.items.find((i) => i.id === p.id);
    const diskon = p.hargaCoret > p.harga ? Math.round(((p.hargaCoret - p.harga) / p.hargaCoret) * 100) : 0;

    return `
      <article class="product-card">
        <div class="product-img-wrap">
          ${diskon > 0 ? `<span class="discount-tag">Hemat ${diskon}%</span>` : ""}
          <img src="${p.gambar}" alt="${p.nama}" loading="lazy" />
        </div>
        <div class="product-body">
          <span class="product-source">${p.sumber}</span>
          <h3 class="product-title">${p.nama}</h3>
          <div class="price-wrap">
            ${p.hargaCoret > p.harga ? `<span class="price-strike">${formatRupiah(p.hargaCoret)}</span>` : ""}
            <span class="price-now">${formatRupiah(p.harga)}</span>
          </div>
          ${
            inCart
              ? `<div class="qty-control">
                  <button data-dec="${p.id}">-</button>
                  <span>${inCart.qty}</span>
                  <button data-inc="${p.id}">+</button>
                </div>`
              : `<button class="btn-add-cart" data-add="${p.id}">+ Tambah</button>`
          }
        </div>
      </article>
    `;
  }).join("");
}

function renderCartModal() {
  const container = document.getElementById("cart-items-container");
  const { zona, subtotal, ongkir, total, totalQty, adaItemLink } = hitungRingkasan();

  const badge = document.getElementById("nav-cart-badge");
  badge.textContent = totalQty;
  badge.classList.toggle("hidden", totalQty === 0);

  if (CartState.items.length === 0) {
    container.innerHTML = `<p style="text-align:center; color:#616e7c; padding:12px 0; font-size:0.82rem;">Keranjang masih kosong. Pilih produk atau tempel link barang di bawah.</p>`;
  } else {
    container.innerHTML = CartState.items.map((item) => `
      <div class="cart-item-row">
        <div class="cart-item-info">
          <strong>${item.nama}</strong>
          <span>${item.harga > 0 ? formatRupiah(item.harga) : item.linkSumber}</span>
        </div>
        <div class="qty-control" style="width:90px;">
          <button data-dec="${item.id}">-</button>
          <span>${item.qty}</span>
          <button data-inc="${item.id}">+</button>
        </div>
      </div>
    `).join("");
  }

  // Render pilihan zona ongkir
  const zoneContainer = document.getElementById("zone-options");
  zoneContainer.innerHTML = Object.values(TOKO_CONFIG.zonaOngkir).map((z) => `
    <button type="button" class="zone-card ${CartState.zonaId === z.id ? "active" : ""}" data-zone="${z.id}">
      <strong>${z.nama}</strong>
      <span>${z.labelSingkat}</span>
    </button>
  `).join("");

  // Render ringkasan biaya
  document.getElementById("cart-summary").innerHTML = `
    <div class="summary-row">
      <span>Subtotal Produk</span>
      <span>${formatRupiah(subtotal)}${adaItemLink ? " (+ link)" : ""}</span>
    </div>
    <div class="summary-row">
      <span>Ongkir (${zona.nama})</span>
      <span>${ongkir === 0 ? "FREE ONGKIR" : formatRupiah(ongkir)}</span>
    </div>
    <div class="summary-row total">
      <span>Estimasi Total Bayar</span>
      <span>${formatRupiah(total)}</span>
    </div>
  `;
}

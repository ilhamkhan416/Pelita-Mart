const AppFilter = {
  category: "all",
  keyword: ""
};

function getFilteredProducts() {
  return PRODUK_LIST.filter((p) => {
    const matchCat = AppFilter.category === "all" || p.kategori === AppFilter.category;
    const matchKey = p.nama.toLowerCase().includes(AppFilter.keyword.toLowerCase());
    return matchCat && matchKey;
  });
}

function refreshUI() {
  renderCategories(AppFilter.category);
  renderProducts(getFilteredProducts());
  renderCartModal();
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeaderInfo();
  renderBanners();
  refreshUI();

  // Pencarian
  const searchInput = document.getElementById("search-input");
  const clearSearch = document.getElementById("clear-search");
  searchInput.addEventListener("input", (e) => {
    AppFilter.keyword = e.target.value;
    clearSearch.classList.toggle("hidden", !AppFilter.keyword);
    refreshUI();
  });
  clearSearch.addEventListener("click", () => {
    AppFilter.keyword = "";
    searchInput.value = "";
    clearSearch.classList.add("hidden");
    refreshUI();
  });

  // Klik Kategori
  document.getElementById("category-grid").addEventListener("click", (e) => {
    const card = e.target.closest("[data-cat]");
    if (!card) return;
    AppFilter.category = card.dataset.cat;
    refreshUI();
  });

  document.getElementById("reset-filter-btn").addEventListener("click", () => {
    AppFilter.category = "all";
    refreshUI();
  });

  // Folder Tabs & Bottom Nav
  function switchView(target) {
    const isInfo = target === "info";
    document.getElementById("catalog-view").classList.toggle("hidden", isInfo);
    document.getElementById("info-view").classList.toggle("hidden", !isInfo);

    document.querySelectorAll(".folder-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.tab === target);
    });
    document.querySelectorAll(".nav-item[data-nav]").forEach((n) => {
      n.classList.toggle("active", n.dataset.nav === target);
    });

    if (!isInfo) {
      AppFilter.category = target === "frozen" ? "frozen" : "all";
      refreshUI();
    }
  }

  document.getElementById("folder-tabs").addEventListener("click", (e) => {
    const tab = e.target.closest("[data-tab]");
    if (tab) switchView(tab.dataset.tab);
  });

  document.querySelectorAll(".nav-item[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.nav));
  });

  // Aksi Tambah / Kurang Produk & Keranjang
  document.body.addEventListener("click", (e) => {
    const addId = e.target.dataset.add;
    const incId = e.target.dataset.inc;
    const decId = e.target.dataset.dec;
    const zoneId = e.target.closest("[data-zone]")?.dataset.zone;

    if (addId) {
      tambahKeKeranjang(addId);
      refreshUI();
    } else if (incId) {
      ubahQtyKeranjang(incId, 1);
      refreshUI();
    } else if (decId) {
      ubahQtyKeranjang(decId, -1);
      refreshUI();
    } else if (zoneId) {
      CartState.zonaId = zoneId;
      renderCartModal();
    }
  });

  // Buka / Tutup Modal Keranjang
  const cartModal = document.getElementById("cart-modal");
  document.getElementById("open-cart-nav").addEventListener("click", () => {
    renderCartModal();
    cartModal.classList.remove("hidden");
  });
  document.getElementById("open-custom-link-btn").addEventListener("click", () => {
    renderCartModal();
    cartModal.classList.remove("hidden");
    document.getElementById("external-product-link").focus();
  });
  document.getElementById("close-cart-btn").addEventListener("click", () => {
    cartModal.classList.add("hidden");
  });

  // Tambah Link Produk Eksternal
  document.getElementById("add-link-item-btn").addEventListener("click", () => {
    const input = document.getElementById("external-product-link");
    if (tambahItemLinkEksternal(input.value)) {
      input.value = "";
      renderCartModal();
    }
  });

  // Checkout ke WhatsApp
  document.getElementById("checkout-wa-btn").addEventListener("click", () => {
    if (CartState.items.length === 0) {
      alert("Keranjang masih kosong. Silakan pilih produk atau masukkan link barang terlebih dahulu.");
      return;
    }
    const nama = document.getElementById("buyer-name").value.trim();
    const alamat = document.getElementById("buyer-address").value.trim();
    const waUrl = buatUrlWhatsApp(nama, alamat);
    window.open(waUrl, "_blank");
  });
});

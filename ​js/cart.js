const CartState = {
  items: [], // { id, nama, harga, qty, satuan, linkSumber }
  zonaId: "mataram"
};

function formatRupiah(angka) {
  return "Rp " + Number(angka || 0).toLocaleString("id-ID");
}

function tambahKeKeranjang(produkId) {
  const produk = PRODUK_LIST.find((p) => p.id === produkId);
  if (!produk) return;

  const existing = CartState.items.find((item) => item.id === produkId);
  if (existing) {
    existing.qty += 1;
  } else {
    CartState.items.push({
      id: produk.id,
      nama: produk.nama,
      harga: produk.harga,
      qty: 1,
      satuan: produk.satuan,
      linkSumber: produk.linkSumber || ""
    });
  }
}

function tambahItemLinkEksternal(url) {
  const cleanUrl = url.trim();
  if (!cleanUrl) return false;

  CartState.items.push({
    id: "ext-" + Date.now(),
    nama: "Titip Link Produk Eksternal",
    harga: 0, // Harga dikonfirmasi admin via WA
    qty: 1,
    satuan: "item",
    linkSumber: cleanUrl
  });
  return true;
}

function ubahQtyKeranjang(itemId, delta) {
  const idx = CartState.items.findIndex((i) => i.id === itemId);
  if (idx === -1) return;

  CartState.items[idx].qty += delta;
  if (CartState.items[idx].qty <= 0) {
    CartState.items.splice(idx, 1);
  }
}

function hitungRingkasan() {
  const zona = TOKO_CONFIG.zonaOngkir[CartState.zonaId] || TOKO_CONFIG.zonaOngkir.mataram;
  const subtotal = CartState.items.reduce((acc, item) => acc + item.harga * item.qty, 0);
  const adaItemLink = CartState.items.some((item) => item.harga === 0);
  const total = subtotal + zona.tarif;
  const totalQty = CartState.items.reduce((acc, item) => acc + item.qty, 0);

  return { zona, subtotal, ongkir: zona.tarif, total, totalQty, adaItemLink };
}

function buatUrlWhatsApp(namaPembeli, alamatPembeli) {
  const { zona, subtotal, ongkir, total, adaItemLink } = hitungRingkasan();

  const daftarBaris = CartState.items.map((item, idx) => {
    const hargaText = item.harga > 0 ? formatRupiah(item.harga * item.qty) : "Cek harga via link";
    const linkInfo = item.linkSumber ? `\n   Link: ${item.linkSumber}` : "";
    return `${idx + 1}. ${item.nama} (${item.qty} ${item.satuan}) - ${hargaText}${linkInfo}`;
  }).join("\n");

  const pesan = [
    `Halo *${TOKO_CONFIG.namaToko}*, saya mau pesan:`,
    ``,
    daftarBaris,
    ``,
    `Area: *${zona.nama}* (${zona.estimasi})`,
    `Ongkir: *${ongkir === 0 ? "FREE ONGKIR" : formatRupiah(ongkir)}*`,
    `Estimasi Total: *${formatRupiah(total)}${adaItemLink ? " + harga item link" : ""}*`,
    ``,
    `Nama: ${namaPembeli || "-"}`,
    `Alamat/Catatan: ${alamatPembeli || "-"}`,
    ``,
    `_Mohon info ketersediaan stok & total final untuk pembayaran di awal._`
  ].join("\n");

  return `https://wa.me/${TOKO_CONFIG.waAdmin}?text=${encodeURIComponent(pesan)}`;
}

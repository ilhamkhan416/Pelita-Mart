const TOKO_CONFIG = {
  namaToko: "Pelita Mart",
  waAdmin: "6283842552028", // Format internasional 628...
  infoStrip: "FREE ONGKIR Mataram (±1 Jam) • Luar Mataram 10K (±3 Jam) • Tanpa Akun",
  zonaOngkir: {
    mataram: {
      id: "mataram",
      nama: "Daerah Mataram",
      tarif: 0,
      estimasi: "±1 jam setelah bayar",
      labelSingkat: "FREE ONGKIR (±1 Jam)"
    },
    luarMataram: {
      id: "luarMataram",
      nama: "Luar Mataram",
      tarif: 10000,
      estimasi: "±3 jam setelah bayar",
      labelSingkat: "Ongkir Rp 10.000 (±3 Jam)"
    }
  },
  banners: [
    {
      badge: "PROMO UTAMA",
      judul: "FREE ONGKIR Mataram",
      subjudul: "Estimasi tiba ±1 jam setelah pembayaran terkonfirmasi. Tanpa minimal belanja!",
      warna: "merah"
    },
    {
      badge: "LUAR MATARAM",
      judul: "Ongkir Flat Rp 10.000",
      subjudul: "Estimasi tiba ±3 jam. Produk frozen diantar pakai tas thermal + es batu.",
      warna: "emas"
    }
  ]
};

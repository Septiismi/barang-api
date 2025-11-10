const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");
const Barang = require("./models/BarangModel");

const app = express();
const PORT = 3000;
app.use(cors());
app.use(express.json());

// CREATE
app.post("/api/barang", async (req, res) => {
  try {
    const { nama_barang, kategori, stok, harga, deskripsi } = req.body;
    const barang = await Barang.create({
      nama_barang,
      kategori,
      stok,
      harga,
      deskripsi,
    });
    res
      .status(201)
      .json({ message: "Barang berhasil ditambahkan", data: barang });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Gagal menambah barang", error: error.message });
  }
});

// READ
app.get("/api/barang", async (req, res) => {
  try {
    const barang = await Barang.findAll({ order: [["id", "ASC"]] });
    res.json({ message: "Daftar barang berhasil diambil", data: barang });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Gagal mengambil barang", error: error.message });
  }
});

app.get("/api/barang/:id", async (req, res) => {
  try {
    const barang = await Barang.findByPk(req.params.id);
    if (!barang)
      return res.status(404).json({ message: "Barang tidak ditemukan" });
    res.json({ message: "Detail barang", data: barang });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Gagal mengambil detail barang", error: error.message });
  }
});

// UPDATE
app.put("/api/barang/:id", async (req, res) => {
  try {
    const barang = await Barang.findByPk(req.params.id);
    if (!barang)
      return res.status(404).json({ message: "Barang tidak ditemukan" });
    const { nama_barang, kategori, stok, harga, deskripsi } = req.body;
    await barang.update({ nama_barang, kategori, stok, harga, deskripsi });
    res.json({ message: "Barang berhasil diperbarui", data: barang });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Gagal memperbarui barang", error: error.message });
  }
});

// DELETE
app.delete("/api/barang/:id", async (req, res) => {
  try {
    const barang = await Barang.findByPk(req.params.id);
    if (!barang)
      return res.status(404).json({ message: "Barang tidak ditemukan" });
    await barang.destroy();
    res.json({ message: "Barang berhasil dihapus" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Gagal menghapus barang", error: error.message });
  }
});

// START SERVER
async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("Koneksi database berhasil.");
    await sequelize.sync();
    console.log("Model Barang tersinkronisasi.");
    app.listen(PORT, () =>
      console.log(`Server berjalan di http://localhost:${PORT}`)
    );
  } catch (error) {
    console.error("Gagal konek ke database:", error);
  }
}

startServer();

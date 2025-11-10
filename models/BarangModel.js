const sequelize = require("../config/database");
const { DataTypes } = require("sequelize");

const Barang = sequelize.define(
  "Barang",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    nama_barang: { type: DataTypes.STRING(100), allowNull: false },
    kategori: { type: DataTypes.STRING(50), allowNull: false },
    stok: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    harga: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    deskripsi: { type: DataTypes.TEXT, allowNull: true },
  },
  {
    tableName: "barang",
    timestamps: true,
  }
);
module.exports = Barang;

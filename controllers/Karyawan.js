import Karyawan from '../models/KaryawanModels.js';
import bcrypt from 'bcrypt';

export const getKaryawan = async (req, res) => {
  try {
    const karyawan = await Karyawan.findAll();
    res.status(200).json({ karyawan });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const tambahkaryawan = async (req, res) => {
  const { nik, nama, jk, tlp, alamat, dob, posisi, gaji, email, password, confPassword } = req.body;
  if (!nik) return res.status(400).json({ msg: "NIK tidak boleh kosong" });
  if (password !== confPassword) return res.status(400).json({ msg: "Password dan Confirm Password tidak sesuai" });
  const hashPassword = await bcrypt.hash(password, 10);
  try {
    await Karyawan.create({
      nik,
      nama,
      jk,
      tlp,
      alamat,
      dob,
      posisi,
      gaji,
      email,
      password: hashPassword,
    });
    res.status(201).json({ msg: "Karyawan berhasil ditambahkan" });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

export const updatekaryawan = async (req, res) => {
  try {
    const [updated] = await Karyawan.update(req.body, { where: { nik: req.params.nik } });
    if (updated === 0) return res.status(404).json({ msg: "Karyawan tidak ditemukan" });
    res.status(200).json({ msg: "Karyawan berhasil diupdate" });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

export const deletekaryawan = async (req, res) => {
  try {
    await Karyawan.destroy({ where: { nik: req.params.nik } });
    res.status(200).json({ msg: "Karyawan berhasil dihapus" });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};
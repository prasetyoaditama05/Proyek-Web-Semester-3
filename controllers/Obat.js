import Obat from '../models/ObatModels.js';

export const getObat = async (req, res) => {
  try {
    const obat = await Obat.findAll();
    res.status(200).json({ obat });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const tambahobat = async (req, res) => {
  const { sn } = req.body;
  if (!sn) return res.status(400).json({ msg: "SN tidak boleh kosong" });
  try {
    await Obat.create(req.body);
    res.status(201).json({ msg: "Obat berhasil ditambahkan" });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

export const updateobat = async (req, res) => {
  try {
    await Obat.update(req.body, { where: { sn: req.params.sn } });
    res.status(200).json({ msg: "Obat berhasil diupdate" });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

export const deleteobat = async (req, res) => {
  try {
    await Obat.destroy({ where: { sn: req.params.sn } });
    res.status(200).json({ msg: "Obat berhasil dihapus" });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};



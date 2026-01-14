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


// export const Register = async (req, res) => {
//   const { name, email, password, confPassword } = req.body;
//     if (password !== confPassword) return res.status(400).json({ msg: "Password dan Confirm Password tidak sesuai" });
//     const salt = await bcrypt.genSalt();
//     const hashPassword = await bcrypt.hash(password, 10);
//     try {
//         await Users.create({
//             name: name,
//             email: email,
//             password: hashPassword
//         });
//         res.status(200).json({ msg: "Register Berhasil" });
//     } catch (error) {
//         res.status(400).json({ msg: error.message });
//     }
// };
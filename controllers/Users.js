import Users from '../models/UserModels.js';
import Obat from '../models/ObatModels.js';
import bcrypt from 'bcrypt';

export const getUsers = async (req, res) => {
  try {
    const users = await Users.findAll();
    const obat = await Obat.findAll();
    res.status(200).json({ users, obat });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const getObat = async (req, res) => {
  try {
    const obat = await obat.findAll();
    res.status(200).json(obat);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const Register = async (req, res) => {
  const { name, email, password, confPassword } = req.body;
    if (password !== confPassword) return res.status(400).json({ msg: "Password dan Confirm Password tidak sesuai" });
    const salt = await bcrypt.genSalt();
    const hashPassword = await bcrypt.hash(password, 10);
    try {
        await Users.create({
            name: name,
            email: email,
            password: hashPassword
        });
        res.status(200).json({ msg: "Register Berhasil" });
    } catch (error) {
        res.status(400).json({ msg: error.message });
    }
};
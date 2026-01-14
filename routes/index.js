import express from 'express';
import { getUsers, Register } from '../controllers/Users.js';
import { getObat } from '../controllers/Obat.js';


const router = express.Router();

router.get('/users', getUsers);
router.get('/obat', getObat);
router.post('/register', Register);

export default router;
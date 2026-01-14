import express from 'express';
import { getUsers, Register } from '../controllers/Users.js';
import { getObat, tambahobat, updateobat, deleteobat } from '../controllers/Obat.js';


const router = express.Router();

router.get('/users', getUsers);
router.get('/obat', getObat);
router.post('/register', Register);
router.post('/addObat', tambahobat);
router.put('/updateobat/:sn', updateobat);
router.delete('/deleteobat/:sn', deleteobat);

export default router;
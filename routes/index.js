import express from 'express';
import { getKaryawan, tambahkaryawan, updatekaryawan, deletekaryawan } from '../controllers/Karyawan.js';
import { getObat, tambahobat, updateobat, deleteobat } from '../controllers/Obat.js';


const router = express.Router();

router.get('/karyawan', getKaryawan);
router.get('/obat', getObat);
router.post('/tambahkaryawan', tambahkaryawan);
router.post('/addObat', tambahobat);
router.put('/updateobat/:sn', updateobat);
router.delete('/deleteobat/:sn', deleteobat);
router.put('/updatekaryawan/:nik', updatekaryawan);
router.delete('/deletekaryawan/:nik', deletekaryawan);

export default router;
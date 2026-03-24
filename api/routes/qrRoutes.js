import express from 'express';
import { generateQr, uploadFileQr } from '../controller/qrController.js';
import { upload } from '../configrations/cloudinary.js';

const router = express.Router();

router.post('/generate', generateQr);
router.post('/upload', upload.single('file'), uploadFileQr);

export default router;

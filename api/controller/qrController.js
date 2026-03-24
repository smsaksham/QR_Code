import QRCode from 'qrcode';
import shortid from 'shortid';
import { cloudinary } from '../configrations/cloudinary.js';
import QrCode from '../model/QrCode.js';

export const generateQr = async (req, res) => {
  try {
    const { type, payload, dynamic } = req.body;
    const shortId = shortid.generate();

    // Determine QR data
    let dataToEncode = '';
    switch (type) {
      case 'url':
        dataToEncode = payload.url;
        break;
      case 'text':
        dataToEncode = payload.text;
        break;
      case 'email':
        dataToEncode = `mailto:${payload.email}`;
        break;
      case 'phone':
        dataToEncode = `tel:${payload.phone}`;
        break;
      case 'sms':
        dataToEncode = `SMSTO:${payload.phone}:${payload.message}`;
        break;
      case 'wifi':
        dataToEncode = `WIFI:T:${payload.encryption};S:${payload.ssid};P:${payload.password};;`;
        break;
      default:
        dataToEncode = JSON.stringify(payload);
    }

    // Generate base64 QR
    const qrBase64 = await QRCode.toDataURL(dataToEncode, { margin: 1, scale: 8 });

    // Upload to Cloudinary
    const uploadRes = await cloudinary.uploader.upload(qrBase64, {
      folder: 'qr-codes',
      resource_type: 'image',
    });

    // Save to MongoDB
    const newQr = await QrCode.create({
      type,
      payload,
      shortId,
      imagePath: uploadRes.secure_url,
      filename: uploadRes.public_id,
      dynamic: !!dynamic,
      redirectTo: type === 'url' ? payload.url : undefined,
    });

    res.json({ success: true, data: newQr });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Error generating QR code' });
  }
};

// Upload PDF/Image file and generate QR
export const uploadFileQr = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const fileUrl = req.file.path;
    const shortId = shortid.generate();

    const qrBase64 = await QRCode.toDataURL(fileUrl);

    const uploadRes = await cloudinary.uploader.upload(qrBase64, {
      folder: 'qr-codes',
      resource_type: 'image',
    });

    const newQr = await QrCode.create({
      type: 'file',
      payload: { fileUrl },
      shortId,
      imagePath: uploadRes.secure_url,
      filename: uploadRes.public_id,
    });

    res.json({ success: true, data: newQr });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Error uploading file QR' });
  }
};

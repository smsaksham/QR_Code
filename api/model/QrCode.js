import mongoose from 'mongoose';

const qrSchema = new mongoose.Schema({
  type: { type: String, required: true },
  payload: { type: Object },
  imagePath: { type: String },
  filename: { type: String },
  shortId: { type: String, unique: true },
  dynamic: { type: Boolean, default: false },
  redirectTo: { type: String },
  createdAt: { type: Date, default: Date.now },
});

const QrCode = mongoose.model('QrCode', qrSchema);

export default QrCode;

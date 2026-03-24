import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer from 'multer';
import dotenv from 'dotenv';
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "dskfwjqft",
  api_key: process.env.CLOUDINARY_API_KEY || "217747753771556",
  api_secret: process.env.CLOUDINARY_API_SECRET || "jPhAYGLrRKRsv2F-ruSLew8xnsg",
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'qr-codes',
    allowed_formats: ['png', 'jpg', 'jpeg', 'pdf'],
  },
});

const upload = multer({ storage });

export { cloudinary, upload };

import path from 'path';
import express from 'express';
import multer from 'multer';

const router = express.Router();

// Configure multer for file storage
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/'); // Files will be saved in the 'uploads' folder
  },
  filename(req, file, cb) {
    // Create a unique filename to prevent overwrites
    cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
  },
});

function checkFileType(file, cb) {
  const filetypes = /jpg|jpeg|png/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb('Images only!');
  }
}

const upload = multer({
  storage,
});

// Define the upload route. 'image' must match the name of the file input field.
router.post('/', upload.single('image'), (req, res) => {
  res.send({
    message: 'Image Uploaded',
    // Send back the path to the uploaded file
    image: `/${req.file.path.replace(/\\/g, "/")}`, // Format path for web
  });
});

export default router;

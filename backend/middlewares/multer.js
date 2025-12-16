import multer from "multer";

// Configure storage settings for uploaded files
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"), // where to store
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname), // file name format
});

// Create the multer upload middleware
export const upload = multer({ storage });

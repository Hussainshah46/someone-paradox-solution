const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');

// @desc    Upload multiple files
// @route   POST /api/upload
// @access  Public (for now)
router.post('/', upload.array('files', 10), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ success: false, error: 'No files uploaded' });
  }

  const fileData = req.files.map(file => ({
    url: `/uploads/${file.filename}`,
    type: file.mimetype.startsWith('video') ? 'video' : 'image',
    name: file.originalname
  }));

  res.status(200).json({
    success: true,
    data: fileData
  });
});

module.exports = router;

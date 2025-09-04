const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { handleFileUpload } = require('../controllers/uploadController');

// File upload endpoint
router.post('/upload', upload.single('document'), handleFileUpload);

module.exports = router;
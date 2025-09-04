const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Fayl yuklash uchun sozlama
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadPath = 'uploads/documents';
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
        }
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({
    storage: storage,
    fileFilter: function (req, file, cb) {
        const allowedTypes = /pdf|docx|doc|ppt|pptx|rtf|odt|ods|odp/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);

        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Faqatgina PDF, DOCX, PPT, RTF, ODF formatidagi fayllarni yuklash mumkin'));
        }
    }
});

module.exports = upload;
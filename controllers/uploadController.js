const { indexDocument } = require('../models/documentModel');
const { extractTextFromFile } = require('../utils/fileParser');

async function handleFileUpload(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'Fayl yuklanmadi' });
        }

        // Faylni OpenSearch ga indekslash
        const fileContent = await extractTextFromFile(req.file.path);

        const document = {
            title: req.body.title || req.file.originalname,
            filename: req.file.originalname,
            content: fileContent,
            filepath: req.file.path,
            uploaded_at: new Date()
        };

        await indexDocument(document);

        res.json({ message: 'Fayl muvaffaqiyatli yuklandi va indekslandi' });
    } catch (error) {
        console.error('Fayl yuklashda xatolik:', error);
        res.status(500).json({ error: 'Fayl yuklashda xatolik' });
    }
}

module.exports = {
    handleFileUpload
};
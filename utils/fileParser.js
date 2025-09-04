const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

// Fayldan matn o'qish
async function extractTextFromFile(filePath) {
    const fileExtension = path.extname(filePath).toLowerCase();

    try {
        if (fileExtension === '.pdf') {
            const dataBuffer = fs.readFileSync(filePath);
            const data = await pdfParse(dataBuffer);
            return data.text;
        } else if (fileExtension === '.docx') {
            const result = await mammoth.extractRawText({ path: filePath });
            return result.value;
        } else if (fileExtension === '.txt') {
            return fs.readFileSync(filePath, 'utf8');
        } else {
            // Boshqa formatlar uchun oddiy matn
            return `Fayl kontenti: ${path.basename(filePath)}. Ushbu format to'liq qo'llab-quvvatlanmaydi.`;
        }
    } catch (error) {
        console.error('Fayldan matn olishda xatolik:', error);
        return `Fayldan matn olish mumkin emas: ${error.message}`;
    }
}

module.exports = {
    extractTextFromFile
};
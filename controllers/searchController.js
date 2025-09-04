const client = require('../config/opensearch');

async function handleSearch(chatId, query, bot) {
    try {
        const searchResponse = await client.search({
            index: 'documents',
            body: {
                query: {
                    match: {
                        content: query
                    }
                },
                highlight: {
                    fields: {
                        content: {
                            type: 'fvh',
                            fragment_size: 150,
                            number_of_fragments: 3
                        }
                    }
                }
            }
        });

        // OpenSearch javobini tekshirish
        if (!searchResponse.body ||
            !searchResponse.body.hits ||
            !searchResponse.body.hits.hits ||
            searchResponse.body.hits.hits.length === 0) {
            bot.sendMessage(chatId, 'Hech qanday natija topilmadi.');
            return;
        }

        const hits = searchResponse.body.hits.hits;

        // Natijalarni chiqarish
        for (const hit of hits.slice(0, 5)) {
            const source = hit._source;
            const highlights = hit.highlight && hit.highlight.content ? hit.highlight.content : [];

            let message = `📄 *${source.title || source.filename}*\n\n`;

            if (highlights.length > 0) {
                // <em> va <b> teglarini HTML underline ga aylantirish
                const formattedHighlights = highlights.map(h =>
                    h.replace(/<em>(.*?)<\/em>/g, '<u>$1</u>').replace(/<b>(.*?)<\/b>/g, '<u>$1</u>')
                );
                message += formattedHighlights.join('...\n\n') + '...';
            } else {
                // Agar highlight bo'lmasa, kontentning birinchi 200 belgisini olish va <em>/<b> ni underline ga aylantirish
                let content = source.content.substring(0, 200)
                    .replace(/<em>(.*?)<\/em>/g, '<u>$1</u>')
                    .replace(/<b>(.*?)<\/b>/g, '<u>$1</u>');
                message += content + '...';
            }

            bot.sendMessage(chatId, message, { parse_mode: 'HTML' });
        }

    } catch (error) {
        console.error('Qidiruvda xatolik:', error);
        bot.sendMessage(chatId, 'Qidiruv jarayonida xatolik yuz berdi. Iltimos, keyinroq urunib ko\'ring.');
    }
}

module.exports = {
    handleSearch
};
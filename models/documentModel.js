const client = require('../config/opensearch');

// OpenSearch indeksini yaratish
async function createIndex() {
    try {
        const indexExists = await client.indices.exists({ index: 'documents' });

        if (!indexExists.body) {
            await client.indices.create({
                index: 'documents',
                body: {
                    settings: {
                        analysis: {
                            analyzer: {
                                custom_analyzer: {
                                    tokenizer: 'standard',
                                    filter: ['lowercase', 'russian_stop', 'english_stop', 'synonym_filter']
                                }
                            },
                            filter: {
                                russian_stop: {
                                    type: 'stop',
                                    stopwords: '_russian_'
                                },
                                english_stop: {
                                    type: 'stop',
                                    stopwords: '_english_'
                                },
                                synonym_filter: {
                                    type: 'synonym_graph',
                                    synonyms: [
                                        "док, документация => документ",
                                        "руководство, мануал => инструкция",
                                        "пример, образец => шаблон"
                                    ]
                                }
                            }
                        }
                    },
                    mappings: {
                        properties: {
                            title: { type: 'text', analyzer: 'custom_analyzer' },
                            filename: { type: 'keyword' },
                            content: {
                                type: 'text',
                                analyzer: 'custom_analyzer',
                                term_vector: 'with_positions_offsets'
                            },
                            filepath: { type: 'keyword' },
                            uploaded_at: { type: 'date' }
                        }
                    }
                }
            });
            console.log('OpenSearch indeksi yaratildi');
        }
    } catch (error) {
        console.error('Indeks yaratishda xatolik:', error);
    }
}

async function indexDocument(document) {
    try {
        await client.index({
            index: 'documents',
            body: document,
            refresh: true
        });
    } catch (error) {
        console.error('Hujjatni indekslashda xatolik:', error);
        throw error;
    }
}

module.exports = {
    createIndex,
    indexDocument
};
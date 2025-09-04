const { Client } = require('@opensearch-project/opensearch');

const client = new Client({
    node: process.env.OPENSEARCH_URL || 'http://localhost:9200'
});

module.exports = client;
'use strict';

const pool = require('../db');

module.exports = (server) => {

    // Hämta alla viner
    server.route({
        method: 'GET',
        path: '/wines',
        handler: async (request, h) => {
            try {
                const result = await pool.query('SELECT * FROM wines');
                return result.rows;
            } catch (error) {
                return h.response('Något gick fel: ' + error.message).code(500);
            }
        }
    });

};
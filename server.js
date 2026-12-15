'use strict';

const Hapi = require('@hapi/hapi');
const pool = require('./db');

const init = async () => {
    const server = Hapi.server({
        port: 5000,
        host: '0.0.0.0',
        routes: {
            cors: {
                origin: ['http://localhost:5173', 'https://johannahannahoj.github.io'],
            },
        },
    });

    server.route({
        method: 'GET',
        path: '/',
        handler: () => {
            return {
                message: 'Välkommen till Jojos och Doddos vinkällare!'
            };
        }
    });

    // Testa databasanslutningen
    pool.query('SELECT 1')
    .then(() => {
        console.log('Connected to PostgreSQL');
    })
    .catch((error) => {
        console.error('Error connecting to PostgreSQL:', error.message);
        process.exit(1);
    });

    // inkludera routes
    require('./routes/wines.route')(server);

    await server.start();
    console.log('Server running on %s', server.info.uri);
};

process.on('unhandledRejection', (err) => {
    console.log(err);
    process.exit(1);
});

init();
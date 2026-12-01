'use strict';

const winesController = require('../controllers/wines.controller');

module.exports = (server) => {

    // Hämta alla viner
    server.route({
        method: 'GET',
        path: '/wines',
        handler: winesController.getAllWines
        
    });

    // route för att lägga till vin
    server.route({
        method: 'POST',
        path: '/wines',
        handler: winesController.addWine
    });

    // Hämta ett vin
    server.route({
        method: 'GET',
        path: '/wines/{id}',
        handler: winesController.getWineById
    });

    // Uppdatera ett befintligt vin
    server.route({
        method: 'PUT',
        path: '/wines/{id}',
        handler: winesController.updateWine
    });

    // Ta bort ett vin
    server.route({
        method: 'DELETE',
        path: '/wines/{id}',
        handler: winesController.deleteWine
    });
};
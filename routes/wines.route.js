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

    // route för att lägga till vin
    server.route({
        method: 'POST',
        path: '/wines',
        handler: async (request, h) => {
            try {
                const { name, rating, quantity = 0, storage, url, favorite = false } = request.payload;

                // Kontrollera att obligatoriska uppgifter finns
                if (!name || !storage) {
                    return h.response({ message: 'Ange vinets namn och om du vill lagra eller dricka upp det.' }).code(400);
                }

                // Kontrollera betyget
                if (rating != null && (!Number.isInteger(rating) || rating < 1 || rating > 10)) {
                    return h.response({ message: 'Betyget måste vara mellan 1 och 10.' }).code(400);
                }

                // Kontrollera antal flaskor
                if (!Number.isInteger(quantity) || quantity < 0) {
                    return h.response({ message: 'Antalet flaskor måste vara 0 eller fler.' }).code(400);
                }

                if (!['Lagra', 'Drick', 'Spelar ingen roll'].includes(storage)) {
                    return h.response({ message: 'Ange ett giltigt lagringsalternativ.' }).code(400);
                }

                // Kontrollera om vinet redan finns
                const existingWine = await pool.query(
                    'SELECT * FROM wines WHERE LOWER(name) = LOWER($1)',
                    [name.trim()]
                );

                if (existingWine.rows.length > 0) {
                    return h.response({ message: 'Vinet finns redan i vinkällaren. Var god att uppdatera antalet flaskor.' }).code(409);
                }

                // Lägg till vinet i databasen
                const result = await pool.query(
                    `INSERT INTO wines (name, rating, quantity, storage, url, favorite)
                    VALUES ($1, $2, $3, $4, $5, $6)
                    RETURNING *`,
                    [name.trim(), rating ?? null, quantity, storage, url ?? null, favorite]
                );

                return h.response(result.rows[0]).code(201);

            } catch (error) {
                return h.response('Något gick fel: ' + error.message).code(500);
            }
        }
    });

    // Hämta ett vin
    server.route({
        method: 'GET',
        path: '/wines/{id}',
        handler: async (request, h) => {
            try {
                const result = await pool.query('SELECT * FROM wines WHERE id = $1', [request.params.id]);

                if (result.rows.length === 0) {
                    return h.response({ message: 'Vinet hittades inte' }).code(404);
                }

                return result.rows[0];

            } catch (error) {
                return h.response('Något gick fel: ' + error.message).code(500);
            }
        }
    });

    // Uppdatera ett befintligt vin
    server.route({
        method: 'PUT',
        path: '/wines/{id}',
        handler: async (request, h) => {
            try {
                const { name, rating, quantity, storage, url, favorite = false } = request.payload;

                // Kontrollera att obligatoriska uppgifter finns
                if (!name || !storage || quantity === undefined) {
                    return h.response({ message: 'Ange vinets namn, antal flaskor och lagringsalternativ.' }).code(400);
                }

                // Kontrollera att det finns ett korrekt betyg
                if (rating != null && (!Number.isInteger(rating) || rating < 1 || rating > 10)) {
                    return h.response({ message: 'Betyget måste vara mellan 1 och 10.' }).code(400);
                }

                // Kontrollera antal flaskor
                if (!Number.isInteger(quantity) || quantity < 0) {
                    return h.response({ message: 'Antalet flaskor måste vara 0 eller fler.' }).code(400);
                }

                if (!['Lagra', 'Drick', 'Spelar ingen roll'].includes(storage)) {
                    return h.response({ message: 'Ange ett giltigt lagringsalternativ.' }).code(400);
                }

                // Kontrollera om vinet finns
                const existingWine = await pool.query('SELECT * FROM wines WHERE id = $1', [request.params.id]);
                if (existingWine.rows.length === 0) {
                    return h.response({ message: 'Vinet hittades inte.' }).code(404);
                }

                // Uppdatera vinet i databasen
                const result = await pool.query(
                    `UPDATE wines SET name = $1, rating = $2, quantity = $3, storage = $4, url = $5, favorite = $6 WHERE id = $7 RETURNING *`,
                    [name.trim(), rating ?? null, quantity, storage, url ?? null, favorite, request.params.id]
                );

                return result.rows[0];

            } catch (error) {
                return h.response('Något gick fel: ' + error.message).code(500);
            }
        }
    });

    // Ta bort ett vin
    server.route({
        method: 'DELETE',
        path: '/wines/{id}',
        handler: async (request, h) => {
            try {
                const result = await pool.query(
                    'DELETE FROM wines WHERE id = $1 RETURNING *',
                    [request.params.id]
                );

                if (result.rows.length === 0) {
                    return h.response({ message: 'Vinet hittades inte' }).code(404);
                }

                return {
                    message: 'Vinet har tagits bort från listan.',
                    deletedWine: result.rows[0]
                };

            } catch (error) {
                return h.response('Något gick fel: ' + error.message).code(500);
            }
        }
    });
};
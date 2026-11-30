# Laboration 2.2,  REST-webbtjänst med backend-ramverk
Det här är en del av kursen Fullstackutveckling med ramverk som ges vid Mittuniversitetets webbutvecklingsprogram.

Syftet med laborationen är att skapa en REST-baserad webbtjänst med CRUD-funktionalitet (Create, Read, Update och Delete) för att hantera en vinsamling. 

Webbtjänsten är byggd med backend-ramverket Hapi.js och använder PostgreSQL som databasserver.

## Skapa databas
Projektet använder PostgreSQL som databasserver.

Skapa en databas med namnet winecellar och en användare med namnet wineapp. Skapa därefter tabellen wines med följande SQL:

```bash
CREATE TABLE wines (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    rating SMALLINT CHECK (rating BETWEEN 1 AND 10),
    quantity INTEGER NOT NULL DEFAULT 0 CHECK (quantity >= 0),
    storage TEXT NOT NULL CHECK (storage IN ('Lagra', 'Drick', 'Spelar ingen roll')),
    url TEXT,
    favorite BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

Konfigurera databasanslutningen genom att skapa en .env-fil i projektets rotkatalog. Se .env.sample för aktuella miljövariabler.


## Installation
Klona projektet och installera beroenden:

```bash
npm install
```

Starta utvecklingsservern:

```bash
npm run dev
```
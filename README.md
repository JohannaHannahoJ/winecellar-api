# Laboration 2.2,  REST-webbtjänst med backend-ramverk
Det här är en del av kursen Fullstackutveckling med ramverk som ges vid Mittuniversitetets webbutvecklingsprogram.

Syftet med laborationen är att skapa en REST-baserad webbtjänst med CRUD-funktionalitet (Create, Read, Update och Delete) för att hantera en vinsamling. 

Webbtjänsten är byggd med backend-ramverket Hapi.js och använder PostgreSQL som databasserver.

API:et är publicerat på Render och kan nås via följande adress: https://winecellar-api-h6r9.onrender.com/wines

## Skapa databas
Projektet använder PostgreSQL som databasserver.

**Basrelationer:**

**Wines** (Id (PK), Name, Rating, Quantity, Storage, Url, Favorite, CreatedAt)

Skapa en databas med namnet winecellar och en användare med namnet wineapp. Skapa därefter tabellen wines med följande SQL:

```sql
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

## API Endpoints
Så här når du API:ets endpoints:

### Wines
| Metod | Ändpunkt            | Beskrivning                                        |
|-------|-------------------- |----------------------------------------------------|
| GET   | /wines              | Hämtar alla viner                                  |
| GET   | /wines/{id}         | Hämtar ett vin via ID                              |
| POST  | /wines              | Lägger till ett nytt vin                           |
| PUT   | /wines/{id}         | Uppdaterar ett befintligt vin                      |
| DELETE| /wines/{id}         | Raderar ett vin                                    |

Exempel på JSON vid GET:

```json
{
    "id": 1,
    "name": "Batasiolo Barolo Riserva 2016",
    "rating": 7,
    "quantity": 5,
    "storage": "Lagra",
    "url": "https://www.systembolaget.se/produkt/vin/batasiolo-9462101/",
    "created_at": "2026-11-30T12:42:24.208Z",
    "favorite": false
}
```

Exempel på JSON vid POST:

```json
{
  "name": "Dolcetto d'Alba Coste & Fossati Organic",
  "rating": 6,
  "quantity": 0,
  "storage": "Drick",
  "url": "https://www.systembolaget.se/produkt/vin/dolcetto-d-alba-coste-fossati-organic-9308601/",
  "favorite": false
}
```
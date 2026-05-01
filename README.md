# Mask Stock – Backend

REST API egészségügyi intézmények maszkrendelésének kezeléséhez. Kezeli a felhasználókat, kórházakat, rendeléseket és a raktárkészletet, és a Billingo API-n keresztül számlákat generál.

> **Eredeti verzió:** az alkalmazás 2021 júniusában készült (utolsó commit: 2021. június 18.). A repository jelenlegi állapota az eredeti kódot tartalmazza kiegészítésekkel és javításokkal – ezek részletezése a [Javítások és kiegészítések](#javítások-és-kiegészítések-az-eredeti-kódhoz-képest) szekcióban található.

---

## Funkciók

- Felhasználói regisztráció és bejelentkezés (bcrypt jelszóhash, UUID session tokenek)
- Kórházkatalógus kezelése – magyar és EU-s intézmények
- Maszkrendelés leadása: készletcsökkentés és Billingo-számla automatikus létrehozása
- ÁFA-szabályok kezelése: HU vs. EU-s rendelések eltérő Billingo termékkel számlázva
- Rendelési előzmények lekérése felhasználónként
- Billingo dokumentum-URL generálása számla letöltéshez

---

## Technológiák

| Csomag | Verzió |
|--------|--------|
| Node.js | v16+ |
| Express | 4 |
| Mongoose | 9 |
| MongoDB | Atlas (felhő) |
| bcrypt | 5 |
| uuid | 8 |
| dotenv | 17 |
| @codingsans/billingo-client | 1.3 |
| nodemon | 2 |

---

## Előfeltételek

- Node.js (ajánlott: v16–v22)
- MongoDB Atlas kapcsolati string (vagy helyi MongoDB)
- Billingo fiók és API kulcs (számlázáshoz)

---

## Telepítés és indítás

```bash
# Függőségek telepítése
npm install

# Fejlesztői szerver indítása (nodemon, hot-reload)
npm run dev
```

Az API a **http://localhost:5000** címen érhető el.

### Adatbázis feltöltése (opcionális)

```bash
node seed.js
```

A seed szkript:
- törli és újra létrehozza a kórházkatalógust (10 kórház: HU, DE, LV, SE)
- minden kórházhoz Billingo partnert hoz létre
- inicializálja a készlet-dokumentumot (10 000 egység)

---

## Környezeti változók

Hozz létre egy `.env` fájlt a projekt gyökerében (minta: `.env.example`):

```env
PORT=5000
MONGODB_URI=""
BILLINGO_API_KEY=""
BILLINGO_BLOCK_ID=""
BILLINGO_PRODUCT_HU=""
BILLINGO_PRODUCT_EU=""
```

| Változó | Leírás |
|---------|--------|
| `PORT` | Express szerver portja (alapértelmezett: 5000) |
| `MONGODB_URI` | MongoDB Atlas kapcsolati string |
| `BILLINGO_API_KEY` | Billingo API hitelesítő kulcs |
| `BILLINGO_BLOCK_ID` | Billingo számlablokk azonosítója |
| `BILLINGO_PRODUCT_HU` | Billingo termékazonosító HU rendelésekhez |
| `BILLINGO_PRODUCT_EU` | Billingo termékazonosító EU rendelésekhez |

---

## Projektstruktúra

```
backend/
├── server.js          # Express alkalmazás, middleware, útvonalak, Mongoose kapcsolat
├── seed.js            # Adatbázis inicializáló szkript
├── routes/            # Express routerek (HTTP metódus → controller)
├── controllers/       # HTTP réteg: req/res kezelés, controller logika
├── services/          # Üzleti logika és Mongoose lekérdezések
└── models/            # Mongoose sémák és modellek
```

**Rétegek:** `routes → controllers → services → models` (szigorú 3-rétegű architektúra)

---

## API végpontok

| Metódus | Útvonal | Leírás |
|---------|---------|--------|
| POST | `/registration` | Felhasználó regisztráció |
| POST | `/login` | Bejelentkezés, session token generálás |
| GET | `/users` | Felhasználók listája |
| POST | `/users` | Új felhasználó létrehozása |
| POST | `/users/update` | Kórház hozzáadása felhasználóhoz |
| GET | `/hospitals` | Kórházkatalógus |
| POST | `/hospitals` | Új kórház felvétele |
| GET | `/orders` | Rendelések listája |
| POST | `/orders` | Rendelés leadása (készletcsökkentés + Billingo számla) |
| GET | `/stock` | Aktuális készletmennyiség |
| GET | `/sessions` | Session ellenőrzése |
| POST | `/sessions` | Session törlése (kijelentkezés) |
| POST | `/urls` | Billingo dokumentum-URL lekérése számla letöltéshez |

---

## Adatmodellek

- **User** – `userName`, `password` (bcrypt hash), `hospitals` (Hospital ref-ek tömbje)
- **Hospital** – `name`, `address` (`{country_code, address, city, post_code}`), `partner_id` (Billingo)
- **Order** – `userName`, `hospitalPartnerId`, `quantity`, `date`, `invoiceId`
- **Session** – `sessionId` (UUID v4), `userId`
- **Stock** – `quantity` (egydokumentumos kollekció, fix `_id: "60ca721235421806f030da97"`)

---

## Javítások és kiegészítések az eredeti kódhoz képest

### 1. Titkos adatok kiemelése környezeti változókba (`server.js`, `controllers/OrderController.js`)

**Probléma:** Az eredeti kódban a MongoDB kapcsolati string, a Billingo API kulcs és a termékazonosítók hardkódolva szerepeltek a forráskódban – ez biztonsági kockázatot jelent és lehetetlenné teszi a verziókövethető konfigurációkezelést.

**Megoldás:** A `dotenv` csomag hozzáadva, és az összes érzékeny adat `.env` fájlba került:
- `MONGODB_URI` – MongoDB kapcsolati string
- `BILLINGO_API_KEY` – Billingo hitelesítő kulcs
- `BILLINGO_BLOCK_ID`, `BILLINGO_PRODUCT_HU`, `BILLINGO_PRODUCT_EU` – számlázási azonosítók

---

### 2. Mongoose frissítése v5 → v9 (`package.json`)

**Probléma:** A `mongoose@5` elavult verziója nem kompatibilis a Node.js 18+ verziókkal, és deprecated API-kat tartalmaz.

**Megoldás:** Mongoose frissítve `^9.6.1`-re. Az ezzel járó egyéb változások:
- A `mongoose.connect()` hívásból eltávolítva az elavult `{ useNewUrlParser: true, useUnifiedTopology: true }` opciók (v6 óta nem szükségesek).
- `Session.findOneAndRemove()` lecserélve `Session.findOneAndDelete()`-re (`SessionService.js`) – a `findOneAndRemove` Mongoose v8-ban lett eltávolítva.

---

### 3. `/urls` végpont hibakezelése (`server.js`)

**Probléma:** Az eredeti `/urls` végpont nem tartalmazott hibakezelést – ha a Billingo API hívás meghiúsult, a szerver kezeletlenül dobta a hibát.

**Megoldás:** A végpont `try/catch` blokkba csomagolva; hiba esetén `500` státuszkóddal és a hibaadattal tér vissza.

---

### 4. Rendelési hiba-response javítása (`controllers/OrderController.js`)

**Probléma:** Az eredeti kódban mentési hiba esetén a response szövege `"There are no orders"` volt – ez félrevezető, mivel a hiba nem a lekéréskor, hanem a mentéskor keletkezett.

**Megoldás:** A hibaüzenet `'Order could not be saved'`-re javítva.

---

### 5. Billingo hiba-response részletezése (`controllers/OrderController.js`)

**Probléma:** Billingo-hiba esetén az eredeti kód csak `{ error: error }`-t küldött vissza, ami nem tartalmazta a Billingo API által visszaküldött részletes hibaadatot.

**Megoldás:** A hiba-response mostantól `{ message: error.message, billingoError: error.response?.data }` formátumú, így a frontend pontosan látja, mi ment rosszul a Billingónál.

---

### 6. Dátumszámítás mellékhatása javítva (`controllers/OrderController.js`)

**Probléma:** Az eredeti kódban a számlafizetési határidő (`dueDate`) számítása `date.setDate(date.getDate() + 15)` hívással mutálta az eredeti `date` változót – ez potenciális hibaforrás volt, ha a változót máshol is használják.

**Megoldás:** Az új kód nem módosítja az eredeti értéket: `new Date(new Date(req.body.date).setDate(date.getDate() + 15))`.

---

### 7. Debug loggolás eltávolítása

**Probléma:** A fejlesztés során több helyen `console.log()` hívások maradtak a kódban, amelyek éles környezetben felesleges zajt okoznak a logokban.

**Megoldás:** Az alábbi helyeken eltávolítva a debug `console.log()` hívások:

| Fájl | Eltávolított log |
|------|-----------------|
| `controllers/HospitalController.js` | `console.log(hospitals)` |
| `controllers/SessionController.js` | `console.log(sessionExist)`, `console.log(deletedSession)` |
| `controllers/OrderController.js` | `console.log(orders)` |
| `services/HospitalService.js` | `console.log(hospital)` |
| `services/SessionService.js` | `console.log(sessionId)`, `console.log(response)` |

---

### 8. `console.log` → `console.error` hibakezelésnél

**Probléma:** Az eredeti kódban a `catch` ágak `console.log()`-gal naplózták a hibákat – ez nem különbözteti meg a normál logokat a hibáktól, és eszközök (pl. log aggregátorok) sem kezelik eltérően.

**Megoldás:** Minden `catch` ágban `console.log()` → `console.error()`-ra cserélve (`LoginController.js`, `UserService.js`, `OrderService.js`, `HospitalService.js`, `StockService.js`).

---

### 9. StockService hibakiírás javítása (`services/StockService.js`)

**Probléma:** A `StockService` catch ágaiban a hibaüzenet `"hospitals"` szövegre hivatkozott – copy-paste hiba.

**Megoldás:** A hibakiírások javítva, hogy a `stock` kontextusra utaljanak.

---

### 10. Adatbázis inicializáló szkript (`seed.js`)

**Probléma:** Az alkalmazáshoz nem volt mellékelt adatfeltöltési eszköz – a kórházkatalógust és a Billingo partnereket manuálisan kellett létrehozni.

**Megoldás:** `seed.js` hozzáadva, amely:
- Billingo partnereket hoz létre a Billingo API-n keresztül
- A kapott `partner_id`-kat eltárolja a MongoDB-ben
- Inicializálja a készletdokumentumot a fix `_id`-val és 10 000 egységgel

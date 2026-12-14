# JD Sports Finder

**Eksamensprojekt i mobiludvikling · 4. semester**

En React Native-app (Expo) der viser alle JD Sports-butikker i Danmark på et
interaktivt kort og i en liste. Vælg en butik for at se adresse, åbningstider
og få en rutevejledning.

## Data

Appen bruger **rigtige adresser**, hentet fra JD Sports' egen butiksfinder
(`jdsports.dk/store-locator/all-stores/`) den 14-12-2026. Der er på
nuværende tidspunkt **3 fysiske JD Sports-butikker i Danmark**:

| Butik | Adresse |
| --- | --- |
| JD Sports Aarhus | Bruuns Galleri, M.P. Bruuns Gade 25, 8000 Aarhus |
| JD Sports Field's | Field's Shopping Center, Arne Jacobsens Allé 12, 2300 København S |
| JD Sports Strøget | Frederiksberggade 1, 1459 København K |

Koordinaterne til kortet er geokodet ud fra adresserne via OpenStreetMaps
gratis Nominatim-API, ikke indtastet i hånden.

**Ingen backend:** Butiksdata ændrer sig sjældent (en ny butik åbner måske
én gang om året), og der er ingen brugerindsendt data som i et typisk
eksamensprojekt med en formular. Derfor er data bundlet direkte i appen
([src/data/stores.js](src/data/stores.js)) i stedet for hentet fra en
database som Supabase — et bevidst og nemt forklarligt arkitekturvalg.

## Sådan er appen bygget

- **Expo (SDK 58)** + **React Native** som platform
- **React Navigation** (`@react-navigation/bottom-tabs` + `native-stack`):
  to faner, "Kort" og "Liste", der hver har sin egen stack, så
  "Butiksdetaljer" får sin egen header og tilbage-knap uanset hvilken fane
  man navigerede fra
- **react-native-maps** til selve kortet med pins (markører). Virker direkte
  i Expo Go uden ekstra opsætning eller API-nøgle (det kræves kun hvis man
  skal udgive appen i App Store/Google Play)

| Placering | Indhold |
| --- | --- |
| [src/data/stores.js](src/data/stores.js) | De tre butikkers adresser, koordinater og åbningstider |
| [src/screens](src/screens) | Kort-, liste- og detaljeskærm |
| [src/components](src/components) | Genbrugeligt butikskort til listen |
| [src/navigation/AppNavigator.js](src/navigation/AppNavigator.js) | Faner og stacks |

## Kom i gang

Du skal bruge [Node.js](https://nodejs.org/) og en iPhone/Android-telefon med
appen **Expo Go** installeret (understøtter Expo SDK 58).

```bash
git clone https://github.com/Aden0020/jd-sports-finder.git
cd jd-sports-finder
npm install
npx expo start
```

Scan QR-koden i terminalen med Kamera-appen på iPhone, eller med
QR-scanneren inde i Expo Go på Android. Appen åbner direkte på telefonen —
ingen simulator eller Xcode/Android Studio nødvendig.

### Afprøv appen

1. Fanen **Kort** viser Danmarkskortet med en pin for hver butik
2. Tryk på en pin → tryk "Tryk for detaljer" i boblen
3. Detaljesiden viser adresse, åbningstider og evt. telefonnummer
4. Tryk **"Vis rutevejledning"** → åbner Google Maps med ruten til butikken
5. Skift til fanen **Liste** for at se alle butikker som en liste i stedet,
   og bekræft at samme detaljeside åbner derfra

## Skærmbilleder

Testet på en fysisk iPhone via Expo Go:

| Kort | Tryk på pin | Butiksdetaljer | Rutevejledning |
| --- | --- | --- | --- |
| ![Kort med pins](docs/screenshots/kort.jpg) | ![Info-boble](docs/screenshots/kort-callout.jpg) | ![Butiksdetaljer](docs/screenshots/butiksdetaljer.jpg) | ![Rutevejledning i Maps](docs/screenshots/rutevejledning.jpg) |

## Hvad jeg har testet

Udviklingsmaskinen her har ikke en fuld Xcode-installation, så appen er ikke
afprøvet i en simulator. I stedet er den verificeret sådan:

- `npx expo install` har valgt SDK 58-kompatible versioner af alle pakker
- `npx expo-doctor` — 20/20 tjek bestået
- Metro-bundleren bygger appen uden fejl for **både iOS og Android**
  (ingen "Unable to resolve"-fejl eller syntaksfejl)
- **Afprøvet på en fysisk iPhone via Expo Go** (skærmbilleder ovenfor):
  kortet viser alle 3 pins, info-boblen navigerer til butiksdetaljer,
  detaljesiden viser korrekt adresse/åbningstider, og "Vis rutevejledning"
  åbner den rigtige rute i Maps

## Git-workflow

Bygget i egne feature-branches, merget ind i `main`: `chore/dependencies` →
`feature/store-data` → `feature/screens` → `feature/navigation` →
`docs/readme` → `chore/gitignore-tooling` → `fix/directions-url` →
`docs/screenshots`.

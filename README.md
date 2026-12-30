# SUSD
SUSD – Sustav za upravljanje sportskim događajima. Timski projekt iz kolegija Projektiranje informacijskih sustava (PIS). Django REST Framework + React + PostgreSQL.


## Modul: Raspored i rezultati

| Datoteka | Opis |
|---|---|
| `raspored.py` | `generiraj_raspored(timovi)` – raspored "svatko sa svakim" (round-robin, metoda kruga). Kod neparnog broja timova jedan tim u svakom kolu pauzira. (FR5) |
| | `izracunaj_tablicu(utakmice)` – tablica poretka: bodovi 3/1/0, gol-razlika, poredak po bodovima pa po gol-razlici. (FR4) |
| `test_raspored.py` | Unit testovi za obje funkcije (NFR1). |

Pokretanje testova:

    python -m unittest

<!-- AUTO-GENERATED: struktura (izvor: mape u repozitoriju) -->
## Struktura repozitorija

| Mapa / datoteka | Sadržaj |
|---|---|
| `raspored.py`, `test_raspored.py` | Logika modula u čistom Pythonu i njeni unit testovi |
| `backend/` | Django projekt (`config/`) i aplikacija `raspored/` s modelima |
| `frontend/` | React + Vite sučelje (kopija repozitorija susd-react) |
| `baza/sports_tournament_postgres.sql` | Timska PostgreSQL shema |
<!-- /AUTO-GENERATED -->

<!-- AUTO-GENERATED: backend (izvor: backend/requirements.txt, backend/manage.py) -->
## Backend: pokretanje

Potrebni su Python 3.12 ili noviji i PostgreSQL s praznom bazom `susd`. Sve naredbe pokreni u mapi `backend`.

    python -m venv .venv
    .\.venv\Scripts\Activate.ps1
    pip install -r requirements.txt
    copy .env.example .env

U `.env` upiši svoje vrijednosti (vidi tablicu ispod), a zatim pokreni:

    python manage.py migrate
    python manage.py createsuperuser
    python manage.py runserver

Administracija je na http://127.0.0.1:8000/admin/.

| Naredba | Opis |
|---|---|
| `python manage.py runserver` | Pokreće razvojni poslužitelj na portu 8000 |
| `python manage.py makemigrations` | Zapisuje promjene iz `models.py` u novu migraciju |
| `python manage.py migrate` | Izvršava migracije nad bazom |
| `python manage.py createsuperuser` | Stvara administratorski račun |
| `python manage.py check` | Provjerava postavke i modele bez pokretanja poslužitelja |
<!-- /AUTO-GENERATED -->

<!-- AUTO-GENERATED: env (izvor: backend/.env.example, backend/config/settings.py) -->
## Varijable okoline (`backend/.env`)

Datoteka `.env` nije na GitHubu. Predložak je `backend/.env.example`.

| Varijabla | Obavezna | Opis | Zadano |
|---|---|---|---|
| `DJANGO_SECRET_KEY` | Da | Djangov tajni ključ. Bez njega se projekt ne pokreće. Ako sadrži znak `$`, vrijednost stavi u jednostruke navodnike. | – |
| `DB_PASSWORD` | Da* | Lozinka korisnika PostgreSQL-a | prazno |
| `DB_NAME` | Ne | Ime baze | `susd` |
| `DB_USER` | Ne | Korisnik baze | `postgres` |
| `DB_HOST` | Ne | Adresa poslužitelja baze | `localhost` |
| `DB_PORT` | Ne | Port poslužitelja baze | `5432` |

\* U kodu je zadana prazna vrijednost, ali PostgreSQL koji traži lozinku tada odbija vezu (`fe_sendauth: no password supplied`).
<!-- /AUTO-GENERATED -->

<!-- AUTO-GENERATED: modeli (izvor: backend/raspored/models.py) -->
## Modeli aplikacije `raspored`

| Model | Polja | Pravila |
|---|---|---|
| `Team` | `name` (do 100 znakova), `sport` (do 50) | – |
| `Tournament` | `name` (do 150) | – |
| `Event` | `tournament` → Tournament, `name` (do 150), `date`, `location` (do 150, nije obavezno) | Brisanje turnira briše i njegove događaje (CASCADE). |
| `Match` | `event` → Event, `referee` → korisnik (nije obavezno), `home_team` i `away_team` → Team, `home_score` i `away_score` (≥ 0, nisu obavezni), `status` | Status je `scheduled`, `in_progress` ili `finished`, a zadano je `scheduled`. Tim ne može igrati sam protiv sebe (`prevent_same_team_match`). Tim koji ima utakmice ne može se obrisati (RESTRICT). Brisanje suca ostavlja utakmicu bez suca (SET_NULL). |

Model `Schedule` (termin utakmice) je u izradi.
<!-- /AUTO-GENERATED -->

<!-- AUTO-GENERATED: api (izvor: backend/config/urls.py) -->
## API

Zasad postoji samo `/admin/`. Krajnje točke za raspored i tablicu poretka još nisu napravljene.
<!-- /AUTO-GENERATED -->

<!-- AUTO-GENERATED: frontend (izvor: frontend/package.json) -->
## Frontend: naredbe

Pokreni ih u mapi `frontend`, nakon `npm install`.

| Naredba | Opis |
|---|---|
| `npm run dev` | Pokreće Vite razvojni poslužitelj (obično na http://localhost:5173) |
| `npm run build` | Gradi produkcijsku verziju u `frontend/dist` |
| `npm run preview` | Lokalno prikazuje izgrađenu verziju |
<!-- /AUTO-GENERATED -->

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
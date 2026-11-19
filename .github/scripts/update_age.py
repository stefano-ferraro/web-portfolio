"""Scrive l'età corrente dentro <span data-age>…</span> nei file HTML indicati.

La data di nascita arriva SOLO dalla variabile d'ambiente BIRTH_DATE
(secret di GitHub, formato YYYY-MM-DD) e non viene mai stampata né salvata.
L'età è calcolata sul fuso orario Europe/Rome.

Uso: python3 update_age.py esame/index.html [altri.html ...]
"""

import os
import re
import sys
from datetime import date, datetime
from zoneinfo import ZoneInfo

PLACEHOLDER = re.compile(r"(<span data-age>)[^<]*(</span>)")


def read_birth_date() -> date:
    raw = os.environ.get("BIRTH_DATE", "").strip()
    if not raw:
        sys.exit("Errore: il secret BIRTH_DATE non è impostato.")
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", raw):
        sys.exit("Errore: BIRTH_DATE deve essere nel formato YYYY-MM-DD.")
    try:
        return date.fromisoformat(raw)
    except ValueError:
        sys.exit("Errore: BIRTH_DATE non è una data valida.")


def age_on(birth: date, today: date) -> int:
    # Chi è nato il 29/2 compie gli anni il 1/3 negli anni non bisestili.
    return today.year - birth.year - ((today.month, today.day) < (birth.month, birth.day))


def main(paths: list[str]) -> None:
    if not paths:
        sys.exit("Uso: update_age.py FILE.html [...]")

    today = datetime.now(ZoneInfo("Europe/Rome")).date()
    age = age_on(read_birth_date(), today)
    if not 0 < age < 120:
        sys.exit("Errore: l'età calcolata non è plausibile, controlla BIRTH_DATE.")

    for path in paths:
        with open(path, encoding="utf-8") as f:
            html = f.read()
        if not PLACEHOLDER.search(html):
            sys.exit(f"Errore: nessun <span data-age></span> in {path}.")
        updated = PLACEHOLDER.sub(rf"\g<1>{age}\g<2>", html)
        if updated != html:
            with open(path, "w", encoding="utf-8") as f:
                f.write(updated)
            print(f"{path}: età aggiornata.")
        else:
            print(f"{path}: nessun cambiamento.")


if __name__ == "__main__":
    main(sys.argv[1:])

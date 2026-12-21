# OTE ČR plugin pro Codex

Verze 0.2.3. Plugin přidává postupy pro čtení, přípravu a vkládání měsíčních výkazů OTE ČR přes přihlášenou relaci Edge a výpočet rezervy dodávky do sítě.

## Instalace

```powershell
codex plugin marketplace add petrkosekmb-commits/ote-cr
codex plugin add ote-cr@ote-local
```

## Použití

- „Načti výkazy OTE pro vybranou výrobnu a spočítej rezervu kategorie 1.“
- „Připrav měsíční výkaz za září podle těchto naměřených hodnot.“
- „Ulož schválený výkaz jako rozpracovaný návrh.“

Finální odeslání se řídí souhlasem pro konkrétní výrobnu, období a hodnoty. Plugin neobsahuje přihlašovací údaje. Vyžaduje dostupné ovládání Edge a přihlášení uživatele na portálu OTE.

## Výpočet bez portálu

```powershell
node plugins/ote-cr/skills/ote-vykazy/scripts/calculate.mjs --actual-production=10000 --actual-export=8500 --forecast-production=2000 --forecast-export=1500 --buffer=200
```

Energii zadejte v kWh. Každý parametr použijte jen jednou. Desetinná čísla lze psát s čárkou i tečkou, například `--threshold=0,8`. Oddělovače tisíců nepoužívejte. Parametry cen a přínosu kategorie jsou upravitelné. Model používá dohodnutou hranici 80 % čisté výroby; aktuální tarif a pravidla je třeba ověřit pro příslušnou výrobnu. Předpoklad přínosu 500 Kč měsíčně není potvrzený tarifní nárok.

Výpočet ověříte příkazem `node --test tests/calculate.test.mjs`. Testy pracují bez přihlášení k portálu. Živé vložení a odeslání výkazu nepokrývají.

## Podpora projektu

Pokud vám projekt pomáhá, můžete podpořit jeho další vývoj a údržbu na [Buy Me a Coffee](https://buymeacoffee.com/kojakcio). Děkuji za podporu.

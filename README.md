# Sledování kožních útvarů

Rozšíření do Medevio pro lékaře, kteří u pacientů opakovaně kontrolují kožní útvary, v této verzi znaménka. Snímky z různých návštěv dá vedle sebe, ukáže vývoj velikosti, kritéria ABCDE a shrnutí zapíše přímo do zdravotního záznamu požadavku.

- Aplikace: https://medevio.vercel.app (vstup přes přístupový kód)
- Ukázka na vymyšlených datech, bez kódu: https://medevio.vercel.app/demo
- Přístupový kód je v e-mailu s odevzdáním.
- ID požadavku je v jeho adrese v Medevio.

## Proč

Když lékař chce zjistit, jestli se znaménko změnilo, musí dnes proklikat staré požadavky, najít správný snímek a velikost dohledat v textu záznamu. Chtěla jsem, aby po otevření požadavku hned viděl historii každého útvaru a dnešní kontrolu zdokumentoval na pár kliknutí. Pro praktické lékaře a dermatology s pravidelnými kontrolami znamének.

## Jak to funguje

Lékař v detailu požadavku klikne na tlačítko rozšíření a otevře se `/patientRequest/{patientRequestId}` (manifest: [`skin-lesion-tracker.json`](skin-lesion-tracker.json)). Aplikace načte snímky ze všech požadavků pacienta a seskupí je podle útvarů: porovnání před a po, časová osa, tabulka ABCDE a graf velikosti.

Při kontrole lékař pořídí snímek útvaru, zadá největší rozměr v mm a zaškrtne ABCDE. „Připravit zápis“ pak ukáže náhled a shrnutí připojí na konec zdravotního záznamu jako novou verzi.

## Kde jsou data

Vlastní databázi aplikace nemá, všechno zůstává v Medevio:

- snímky jsou přílohy požadavku (`MEDICAL_REPORT`, skryté před pacientem),
- údaje o útvaru jsou v popisu přílohy, čitelné i v Medevio: `[Kožní útvar] Névus | Záda vlevo | 6 mm | ABCDE: A, D`,
- shrnutí je blok ve zdravotním záznamu po vzoru Mapy vpichů. Původní text i viditelnost pro pacienta zůstávají.

S Medevio komunikuje jen server, API klíč se do prohlížeče nedostane. Data pacientů se necachují, aplikace běží na Vercelu ve Frankfurtu.

## Rozhodnutí

**Žádná AI.** Aplikace snímky nehodnotí a nestanovuje diagnózu, velikost i ABCDE zadává lékař. Odhad rizika znaménka by z ní udělal zdravotnický prostředek podle MDR.

**Čtení z celé historie, zápis k návštěvě.** Snímky se ukazují ze všech požadavků pacienta, nový snímek a zápis se ukládají k otevřenému požadavku, jiný cíl API nenabízí. U formuláře je vidět kam a u požadavku staršího než 14 dní aplikace upozorní.

**Snímky pořizuje lékař,** aby byly podmínky srovnatelné a měření důvěryhodné. Fotky od pacienta mají jiné světlo, vzdálenost i kvalitu a není jisté, ke kterému útvaru patří. Přílohy bez značky aplikace (fotky od pacienta, dokumenty) proto server vůbec nepošle do prohlížeče.

**Co k sobě patří, určuje lékař.** Snímky se spojují podle názvu a místa v popisu, aplikace podle obrazu nic neodhaduje. Dva různé útvary se stejným názvem i místem by se ale spojily. Řešením by bylo krátké ID útvaru v popisu (`[Kožní útvar #k7f2]`), které vydrží i přejmenování. Vlastní databáze útvarů by umožnila víc, ale data pacienta by opustila Medevio a s nimi přibyl další zpracovatel i nutnost držet dvě úložiště v souladu.

**Souhlas s fotodokumentací.** API pro něj nemá pole, takže ho lékař potvrdí v aplikaci a souhlas se převezme ze zápisu při dřívější návštěvě. Zkoušela jsem ho brát z požadavku k podpisu, ale stav ani štítek „Souhlas s fotodokumentací“ podpis nedokazují (štítek pacient dostane už při založení). Důkazem by byla podepsaná příloha `CONSENT`, to jsem bez pacientského účtu neověřila.

**Přílohy nejdou upravit ani smazat.** Formulář proto hlídá nepravděpodobnou změnu velikosti a okno zápisu upozorní na vybraný, ale neuložený snímek.

**Přístup.** Zadání vystačilo s API klíčem, ale aplikace na veřejné adrese zapisuje do dat kliniky. Zamkla jsem ji proto sdíleným kódem: server po jeho zadání nastaví podepsanou cookie (HttpOnly, Secure, SameSite=Lax) na 12 hodin a ověřuje ji stránka i serverové akce. Po odhlášení se stránka načte znovu, aby data pacienta nešla zobrazit tlačítkem Zpět.

## Omezení

- Kritéria jsou zatím jen ABCDE pro pigmentová znaménka. Obecný název „kožní útvar“ jsem zvolila, aby šlo později přidat další typy bez přejmenování.
- Kód je sdílený, takže v zápisu chybí jméno lékaře.
- Prochází se nejvýš 25 dalších požadavků pacienta s přílohami. Medevio je vrací od nejnovějších, takže u dlouhé historie vypadnou nejstarší snímky (aplikace na to upozorní).
- Jedna klinika podle nastavení serveru (`MEDEVIO_CLINIC_SLUG`).
- V testovací klinice jsou záznam a přílohy v UI zamčené tarifem, zápis přes API ale funguje.

## Další kroky

- Signed Launch: ověřený uživatel a jméno lékaře v zápisu.
- Upřednostnit požadavky se zápisem aplikace (text záznamu je už v seznamu požadavků) a souhlas hledat ve všech.
- Stabilní ID útvaru v popisu přílohy.
- Typ útvaru (znaménko, rána, jizva, ekzém…) s vlastními kritérii. Formulář, zápis i graf by se řídily typem, snímky a porovnání by zůstaly společné.
- Figurína těla pro označení místa kliknutím.
- Souhlas z podepsané přílohy `CONSENT` místo ručního potvrzení.
- Prohlížení z karty pacienta (`PATIENT_RECORD_DETAIL`).

## Spuštění

```bash
cp .env.example .env   # MEDEVIO_API_URL, MEDEVIO_API_KEY, MEDEVIO_CLINIC_SLUG, ACCESS_CODE
npm install
npm run dev            # http://localhost:3000, /demo funguje i bez Medevio
npm test
```

Next.js 16 (App Router, serverové komponenty a akce), React 19, Tailwind 4, Zod a Vitest. Testy hlídají místa, kde by chyba poškodila data: skládání zápisu, převzetí souhlasu a čtení popisu snímku.

| Složka               | Obsah                                  |
| -------------------- | -------------------------------------- |
| `app`                | stránky                                |
| `components`, `ui`   | části obrazovky a základní prvky       |
| `forms`, `hooks`     | formuláře a stav v prohlížeči          |
| `operations`         | načtení a zápis dat na serveru         |
| `lib`                | klient Medevio API a kontrola přístupu |
| `schemas`, `types`   | schémata odpovědí API a typy           |
| `utils`, `constants` | čisté funkce a konstanty               |
| `tests`              | testy                                  |

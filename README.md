# Sledování kožních útvarů

Rozšíření do Medevio pro lékaře, kteří u pacientů opakovaně kontrolují kožní útvary, v této verzi aplikace konkrétně znaménka. Snímky z různých návštěv srovná vedle sebe, ukáže vývoj velikosti, kritéria ABCDE a shrnutí zapíše přímo do zdravotního záznamu požadavku.

- Aplikace: https://medevio.vercel.app (vstup přes přístupový kód)
- Ukázka na vymyšlených datech, bez kódu: https://medevio.vercel.app/demo
- Přístupový kód je v e-mailu s odevzdáním.
- ID požadavku je v jeho adrese v Medevio.

## Proč

Když chce lékař zjistit, jestli se znaménko změnilo, musí dnes proklikat staré požadavky, najít správný snímek a velikost dohledat v textu záznamu. Chtěla jsem, aby po otevření požadavku hned viděl historii každého útvaru a dnešní kontrolu zdokumentoval na pár kliknutí. Pro praktické lékaře a dermatology s pravidelnými kontrolami znamének.

## Jak to funguje

Lékař v detailu požadavku klikne na tlačítko rozšíření a otevře se `/patientRequest/{patientRequestId}` (manifest: [`skin-lesion-tracker.json`](skin-lesion-tracker.json)). Aplikace načte snímky ze všech požadavků pacienta a seskupí je podle útvarů: porovnání před a po, časová osa, tabulka ABCDE a graf velikosti.

Při kontrole lékař pořídí snímek útvaru, zadá největší rozměr v mm a zaškrtne ABCDE. „Připravit zápis“ pak ukáže náhled a shrnutí připojí na konec zdravotního záznamu jako novou verzi.

## Kde jsou data

Vlastní databázi aplikace nemá, všechno zůstává v Medevio:

- snímky jsou přílohy požadavku (`MEDICAL_REPORT`, skryté před pacientem),
- údaje o útvaru jsou v popisu přílohy, čitelné i v Medevio: `[Kožní útvar] Névus | Záda vlevo | 6 mm | ABCDE: A, D`,
- shrnutí je blok ve zdravotním záznamu.

S Medevio komunikuje jen server, API klíč se do prohlížeče nedostane. Data pacientů se necachují, aplikace běží na Vercelu ve Frankfurtu. Snímky stahuje prohlížeč přímo z Medevio, přes Vercel nejdou.

## Rozhodnutí

**Žádná AI.** Aplikace snímky nehodnotí a nestanovuje diagnózu, velikost i ABCDE zadává lékař. Odhad rizika znaménka by z ní udělal zdravotnický prostředek podle MDR.

**Čtení z celé historie, zápis k návštěvě.** Snímky se ukazují ze všech požadavků pacienta, nový snímek a zápis se ukládají k otevřenému požadavku. V API se přílohy i záznam vážou k požadavku, na kartu pacienta zapsat nejde.

**Snímky pořizuje lékař,** aby byly podmínky srovnatelné a měření důvěryhodné. Fotky od pacienta mají jiné světlo, vzdálenost i kvalitu a není jisté, ke kterému útvaru patří. Přílohy bez značky aplikace (fotky od pacienta, dokumenty) proto server vůbec nepošle do prohlížeče.

**Co k sobě patří, určuje lékař.** Snímky se spojují podle názvu a místa v popisu, aplikace podle obrazu nic neodhaduje. Dva různé útvary se stejným názvem i místem by se ale spojily. Řešením by bylo krátké ID útvaru v popisu (`[Kožní útvar #k7f2]`). Vlastní databáze útvarů by umožnila víc, ale data pacienta by opustila Medevio a s nimi přibyl další zpracovatel.

**Souhlas s fotodokumentací.** Lékař ho potvrdí v aplikaci a souhlas se převezme ze zápisu při dřívější návštěvě. Zkoušela jsem ho brát z požadavku k podpisu, ale stav ani štítek „Souhlas s fotodokumentací“ podpis nedokazují (štítek pacient dostane už při založení). Důkazem by byla podepsaná příloha `CONSENT`, to jsem bez pacientského účtu neověřila. Povinný podpis u typu požadavku jsem nepoužila: souhlas se týká jen focení, pacient, který ho odmítne, má mít možnost kontroly i bez něj.

**Přílohy nejdou upravit ani smazat.** Formulář proto hlídá nepravděpodobnou změnu velikosti a okno zápisu upozorní na vybraný, ale neuložený snímek.

**Bez cache.** Každé otevření načte data čerstvě z Medevio (u testovacího pacienta 4 volání, asi 0,6 s). Cache by držela data pacientů mimo Medevio a ukazovala by zastaralý stav, když klinika mezitím přidá přílohu nebo upraví záznam. Odkazy na snímky navíc po 8 hodinách vyprší. Lékař pacienta obvykle otevře jednou za návštěvu, takže by cache ušetřila málo.

**Přístup.** Zadání vystačilo s API klíčem, ale aplikace na veřejné adrese zapisuje do dat kliniky. Zamkla jsem ji proto sdíleným kódem: server po jeho zadání nastaví podepsanou cookie (HttpOnly, Secure, SameSite=Lax) na 12 hodin a ověřuje ji stránka i serverové akce. Po odhlášení se stránka načte znovu, aby data pacienta nešla zobrazit tlačítkem Zpět.

## Omezení

- Kritéria jsou zatím jen ABCDE pro pigmentová znaménka. Obecný název „kožní útvar“ jsem zvolila, aby šlo později přidat další typy útvarů bez přejmenování.
- Přílohy vrací jen detail požadavku, takže aplikace otevírá každý požadavek s přílohou, i bez snímků. Řešením by byl štítek požadavku, viz Postřehy.
- Prochází se nejvýš 25 dalších požadavků pacienta s přílohami, od nejnovějších, aby otevření zůstalo rychlé a nezatěžovalo Medevio (detail je podle dokumentace nejnáročnější volání). U dlouhé historie tak vypadnou nejstarší snímky (aplikace na to upozorní).
- Jedna klinika podle nastavení serveru (`MEDEVIO_CLINIC_SLUG`).
- V testovací klinice jsou záznam a přílohy v UI zamčené tarifem, zápis přes API ale funguje.

## Další kroky

- Signed Launch: ověřený uživatel a jméno lékaře v zápisu.
- Stabilní ID útvaru v popisu přílohy.
- Typ útvaru (znaménko, rána, jizva, ekzém…) s vlastními kritérii. Formulář, zápis i graf by se řídily typem, snímky a porovnání by zůstaly společné.
- Figurína těla pro označení místa kliknutím.
- Souhlas z podepsané přílohy `CONSENT` místo ručního potvrzení.
- Prohlížení (bez zápisu) historie z karty pacienta (`PATIENT_RECORD_DETAIL`).

## Postřehy

- Nové štítky se zakládají přímo u požadavku, ale platí pro celou kliniku. Chybí mi místo, kde je lze vidět a spravovat. Očekávala bych jejich přehled v nastavení.
- Rozšíření si nemůže přes API vytvořit vlastní štítek požadavku (API štítky jen čte a přiřazuje). Štítkem „Kožní útvar“ by přitom aplikace mohla označit požadavky se snímky a příště načítat jen je, aniž by ho každá klinika musela předem ručně zakládat.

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

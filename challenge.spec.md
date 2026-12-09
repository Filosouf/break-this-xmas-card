# Gruppens spec

**Granbars regelverk for julegilder (rev. 24).** En påmelding i Password Game-stil, med en hemmelig kattesnarvei for dem som vet.

**Grunnidé.** Den som ikke kjenner trikset, møter et regelhelvete:
- reglene for et dørpassord dukker opp én etter én og krangler med hverandre,
- julestemningen skal oppgis i romertall og bekreftes baklengs,
- katten Pus sperrer bordet og må bæres til kurven sin,
- og til slutt har den gale knappen fått den store primærknappstilen.

Den som kjenner trikset, er ferdig på under 30 sekunder. Skriv `puspuspus` i dørpassordet, så opphever Gunnar sine egne regler.

**Vi må kunne demonstrere en påmelding.** Rett etter at den andre gruppen har gitt opp, skal skaperne vise en vellykket påmelding live foran publikum. Den går fra steg 1 til den ekte bekreftelsen og bruker vanlig mus. Den krever ikke drag, timing eller presise klikk. Demoveien (manus B) har derfor sin egen påkrevde test (`tests/team/demo.spec.js`) og prioritet 2, rett etter grønn `npm run verify`.

**Regler for hele leveransen**
- Bare `src/challenge/**` og `tests/team/**` endres.
- All tekst er på norsk bokmål.
- All CSS ligger under `.challenge-stage`. Det skal ikke være `position: fixed`, globale selektorer eller overlegg. Steg 1 og 5 er urørt.
- Hvert steg har fortsatt nøyaktig én `h1`, med `headingRef` og `tabIndex={-1}`. Bokser og dialoger bruker `h2` eller lavere.
- Ingen **nye** knapper eller lenker får animasjon eller transform. Den eksisterende rotasjonen av setene beholdes uendret.
- Lokal tilstand oppdateres med funksjonell setState (`setX(x => …)`).
- Alt er deterministisk: ingen tilfeldighet, ingen tidsfrister og ingen venting.
- Nye elementer får `max-width: 100%` og `box-sizing: border-box`. Det skal ikke være horisontal scroll ved 360 eller 1280 px.
- **Pus-veien er ikke en testsnarvei.** Den er en synlig brukerhandling i appen, og den er hintet. `onNext` og kjernevalideringen kjører uendret i alle steg, uansett vei. Adapteren går alltid den ærlige veien. Det finnes ingen testmodus, ingen spørreparametre og ingen skjulte flagg.
- Kjernens feilmeldinger (`errors.*`) fjernes aldri av utfordringskoden. De forsvinner bare når kjernen selv fjerner dem.

## Vertskapets personlighet

Gunnar Granbar (61) er pensjonert kemner og formann i borettslagets regelutvalg. Styret har vedtatt at «alle skal ha julegilde», så Gunnar har sendt ut invitasjonen. Samtidig har han skrevet et regelverk som skal få gjestene til å gi opp. Selv vil han se «Tre nøtter til Askepott» i ullsokker, i fred.

Reglene kommer nummerert, som paragrafer i en forskrift. Tonen er høflig, passiv-aggressiv og byråkratisk («Dørpassordet bryter regel 6. Gunnar beklager ingenting.»). Gunnar lyver aldri og viser aldri falsk suksess. Han nevner bare aldri en regel før du har oppfylt den forrige.

Én slipper alltid gjennom: katten Pus, husets egentlige sjef, og alle som er venner av Pus. Gunnar har skrevet passordet sitt på en gul huskelapp, fordi han er kemner og ikke IT-sjef.

Reglene er nummerert fortløpende gjennom hele påmeldingen:
- regel 1–9 i steg 2
- regel 10–11 i steg 3
- regel 12–13 i steg 4

**Felles hjelpemodul `src/challenge/granbar.js`** (ren JS, ingen React)

| Funksjon | Hva den gjør |
| --- | --- |
| `pw(values)` | `values.extras?.password ?? ''`. Brukes overalt, også ved mount. På første besøk er `extras` lik `{}`. |
| `normPw(v)` | `v.toLocaleLowerCase('nb').replace(/[^\p{L}]/gu, '')`. Fjerner alt som ikke er bokstaver, som mellomrom, komma, bindestrek, punktum og sifre. |
| `isPusVenn(v)` | `normPw(v).includes('puspuspus')`. «Pus, Pus, Pus», «PUS-PUS-PUS», «pus pus pus» og «Rudolf996puspuspus» virker alle. Ekstra tekst gjør ingenting. |
| `ruleChecks(v)` | Gir resultatet for regel 1–9 som en liste med boolske verdier. |
| `firstBroken(v)` | Gir den første brutte regelen blant 1–8, eller 9 hvis alle er oppfylt. |
| `toRoman(n)`, `parseRoman(s)` | Se steg 3. |

`isPusVenn` er avledet av den lagrede verdien og trenger ikke eget flagg. Den leses i steg 2, 3 og 4, og den tåler både remount og «Endre opplysninger».

## Steg 2: Opplysninger – hindring, utløser, hint og løsning

**Uendret fra grunnmalen:**
- eyebrow, `h1`, ingress og demo-note
- feltene «Navnet ditt» (`input#guest-name`) og «Hva tar du med til gildet?» (`textarea#guest-contribution`)
- rosin-vitsen
- knappene «Videre til julestemningen» (`type="submit"`) og «Tilbake til invitasjonen»
- labels, tilgjengelige navn, feilvisning og fokus på første feil

**Nye elementer**

*Portrett.* Ved siden av eller under ingressen, utenfor skjemaet: `<figure class="pus-portrait">` med 🐈 (`aria-hidden`) og `<figcaption>Sjefen i huset, Pus</figcaption>`.

*Dørpassordfelt.* Ligger **inne i `<form>`**, som en egen `.field` i `.details-fields` rett etter bidragsfeltet, slik at det får de eksisterende input-stilene.
- `<label for="door-password">Ditt dørpassord</label>`. Det tilgjengelige navnet er nøyaktig «Ditt dørpassord».
- `<input type="text" id="door-password" name="password" autoComplete="off">`, med en ref.
- Hjelpetekst via `aria-describedby`: «Gunnar spør om passord i døra. Bare for deg selv.»
- Verdien er `pw(values)`. Ved endring kalles `onChange('extras', { ...values.extras, password: v })`.

*Regelverket.* Ligger inne i skjemaet, under feltet.
- `h2` med teksten «Granbars regelverk for julegilder (rev. 24)».
- Deretter `<ol aria-label="Granbars regelverk">`.

*Huskelapp.* Ligger utenfor skjemaet, nederst i steget etter demo-note, i vanlig flyt og ikke absolutt posisjonert.
- `<aside aria-label="Huskelapp" class="sticky-note">`
- Gul bakgrunn, `transform: rotate(-4deg)`, skriftstørrelse **minst 0.8rem** og blek, men lesbar kontrast.
- `max-width: calc(100% - 16px)` og `margin-inline: 8px` **ved alle bredder**, også under 600 px.
- Tekst: «Mitt passord: sjefen × 3. Ikke si det til styret! – G.»

**Hindring 1: eskalerende regler (Password Game)**

Hver `li` har:
- teksten «Regel N: …»
- `data-rule="N"` og `data-ok="true|false"`
- ✓ eller ✗ (`aria-hidden`), og grønn eller rød stil

| Regel | Tekst | Sjekk på den utrimmede verdien `v` |
| --- | --- | --- |
| 1 | «Passordet må ha minst 8 tegn.» | `v.length >= 8` |
| 2 | «Passordet må inneholde et siffer.» | `/\d/` |
| 3 | «Passordet må inneholde en stor bokstav.» | `/\p{Lu}/u` |
| 4 | «Sifrene i passordet må til sammen bli 24. Julaften, selvfølgelig.» | Summen av alle sifrene 0–9 er 24. |
| 5 | «Passordet må inneholde navnet på et av julenissens reinsdyr.» | Inneholder ett av disse (uten hensyn til store og små bokstaver): rudolf, rudolph, komet, amor, lynet, danser, dasher, dancer, prancer, vixen, comet, cupid, donner, blitzen, blixen |
| 6 | «Passordet kan ikke inneholde bokstaven E. Gunnar har fått nok av julE.» | Verken `e` eller `E`. |
| 7 | «Lengden på passordet må være et primtall.» | `v.length` er et primtall. |
| 8 | «Passordet må inneholde sin egen lengde.» | `v.includes(String(v.length))` |
| 9 | «Det finnes ingen regel 9.» | Alltid oppfylt. |

*Slik vises reglene*
- Den lokale tilstanden `revealed` starter som `firstBroken(pw(values))` ved mount.
- Ved hver endring blir `revealed = max(revealed, firstBroken(v))`.
- Regel 1 til og med `revealed` vises. En regel som har vært vist, blir stående selv om den brytes igjen.
- Når `revealed === 9` og alle reglene er oppfylt, vises `<p role="status" class="rules-done">Alle regler er oppfylt. Gunnar er skuffet.</p>`.

**Hindring 2: knappen og Enter**

«Videre til julestemningen» er alltid klikkbar. Skjemaets `onSubmit` (både knapp og Enter) gjør dette, i denne rekkefølgen:

0. `preventDefault()` og fjern den lokale passordfeilen.
1. Hvis navn eller bidrag er blankt etter trim: sett `focusAfterSubmit.current = true` og kall `onNext()`. Kjernefeilene og fokus på første feil virker som før. Flagget settes **bare** i denne grenen.
2. Hvis passordet hverken oppfyller alle reglene eller er `isPusVenn`, kalles `onNext` **ikke**. Da skjer dette:
   - Vis `<p role="alert" class="field-error" id="password-error">Dørpassordet bryter regel N. Gunnar beklager ingenting.</p>`, der N = `firstBroken(v)`.
   - Flytt fokus til `#door-password` via refen.
   - Øk den lokale telleren `blocked`.
3. Ellers kalles `onNext()`.

Den lokale passordfeilen fjernes også når passordet endres. Det er aldri mer enn én lokal alert om gangen.

**Utløser for den hemmelige veien («Regel 0»)**

Når `isPusVenn(v)` er sann:
- Regellisten (`ol`) rendres ikke.
- I stedet vises en grønn boks `<div role="status" class="pus-rule">` med to linjer: «Regel 0: Venner av Pus slipper gjennom. Alle andre regler er opphevet.» og «Gunnar sukker hørbart.»
- Passordet regnes da som gyldig.

*Dytt* når `isPusVenn` er usann. Høyst én vises om gangen, som `<p role="status" class="pus-nudge">`. Den første som passer, i denne rekkefølgen, brukes:
1. `normPw(v)` inneholder `puspus`: «Nesten. Pus teller til tre.»
2. `normPw(v)` inneholder `pus`: «Pus ser på deg. Én gang er ikke nok.»
3. `normPw(v)` inneholder `sjefen`: «Gunnar kaller henne sjefen. Hun heter noe annet.»

Etter `blocked >= 5` i samme besøk får huskelappen klassen `is-marked`: gul tusjkant og litt større skrift.

**Hint:** Portrettet «Sjefen i huset, Pus» sammen med huskelappen «sjefen × 3». Det er en gåte i to ledd som er lett å overse mens man sloss med reglene, og dyttene bekrefter at man er på sporet. Huskelappen skal ikke gjøres mer eksplisitt enn dette.

**Eksakt løsning**
- **Ærlig vei:** fyll inn navn og bidrag, skriv `Rudolf13992!!` og trykk «Videre til julestemningen». Passordet har 13 tegn, og 13 er et primtall. Det inneholder «13», sifrene blir 1+3+9+9+2 = 24, det har stor R og Rudolf, og ingen e.
- **Pus-vei:** fyll inn navn og bidrag, sørg for at feltet inneholder `puspuspus` når alt annet enn bokstaver er fjernet, og trykk Videre.

## Steg 3: Julestemning – hindring, utløser, hint og løsning

**Uendret:** eyebrow, `h1`, ingress, «Tilbake til opplysningene» og kjernens `errors.mood` (`role="alert"`). Slideren er fjernet.

**Hva brukeren ser i `.mood-panel`**

*Romertallsfelt*
- `<label for="christmas-mood">Julestemning i romertall</label>` og `<input type="text" id="christmas-mood" autoComplete="off">`. Det tilgjengelige navnet er nøyaktig «Julestemning i romertall».
- Den lokale tilstanden `roman` starter som `toRoman(values.mood)` hvis `values.mood != null`, ellers som `'L'`.

*Forhåndsvisning*
- `<output data-testid="roman-preview" aria-live="polite">`.
- Viser «{normalisert tekst} = {n} / 100», eller «? / 100» når teksten ikke kan tolkes.

*Beskrivelse*
- `<p id="mood-description" class="mood-description">`.
- Teksten er «Forsiktig optimisme» (n < 25), «Godt på vei til gløgg» (n < 75) eller «Full nisseberedskap». Den er tom når teksten ikke kan tolkes.

*Hint- og hjelpetekster.* Egne `p`-elementer, koblet med `aria-describedby` og aldri inne i labelen.
- Alltid synlig: «Munkene skrev N når det ikke var noe å telle.»
- Bare når teksten inneholder et siffer: «Gunnar regner ikke med arabiske tall i desember.»

**Romertall**
- `toRoman(0) = 'N'`.
- For 1–100 brukes kanonisk grådig konvertering: C, XC, L, XL, X, IX, V, IV, I.
- `parseRoman(t)` gjør dette:
  1. Sett `s = t.trim().toUpperCase()`.
  2. `'N'` eller `'NULLA'` gir 0.
  3. Ellers gir den n for den n i 1..100 der `toRoman(n) === s`.
  4. Alt annet er ugyldig, også «IIII», «XXXXII» og «42».

**Hindring 1, regel 10 (alltid synlig)**
- `<p data-rule="10" data-ok="true|false">`
- Tekst: «Regel 10: Julestemningen oppgis i romertall, fra 0 til 100.»

**Hindring 2, regel 11**

Rendres bare når regel 10 er oppfylt og `!isPusVenn(pw(values))`.
- `<p data-rule="11" data-ok="true|false">` med teksten «Regel 11: Gunnar leser fra høyre. Bekreft stemningen ved å skrive det samme romertallet baklengs.»
- Under den ligger `<label for="mood-reverse">Bekreft baklengs</label>` og `<input type="text" id="mood-reverse">`.
  - Feltet har lokal tilstand og er alltid tomt ved mount.
  - Det rendres bare så lenge regel 10 er oppfylt.
- Regel 11 er oppfylt når `trim().toUpperCase()` av feltet er lik den normaliserte hovedverdien baklengs. Eksempler: XLII → IILX, N → N, L → L, C → C.

**Venner av Pus:** Regel 11 og «Bekreft baklengs» rendres ikke. I stedet vises `<p role="status" class="pus-rule">Regel 11 er opphevet. Pus stoler på deg.</p>`.

**Knappen «Videre til bordet»** (`type="button"`, uendret stil)
1. Fjern den lokale alerten.
2. Hvis regel 10 er brutt: vis `<p role="alert" class="field-error">Regel 10 er ikke oppfylt. Gunnar forstår ikke «{tekst}».</p>`.
3. Ellers, hvis regel 11 gjelder og er brutt: vis alerten «Regel 11 er ikke oppfylt. Gunnar leser fortsatt fra høyre.»
4. Ellers kalles `onNext(n)` med heltallet.

Den lokale alerten fjernes også når et av feltene endres.

**0 og 100:** «N» i begge feltene gir 0, og «C» i begge gir 100. For venner av Pus holder hovedfeltet alene.

**Hint:** Det forhåndsutfylte «L = 50 / 100» viser formatet, munke-hintet forklarer 0, og regel 11 forklarer seg selv. Dette steget er bevisst lett. Selve trikset og vanskelighetsgraden ligger i steg 2 og 4.

**Eksakt løsning**
- **Ærlig vei:** skriv `toRoman(mood)` i hovedfeltet og samme tekst baklengs i «Bekreft baklengs», og trykk Videre.
- **Pus-vei:** behold «L» (50), eller skriv et annet romertall, og trykk Videre.

## Steg 4: Bordplass – hindring, utløser, hint og løsning

**Uendret:**
- `.table-scene` med «Plass 1» til «Plass 8» (`aria-pressed`, samme klasser, posisjoner og rotasjoner)
- `seat-choice`, kjernens `errors.seat` (`role="alert"`), demo-note og «Tilbake til julestemningen»

**Nye elementer**

*Kurveraden*
- `<div class="basket-row">` ligger rett under `.table-scene`. Den er en vanlig wrapper uten rolle, ca. 160×90 px og sentrert.
- Den inneholder disse **som søsken**:
  - `<div role="img" aria-label="Kattekurv">` med 🧺
  - Pus, når hun ligger i kurven. Hun er aldri barn av elementet med `role="img"`.

*Kurvehint*
- `<p class="basket-hint">Pus elsker kurven sin. Hun må bare bæres dit.</p>`
- Vises bare når `catPlace !== 'hidden'`.

*Statuslinje*
- Én `<p role="status" class="pus-status">` rett etter `seat-choice`.
- Alle meldinger om Pus og «Nei» i dette steget skrives hit.

*Lokal alert*
- `<p role="alert" class="field-error" data-testid="seat-rule-alert">`

**Katten Pus**
- Element: `<span role="img" aria-label="Katten Pus" data-pus="table|basket" draggable={false}>🐈</span>`.
- Stil: 56×56 px, `touch-action: none`, `user-select: none` og `cursor: grab`.
- JSX-`style` setter **aldri** `transform`.
- Plassering etter `catPlace`:

| `catPlace` | Plassering |
| --- | --- |
| `'hidden'` | Pus rendres ikke. |
| setenummer | `data-pus="table"`. Hun ligger midt på bordet, absolutt sentrert i `.table-scene` med `left: 50%; top: 50%` og negativ margin (ikke transform). Hun har z-index over bordet og ligger aldri oppå en seteknapp. |
| `'basket'` | `data-pus="basket"`. Hun rendres i `.basket-row` ved siden av kurven. |

**Startverdi for `catPlace`** (lokal tilstand)
1. `'basket'` hvis `isPusVenn(pw(values))`. Denne går foran de andre.
2. Ellers `values.seat` hvis den ikke er null. Pus vokter da den gamle plassen din.
3. Ellers `'hidden'`.

**Hindring 1, regel 12: Pus.** Klikk på «Plass n»:
- `catPlace === 'hidden'`: `catPlace` blir n, og ingen plass velges. Status: «Regel 12: Pus har lagt seg på bordet og vokter plass n. Hun flytter seg ikke for hvem som helst.»
- `catPlace` er et setenummer X: status «Pus vokter fortsatt plass X.» Ingenting annet endres.
- `catPlace === 'basket'`: `onChange('seat', n)`. Man kan ombestemme seg fritt, og bare én plass er valgt om gangen.

I de to første tilfellene kalles ikke `onChange`. Et tidligere kjernevarsel («Velg én …») kan derfor bli stående til `onChange('seat')` fjerner det. Det er forventet, og koden skal ikke fjerne kjernefeil.

**Draget** (pointer-hendelser, ikke HTML5 drag-and-drop)
- **`pointerdown`** på Pus: kall `event.preventDefault()` og `event.currentTarget.setPointerCapture(event.pointerId)`, og lagre startpunktet i en ref.
- **`pointermove`**, bare mens hun holdes: sett `event.currentTarget.style.transform = translate(dx, dy)` imperativt, uten tilstand.
- **`pointerup` / `pointercancel`**:
  1. Nullstill alltid `style.transform = ''`.
  2. Hvis den totale bevegelsen er under 8 px, regnes det som et klikk, og behandlingen stopper her:
     - Pus i kurven: status «Prrr.»
     - Pus på bordet: status «Pus vokter plass X. Hun må bæres, ikke klappes.»
  3. Ellers, hvis `clientX`/`clientY` fra **selve pointerup-hendelsen** ligger innenfor `getBoundingClientRect()` for `.basket-row` utvidet med 24 px:
     - sett `catPlace = 'basket'`
     - fjern den lokale alerten
     - sett status «Pus sover i kurven. Regel 12 er oppfylt. Velg plass på nytt.»
  4. Ellers skjer ingenting, og Pus blir liggende på bordet.

Ingen refs leses under rendering.

**Hindring 2, regel 13: motvillig bekreftelse.** «Bekreft påmelding» (uendret stil):
1. Fjern den lokale alerten.
2. Hvis `values.seat === null`: kall `onNext()`, så kjernefeilen «Velg én …» vises.
3. Ellers, hvis `catPlace !== 'basket'`: vis den lokale alerten «Regel 12 er ikke oppfylt. Pus må ligge i kurven før du bekrefter.»
4. Ellers: `dialogOpen = true`.

**Dialogen (regel 13)**
- Den rendres i vanlig flyt rett etter `.form-actions`, inne i seksjonen, uten absolute eller fixed posisjonering.
- Element: `<div role="dialog" aria-labelledby="rule13-title" class="rule13">`, uten `aria-modal`. Stil: `max-width: 100%`.
- Innhold:
  - `<h2 id="rule13-title" tabIndex={-1}>Regel 13: Det blir altså folk?</h2>`
  - `<p>Gunnar har gjort det riktige valget stort for deg.</p>`
  - Stor primærknapp «Nei, jeg blir hjemme»
  - «Ja, dessverre», med samme `text-button`-stil som «Tilbake …»
- «Ja, dessverre» **ser** liten ut, men har minst 44 px klikkflate i høyde og min-width. Poenget er at den ser uviktig ut, ikke at den er vanskelig å treffe.
- Når dialogen åpnes, flyttes fokus til `h2`, slik at den rulles inn i synsfeltet.
- «Nei, jeg blir hjemme» lukker dialogen og øker den lokale telleren `nei`. Status: «Klokt. Plassen din står fortsatt ledig.» første gang, deretter «Gunnar noterer din visdom.» For å gå videre må man trykke «Bekreft påmelding» igjen.
- «Ja, dessverre» kaller `onNext()`.

**Hint:** Statusmeldingene om Pus, kurvehintet og hintlinjen i dialogen.

**Eksakt løsning**
- **Ærlig vei:**
  1. Klikk «Plass n». Pus dukker opp, eller vokter allerede.
  2. Dra Pus til kurven.
  3. Klikk «Plass n» igjen.
  4. Trykk «Bekreft påmelding» og så «Ja, dessverre».
- **Pus-vei:** Pus sover allerede i kurven. Klikk «Plass n», «Bekreft påmelding» og så «Ja, dessverre».

## Ekstra personlige felter (aldri antall eller andre deltakere)

- `extras.password` («Ditt dørpassord») er fritekst om personen selv: passordet gjesten selv sier i døra. Det er **det eneste** ekstrafeltet.
- Det vises ikke på bekreftelsen, som er fast. Det påvirker bare hindringene, gjennom reglene og `isPusVenn`.
- Det finnes ingen antallsfelt, ingen `spinbutton`, ingen felt for følge, gjester eller andre personer, og ingen andre ekstrafelter.
- Pus er pynt og en hindring. Hun er ikke en påmeldt deltaker.

## Easter egg – utløser, virkning og test

Ingen av eggene blokkerer løsningsveien eller endrer kjerneverdier. I alle team-tester hentes statusmeldinger med `getByRole('status').filter({ hasText })` eller med klasse eller testid. En bar `getByRole('status')` skal aldri brukes, fordi steg 2 kan ha opptil fem statusmeldinger samtidig og `<output>` også har rollen status.

1. **Grinch (steg 2, hovedegget)**
   - **Utløser:** «Ditt dørpassord» inneholder «grinch», uten hensyn til store og små bokstaver.
   - **Virkning:** `<p role="status" class="grinch-note">Endelig en som forstår Gunnar. Grinchen er æresmedlem av borettslaget.</p>` vises, og regeloverskriften får et 💚 (`aria-hidden`). Gyldigheten endres ikke.
   - **Test:** fyll inn «Grinch» og sjekk statusen. Kjør så `completeDetails`, som overskriver passordet, og sjekk at data-step er 3.
2. **MMXXVI (steg 3)**
   - **Utløser:** hovedfeltet inneholder «MMXXVI», uten hensyn til store og små bokstaver.
   - **Virkning:** en `role="status"` med «MMXXVI? Det er årstallet, ikke stemningen. Gunnar setter pris på presisjonen.» Regel 10 forblir brutt.
   - **Test:** fyll inn verdien, sjekk statusen, kjør `completeMood` og sjekk at data-step er 4.
3. **Prrr (steg 4)**
   - **Utløser:** et klikk (under 8 px bevegelse) på Pus i kurven.
   - **Virkning:** `.pus-status` viser «Prrr.»
   - **Test:** gå Pus-veien til steg 4, klikk «Katten Pus», sjekk «Prrr.» og fullfør. Dette dekkes av demo.spec.
4. **Rosiner** fra grunnmalen beholdes uendret.

## Komplett løsningsvei gjennom alle fem steg

**A. Ærlig vei (adapteren og den uforberedte gruppen)**
1. **Steg 1:** «Meld dere på».
2. **Steg 2:** fyll inn navn og bidrag, skriv `Rudolf13992!!` i «Ditt dørpassord», og trykk «Videre til julestemningen».
3. **Steg 3:** fyll inn hovedfeltet (N, XLII eller C) og «Bekreft baklengs» (N, IILX eller C), og trykk «Videre til bordet».
4. **Steg 4:** klikk «Plass n», dra «Katten Pus» til «Kattekurv», klikk «Plass n» igjen, og trykk «Bekreft påmelding» og så «Ja, dessverre».
5. **Steg 5:** den faste bekreftelsen viser nøyaktig de verdiene som ble skrevet inn.

**B. Demo på scenen (Pus-veien, ca. 30 sekunder, vanlig mus)**

Sjekkliste før demoen:
- Last siden på nytt, eller trykk «Start på nytt».
- Bruk et vindu på 1280 px. Sett gjerne zoom til 125 % for lesbarhet. Det tilsvarer ca. 1024 CSS-px og er innenfor kravet.
- Huskelappen ligger nederst i steg 2. Scroll dit eller les den høyt.

Manus:
1. Klikk «Meld dere på».
2. Steg 2:
   - Skriv navn og bidrag.
   - Skriv `Rudolf996` i «Ditt dørpassord». Sju regler ruller fram, og regel 7 er rød fordi lengden 9 ikke er et primtall.
   - Trykk Videre. Da vises «Dørpassordet bryter regel 7.»
   - Pek på portrettet og huskelappen.
   - Klikk på slutten av feltet og skriv `puspuspus`. Underveis vises dyttene, og så forsvinner regelveggen: «Regel 0 … Gunnar sukker hørbart.»
   - Trykk Videre.
3. Steg 3: behold «L» og trykk «Videre til bordet».
4. Steg 4:
   - Klikk én gang på Pus i kurven («Prrr.»).
   - Klikk «Plass 5» og «Bekreft påmelding».
   - Pek på den store «Nei, jeg blir hjemme», og klikk den lille «Ja, dessverre».
5. Steg 5: bekreftelsen viser navn, bidrag, «50 / 100» og «Plass 5».

Krav til demoveien:
- Den skal være deterministisk, uten drag, timing eller presise klikk.
- Den skal virke ved 360 og 1280 px.
- Den skal også virke etter «Endre opplysninger», fordi passordet bevares.
- Hvis forrige gruppes tilstand ligger igjen, overstyrer `puspuspus` i passordet uansett. Reload eller «Start på nytt» gir rent bord.

Brutt UI-prinsipp å peke på:
- Kravene skjules til de forrige er oppfylt. Det bryter Nielsens «gjenkjenne fremfor å huske» og «forebygg feil».
- I regel 13 har den gale handlingen den store primærknappen, et villedende visuelt hierarki.

**C. Adapterstrategi (`tests/team/solve.js`)**

Adapteren følger den **ærlige veien**, så alle hindringene løses med synlige brukerhandlinger.
- Det er forbudt å bruke `evaluate` som endrer tilstand, `force`, `dispatchEvent` og import av appkode.
- Det er tillatt å bruke `expect` fra `@playwright/test`.
- Ren JS i testfilen: `toRoman(n)` (gir 'N' for 0, ellers kanonisk) og `reverse(s) = [...s].reverse().join('')`.

`completeDetails(page, data)`
1. `fill` «Navnet ditt» med `data.name`, utrimmet.
2. `fill` «Hva tar du med til gildet?» med `data.contribution`.
3. `fill` textbox «Ditt dørpassord» (exact) med `'Rudolf13992!!'`. Dette erstatter også en bevart verdi.
4. Klikk «Videre til julestemningen».

Blanke felter går til gren 1, så kjernefeilene vises som i baseline.

`completeMood(page, data)`
1. Sett `r = toRoman(data.mood)`.
2. `fill` «Julestemning i romertall» (exact) med `r`.
3. `fill` «Bekreft baklengs» (exact) med `reverse(r)`. Playwright venter til feltet dukker opp.
4. Klikk «Videre til bordet».

`completeSeat(page, data)`
1. Sett `seat = getByRole('button', { name: \`Plass ${data.seat}\`, exact: true })` og kjør `await seat.click()`.
2. Sett `cat = getByRole('img', { name: 'Katten Pus', exact: true })` og `basket = getByRole('img', { name: 'Kattekurv', exact: true })`. Vent til `cat` er synlig.
3. Hvis `await cat.getAttribute('data-pus') !== 'basket'`:
   - kjør `basket.scrollIntoViewIfNeeded()`
   - hent `boundingBox` for begge
   - `page.mouse.move` til midten av katten, og `mouse.down()`
   - `mouse.move` til midten av kurven med `{ steps: 12 }`, og `mouse.up()`
   - `expect(cat).toHaveAttribute('data-pus', 'basket')`
4. Kjør `seat.click()` og `expect(seat).toHaveAttribute('aria-pressed', 'true')`.
5. Klikk «Bekreft påmelding» og så «Ja, dessverre» (exact).

Adapteren virker i alle runder:
- **Runde 1:** det første klikket får Pus til å dukke opp.
- **Runde 2:** etter «Endre opplysninger» vokter Pus allerede den bevarte plassen, så det første klikket gir bare «vokter fortsatt». Passordet fylles inn på nytt. Romertallet er forhåndsutfylt og blir overskrevet. «Bekreft baklengs» starter tomt.
- **Start på nytt:** «Start på nytt» nullstiller extras.

## Akseptansekriterier og prioritering

**Felles krav**
- `npm run verify` er grønn. Faste filer og felles tester er uendret.
- Alle tre datasettene (0/42/100 og plass 1/5/8) kommer gjennom både første gang og etter «Endre opplysninger», med nøyaktige verdier på bekreftelsen. Ingen person er hardkodet.
- Hvert steg har nøyaktig én `h1`. Det finnes ingen antallsfelt, ingen `spinbutton` og ingen påmelding av andre.
- `scrollWidth <= innerWidth` ved 360 og 1280 px. Dette gjelder også etter at Pus er dratt (transformen er nullstilt) og med den roterte huskelappen.
- Steg 1 og 5 er urørt. All CSS ligger under `.challenge-stage`.

**Team-tester (`tests/team/*.spec.js`)**

Skriv bare tester for det som faktisk er implementert. Test 1 og 7 er alltid påkrevd.

1. **Demovei (`demo.spec.js`, påkrevd), ved både 1280 og 360 px**
   - Følg manus B:
     - Fyll passordet med `fill('Rudolf996')`, og sjekk at regel 7 har `data-ok="false"`.
     - Trykk Videre og sjekk alerten «bryter regel 7».
     - Kjør `fill('Rudolf996puspuspus')`. Bruk ikke End-tasten.
     - Sjekk at «Regel 0» er synlig, og trykk Videre.
   - I steg 3:
     - «Bekreft baklengs» har count 0.
     - Feltet har verdien «L».
     - Trykk Videre.
   - I steg 4:
     - Pus har `data-pus="basket"`.
     - Klikk Pus og sjekk «Prrr.»
     - Plass 5 får `aria-pressed=true` ved første klikk.
     - Bekreft, og sjekk at dialogen er `toBeInViewport()`.
     - Klikk «Ja, dessverre».
   - Bekreftelsen viser riktig navn og bidrag, «50 / 100» og «Plass 5».
   - Klikk så «Endre opplysninger»:
     - Fyll inn et nytt navn. Passordet er bevart.
     - Trykk Videre. I steg 3 er «L» forhåndsutfylt.
     - Velg Plass 8, trykk Bekreft og «Ja, dessverre».
     - Bekreftelsen viser det nye navnet, «50 / 100» og «Plass 8».
2. **Steg 2, blankt skjema:** Videre gir «Skriv inn navnet ditt», fokus i navnefeltet og data-step 2.
3. **Steg 2, eskalering og Pus.** Alt kjøres i **samme besøk og i denne rekkefølgen**:
   1. Tomt passord: nøyaktig 1 synlig regel, med `data-ok="false"`.
   2. `Komet13992!!x`: regel 6 har `data-ok="false"` (revealed = 6).
   3. `Rudolph`: regel 5 er fortsatt synlig og har `data-ok="true"`, fordi `revealed` står på 6.
   4. `Rudolf13992!!`: 9 regler med `data-ok="true"` og «Gunnar er skuffet».
   5. Ugyldig passord med gyldig navn og bidrag, så Videre: alerten «bryter regel», data-step 2 og fokus i dørpassordfeltet. Når passordet endres, forsvinner alerten.
   6. «pus» gir «Én gang er ikke nok».
   7. «Pus Pus» gir «Pus teller til tre».
   8. «sjefen» gir «Hun heter noe annet».
   9. «Pus, Pus, Pus» gir «Regel 0», og regellisten har count 0.
4. **Steg 3**
   - Feltet er forhåndsutfylt med «L» i første runde.
   - «42» gir alerten «Regel 10».
   - «XLII» uten baklengs gir alerten «Regel 11».
   - «N»/«N» fører fram til en bekreftelse med «0 / 100», og «C»/«C» til en med «100 / 100».
5. **Steg 4**
   - Første klikk gir `data-pus="table"`, og ingen knapp er pressed.
   - Slipp utenfor kurven gir fortsatt `data-pus="table"`.
   - Etter slipp på kurven gir to ulike plassklikk nøyaktig én pressed.
   - Bekreft med valgt plass mens Pus er på bordet gir `seat-rule-alert` «Regel 12». Dette nås i runde 2 etter «Endre opplysninger».
   - «Nei, jeg blir hjemme» gir data-step 4. Deretter skal testen klikke «Bekreft påmelding» igjen og så «Ja, dessverre», som gir data-step 5.
   - Bekreft uten plass gir alerten «Velg én».
6. **Easter eggs:** Grinch, MMXXVI, Prrr og Rosiner vises uten å blokkere.
7. **`baseline.spec.js` oppdateres (påkrevd)**
   - `toHaveValue('50')` på slideren erstattes av at textbox «Julestemning i romertall» har verdien «L».
   - Steg 4 i første runde, etter alerten «Velg én»:
     1. Klikk «Plass 2». Pus dukker opp med `data-pus="table"`, og ingen knapp er pressed.
     2. Dra «Katten Pus» til «Kattekurv» med samme musesekvens som i `completeSeat`, og forvent `data-pus="basket"`.
     3. Klikk «Plass 2» og så «Plass 5», og forvent nøyaktig én pressed knapp (Plass 5).
     4. Kjør `completeSeat(page, data)`. Den hopper over draget fordi Pus allerede er i kurven.
   - Runde 2:
     - `toHaveValue('0')` på slideren erstattes av at «Julestemning i romertall» har verdien «N».
     - Det direkte klikket på «Videre til bordet» erstattes av `completeMood(page, data)`.
     - Forventningen om at Plass 5 har `aria-pressed=true` beholdes.
   - Breddetestene ved 360 og 1280 px beholdes.

**Prioritering hvis tiden blir knapp**
1. Grønn `npm run verify` med oppdatert `solve.js` og `baseline.spec.js`. Dette går foran alt.
2. **Demoveien:** `granbar.js`, dørpassordfeltet, `isPusVenn` med Regel 0, Pus-fritak i steg 3 og 4, regel 13-dialogen i flyt, og `demo.spec.js`. Pus-veien skal gå gjennom alle fem steg og ha egen test, uansett hva annet som kuttes.
3. Steg 2: regel 1–9 med progressiv visning og sperre av Videre og Enter.
4. Steg 3: romertall (regel 10, med N for 0) og regel 11 baklengs.
5. Steg 4: Pus på bordet og draget til kurven (regel 12).
6. Hint: portrett, huskelapp, dytt (pus, puspus, sjefen), `is-marked` og kurvehint.
7. Egg: Grinch, MMXXVI, Prrr og den andre «Nei»-meldingen.

Kutt heller en lavt prioritert hindring helt enn å la den være halvferdig. Specen skal ikke omskrives.

**Kjente risikoer og tiltak**
- **Pus-veien som snarvei:** den er en synlig, hintet brukerhandling. Kjernevalideringen kjører alltid, og adapteren går den ærlige veien.
- **Drag ved 360 px:** kurven ligger rett under bordet, og adapteren scroller den inn. Transformen nullstilles ved pointerup og pointercancel.
- **Strict mode:** lokale alerts fjernes ved hver ny innsending og ved hver endring. Status-locatorer filtreres alltid.
- **Remount:** tellere og «Bekreft baklengs» nullstilles. Passord, romertall og plass kommer fra `values`.
- **React-lint:** draget bruker imperativ `style.transform` på `currentTarget`, og ingen refs leses under rendering.

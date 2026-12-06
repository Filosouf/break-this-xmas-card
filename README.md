# Det høyst nødvendige julegildet

En fungerende React-prototype som deltakerne på førjulsverkstedet kan sabotere. Startversjonen har tre visninger: invitasjon, påmeldingsskjema og bekreftelse.

## Kom i gang

Bruk Node.js 22.12 eller nyere i 22-serien, eller en nyere støttet LTS-versjon. Prosjektets Vite-versjon støtter også Node 20.19+. Installer avhengighetene og start utviklingsserveren fra prosjektmappen:

```sh
npm ci
npm run dev
```

Åpne adressen som vises i terminalen. La serveren kjøre mens du arbeider; lagrede endringer vises automatisk i nettleseren.

For testing fra en annen maskin på et lokalt nettverk:

```sh
npm run dev -- --host 0.0.0.0
```

Del Network-adressen fra terminalen. Jobbnettverk og lokale brannmurer kan hindre tilkobling selv på samme wifi, så prøv dette før verkstedet.

## Hvor endrer jeg hva?

| Fil | Ansvar |
| --- | --- |
| `src/App.jsx` | Aktiv visning, navigasjon og opplysninger som deles mellom sidene |
| `src/components/Invitation.jsx` | Invitasjon, praktisk informasjon og kveldens program |
| `src/components/SignupButton.jsx` | Knappen «Meld dere på» og klikkhandlingen |
| `src/components/SignupButton.css` | Eget utseende for påmeldingsknappen |
| `src/components/RegistrationForm.jsx` | Felter, validering og «Bekreft påmelding» |
| `src/components/Confirmation.jsx` | Oppsummering, redigering og ny runde |
| `src/App.css` | Oppsett og styling for sidene |
| `src/index.css` | Grunnstil, farger, typografi og fokusmarkering |
| `index.html` | Sidetittel og norsk språkmerking |

Start gjerne med å endre bare én komponent, og test oppførselen før neste endring. Grunnversjonen har ingen bevisst vanskelige kontroller; de kreative hindringene er verkstedets oppgave.

## Hva lagres?

Dette er en demonstrasjon, uten faktisk påmelding eller e-post. Opplysninger ligger bare i React-tilstand i den åpne siden. Ingen database, lokal lagring eller nettverkskall brukes for innsending.

Sidene er visninger i samme app, uten egne URL-er eller nettleserhistorikk for hvert steg. Bruk knappene i appen for å gå tilbake eller redigere. Ny innlasting starter på invitasjonen og fjerner alle opplysninger. «Start på nytt» gjør det samme uten å laste siden på nytt.

## Sjekk endringene

```sh
npm run lint
npm run build
```

Manuelle kontrollpunkter:

- Invitasjonen vises først. «Meld dere på» åpner skjemaet med standardverdien 1 gjest.
- Tomme navn/bidrag og bare blanktegn avvises med forklaring. Manglende antall, 0, negative tall og desimaltall avvises uten å vise bekreftelsen.
- «Kari», «Pepperkaker» og 3 gjester gir en oppsummering med de samme opplysningene.
- Et delvis utfylt skjema bevares ved retur til invitasjonen. «Endre opplysninger» bevarer også verdiene og lar deg bekrefte dem på nytt.
- «Start på nytt» tømmer tekstfeltene og setter antallet til 1. Ny innlasting tømmer også tidligere opplysninger.
- Hele flyten fungerer med tastatur. Fokus flyttes til den nye overskriften ved sideskifte og er synlig på kontroller.
- Alle tre visninger fungerer ved 360 px bredde uten horisontal rulling.

Prosjektet har ingen egen automatisert testramme. Lint og bygg sjekker kode og produksjonsbygg; kontrollpunktene over sjekker selve brukeropplevelsen.

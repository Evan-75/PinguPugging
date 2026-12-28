# PinguPugging

En mobiltilpasset puggeapp for quiz. Velg et tema og start med standardinnstillingene. Filter og Quizvalg kan endres underveis.

## Lokal oppstart

Installer Node.js, og kjør `npm install` og deretter `npm run dev` i prosjektmappen. Åpne adressen som vises.

## GitHub Pages

Arbeidsflyten i `.github/workflows/pages.yml` bygger og publiserer ved oppdateringer til `main`. Velg GitHub Actions som publiseringskilde under Settings → Pages i GitHub-repoet. Offline-lagring aktiveres i den publiserte versjonen etter første innlasting.

## Nye temaer

Legg temaets data og innstillinger i en egen mappe under `src/themes`. Legg det statiske bildet under `public/themes`. Appen finner automatisk temaer som eksporterer standardverdien fra `theme.ts`.

Et tema beskriver navn, kort beskrivelse, bilde, standard quizretning, tilgjengelige retninger, filtre og kort. Hvert kort har en stabil ID, feltverdier, en liste med felt til fasiten, korte fakta og trivia. Se `src/themes/periodic/theme.ts` og `src/types.ts` for formatet.

Quizretningen bestemmer hvilke felt som vises som ledetråder og svar. Felter som allerede vises der, skjules automatisk i fasiten. For nye kort er målet ti fakta og fem triviaopplysninger.

## Utseende

Felles farger og typografi ligger i `src/styles.css`. Overskriften på quizskjermen styres av regelen `.quiz-header h1`.

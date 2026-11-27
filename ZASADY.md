# Dziesięć zasad — AudioVault A11y

Wymóg bazowy: **WCAG 2.2 poziom AA** (55 z 86 kryteriów), równoważny z ISO/IEC 40500:2025
i z klauzulą 9 normy EN 301 549 V4.1.1 (9.1–9.4 + wymogi zgodności 9.6 + 9.7 preferencje użytkownika).

Każda zasada ma test. Zasada bez testu jest życzeniem.

---

## 1. Semantyka przed ARIA

HTML Living Standard, zero atrybutów ARIA tam, gdzie istnieje natywny element. Jeden `<h1>` na stronę,
hierarchia nagłówków bez przeskoków. `header`, `nav`, `main`, `footer` jako landmarks. Lista jako `<ol>/<ul>`,
cytat jako `<blockquote>`, czas jako `<time>`, media w `<figure>/<figcaption>`. `lang="en"` na `<html>`,
`lang` na fragmentach w innym języku. Żadnego `<div role="button">` — jest `<button>`.

**Test:** Nu HTML Checker 0 errors; ręczny przegląd drzewa dostępności (Accessibility Inspector / AXTree).
Kryteria: 1.3.1, 1.3.2, 2.4.6, 3.1.1, 3.1.2, 4.1.2.

## 2. Monochromia, która nie oszukuje

Wyłącznie czerń `#000` na bieli `#fff`. Kontrast tekstu minimum **7:1** (poziom AAA 1.4.6), elementów
interfejsu i obramowań **3:1** (1.4.11). Kolor nigdy nie jest jedynym nośnikiem informacji — stan
zaznaczenia komunikuje tekst lub pogrubienie, nie barwa bogactwa.

**Test:** axe (reguły color-contrast) 0 naruszeń; pomiar każdej pary kolorów; zrzut w skali szarości.
Kryteria: 1.4.1, 1.4.3, 1.4.6, 1.4.11.

## 3. Klawiatura bez wyjątków

Wszystko osiągalne Tabem, w kolejności logicznej, bez pułapek. Skip link do `<main>` jako pierwszy
element fokusowalny. Widoczny fokus: minimum 2 px, kontrast 3:1, nigdy `outline: none` bez zamiennika.
Zero skrótów jednoklawiszowych. Fokus nigdy nie schowany pod elementem przyklejonym.

**Test:** przejście całej strony wyłącznie klawiaturą; axe (focus-order-semantics, region);
kontrola 2.4.11 przez przewinięcie strony przy fokusie na każdym linku.
Kryteria: 2.1.1, 2.1.2, 2.4.1, 2.4.3, 2.4.7, 2.4.11.

## 4. Rozmiar, odstępy, powiększenie

Tekst bazowy 16 px, interlinia 1.5, maksymalna szerokość akapitu ~70 znaków. Cele dotykowe minimum
**44×44 px** (WCAG wymaga 24, my dajemy zapas). Reflow do 320 px bez poziomego przewijania.
200% zoom bez utraty treści, 400% bez utraty funkcji. Odstępy tekstu z 1.4.12 (line-height 1.5,
paragraph 2em, letter 0.12em, word 0.16em) nie mogą niczego ucinać.

**Test:** widok 320 px, zoom 200% i 400%, bookmarklet text-spacing; axe (target-size).
Kryteria: 1.4.4, 1.4.10, 1.4.12, 2.5.8.

## 5. Formularze, które mówią prawdę

Każde pole z `<label for>`, `autocomplete` zgodnie z 1.3.5, `type` właściwy. Błąd: tekst przy polu,
`aria-invalid="true"`, `aria-describedby` wskazujące komunikat. Podsumowanie błędów z linkami do pól.
Komunikaty statusu przez `role="status"` / `aria-live="polite"`, nigdy jako znikający toast.
Nie każ wpisywać dwa razy tego samego (3.3.7). Zero zagadek obrazkowych i przepisywania kodów (3.3.8).

**Test:** wysłanie pustego formularza i formularza z błędem; odczyt komunikatu przez VoiceOver;
axe (label, autocomplete-valid).
Kryteria: 1.3.5, 3.3.1, 3.3.2, 3.3.3, 3.3.7, 3.3.8, 4.1.3.

## 6. Media z alternatywą, nie z ozdobą

Wideo: napisy (`<track kind="captions">`) plus transkrypt na stronie. Audio-only: alternatywa tekstowa
opisująca treść i kontekst, nie sam tytuł. Zero autoplay — także dla dźwięku w tle. Odtwarzacz natywny,
z kontrolą głośności. Każda animacja dłuższa niż 5 s ma pauzę albo jest wyłączana przez
`prefers-reduced-motion`.

**Test:** odtwarzacz dostępny z klawiatury; napisy widoczne; transkrypt obecny i linkowany;
emulacja `prefers-reduced-motion: reduce`.
Kryteria: 1.2.1, 1.2.2, 1.2.3, 1.2.5, 1.4.2, 2.2.2.

## 7. Nie nadpisuj użytkownika

Respektować `forced-colors`, `prefers-contrast`, `prefers-reduced-motion` i systemowy rozmiar tekstu.
Zero `forced-color-adjust: none`. Strona czytelna bez CSS i bez JavaScriptu (progressive enhancement,
`<noscript>`). Nic, co wymaga JS, nie może być jedyną drogą do treści.

**Test:** wyłączony CSS; wyłączony JS; emulacja `forced-colors: active` w DevTools;
kontrast systemowy Windows High Contrast.
Kryteria: 1.3.1, 4.1.2, EN 301 549 klauzula 9.7.

## 8. Nawigacja przewidywalna

Cel linku wynika z tekstu linku — żadnego „kliknij tutaj". Dwie drogi do treści (2.4.5): menu główne
i mapa strony w stopce. To samo menu i ta sama stopka na każdej stronie, w tej samej kolejności.
Aktywna strona oznaczona `aria-current="page"`. Linki zewnętrzne rozpoznawalne z tekstu, nie z ikonki.
Pomoc w tym samym miejscu na każdej stronie (3.2.6).

**Test:** axe (link-name, identical-links-same-purpose); przegląd wszystkich linków;
porównanie menu między podstronami.
Kryteria: 2.4.4, 2.4.5, 2.4.9, 3.2.3, 3.2.4, 3.2.6.

## 9. Zero balastu

Żadnych zewnętrznych fontów, trackerów, frameworków, ikon-fontów ani bibliotek CSS. Jeden plik CSS,
zero stylów inline, zero `!important` bez uzasadnienia w komentarzu. Obrazy z jawnymi wymiarami.
HTML, CSS i treść tak, żeby dało się przeczytać w `view-source`. Strona bez mediów poniżej 100 kB.

**Test:** Nu 0 errors, CSS Validator 0 errors, Lighthouse wydajność i a11y, `du -sh` po zbudowaniu.
Kryteria: wspiera 1.4.4, 1.4.10, 2.2.2.

## 10. Dowód, nie odznaka

Każda zmiana przechodzi w CI: axe (0 naruszeń), pa11y-ci, Lighthouse a11y = 1.0, linkinator (0 martwych
linków), Nu (0 errors). Deklaracja zgodności WCAG 2.2 AA z datą, zakresem, znanymi ograniczeniami
i kontaktem — w tym samym repozytorium. Odznaka bez linku do wyniku testu to deklaracja marketingowa,
nie dowód.

**Test:** zielony workflow; raport axe i Lighthouse załączony jako artefakt;
deklaracja zgodna z szablonem W3C Accessibility Statement Generator.
Kryteria: 5.3.1 (Required Components of a Conformance Claim), WCAG-EM, EN 301 549 9.6.

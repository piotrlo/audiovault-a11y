# Treść strony — źródło prawdy

Wszystkie teksty pochodzą z działającej strony <https://audio-vault.app> (plik `playback-first-site/src/routes/pages.tsx`).
**Nie wolno zmieniać sensu, dopisywać obietnic ani usuwać informacji.** Wolno zmieniać strukturę, kolejność
w obrębie sekcji i formę prezentacji. Język treści: angielski, bez zmian.

---

## Strona główna — `index.html`

Title: `AudioVault — One-tap playback for Obsidian notes`
Description: `Tap the headphones icon to hear your Obsidian note. Save an MP3 for offline listening.`

Eyebrow: `An Obsidian plugin`

H1: `Tap the headphones. Hear your note.`

Lede: `AudioVault reads your Obsidian notes aloud. Keep an MP3 for when you’re offline.`

Linki akcji:
- `Get AudioVault for Obsidian` → https://community.obsidian.md/plugins/audio-vault
- `Read the setup` → `#setup`

Nota: `Free plugin. Generating audio requires a Cartesia account.`

### Wideo demonstracyjne

Podpis: `Desktop demo · 27 seconds`
Plik: `media/audiovault-demo.mp4`, poster `media/audiovault-demo-poster.jpg`, napisy `media/audiovault-demo-en.vtt` (en).
Link zapasowy do pliku MP4 przy braku wsparcia wideo.
Transkrypt (z pliku VTT, do umieszczenia na stronie jako `<details>` lub sekcja):

> Your next great listen might already be in your vault.
> Open the command palette and choose AudioVault: Play Pause Current Note.
> At sunrise, Lisbon is yours. Follow the tram tracks downhill. Find a bakery with the lights on, and order whatever just came out of the oven.
> Keep the MP3 in your vault. Click the headphones to replay it, even offline.
> Bring your own Cartesia key. No AudioVault subscription.

### Sekcja `#setup` — H2: `Set it up in Obsidian`

1. H3: `Install the plugin` — `Open [AudioVault in Obsidian Community] and select Add to Obsidian. For manual installation, get the files from [GitHub releases] and follow the [installation guide].`
   - Obsidian Community → https://community.obsidian.md/plugins/audio-vault
   - GitHub releases → https://github.com/piotrlo/obsidian-audio-vault/releases
   - installation guide → https://github.com/piotrlo/obsidian-audio-vault#installation
2. H3: `Add your Cartesia key` — `Sign in to [Cartesia], create an API key and paste it into AudioVault settings.`
   - Cartesia → https://play.cartesia.ai/keys
3. H3: `Play a note` — `Open a note and tap the headphones icon. AudioVault starts playing as soon as the first part is ready.`

### H2: `Why I use Cartesia`

`I picked Cartesia because the voices sound natural to me and my notes start playing quickly. The $5/month Pro plan covers the notes I listen to.`
Link: `See Cartesia plans and costs` → `/pricing`

H3: `Hear five Cartesia voices`

Lista próbek (każda: tytuł, imię, akcent, odtwarzacz audio, źródło `https://www.cartesia.ai/_astro/<plik>`):

- `Something in the Dark` — Skylar · American English — `018_en_US_Skylar.B-DOwRXj.mp3`
- `The Stolen Diary` — Gemma · British English — `085_en_GB_Gemma.BdGwvO5A.mp3`
- `Evening in the Blue Mountains` — Ella · Australian English — `080_en_AU_Ella.BszbFzfu.mp3`
- `Stranded on the Motorway` — Archie · British English — `013_en_GB_Archie.L2oYeOVQ.mp3`
- `Delivery Update` — Daniel · American English — `016_en_US_Daniel.DOXoH5wn.mp3`

Link: `More voice previews on Cartesia` → https://www.cartesia.ai/voice-generator

Wymóg: każda próbka to nagranie demonstracyjne barwy głosu. Alternatywa tekstowa musi to powiedzieć
wprost (imię, akcent, tytuł, charakter próbki) — nie może być samym tytułem.

### H2: `Save an MP3 for offline listening`

`Use the download command to save audio without playing it. To listen on another device, sync the note and its MP3 before going offline, then open the note and tap the headphones icon.`

H3: `What gets sent to Cartesia` — `To generate audio, AudioVault sends the readable text of the open note directly to Cartesia over the internet. Playing a saved MP3 needs no account, key or connection and uses no credits.`

---

## Cennik — `pricing.html`

Title: `Costs — AudioVault`

Eyebrow: `Costs`
H1: `AudioVault and Cartesia pricing`
Lede: `AudioVault is free to use with your own Cartesia API key. Cartesia bills you directly if you choose a paid plan.`

H2: `Cartesia plans`
- Free: 20,000 credits per month at $0/month.
- Pro: 100,000 credits per month at $5/month.
Link: `See Cartesia pricing` → https://cartesia.ai/pricing

H2: `When you use credits`
`Generating new audio uses credits from your Cartesia account. Replaying an MP3 saved in your vault doesn't use credits or need an internet connection.`

---

## Stopka (wszystkie strony)

- AudioVault → `/`
- Setup → `/#setup`
- Costs → `/pricing`
- Accessibility → `/accessibility`
- Source code (external) → https://github.com/piotrlo/obsidian-audio-vault
- Data i prywatność: informacja z sekcji „What gets sent to Cartesia" (bez nowych zobowiązań)

Nota zgodności: `Conforms to WCAG 2.2 Level AA. Last reviewed: <data>.` + link do `accessibility.html`.

---

## Czego nie dodawać

- Żadnych nowych funkcji, cen, terminów, obietnic ani statystyk.
- Żadnych opinii ani cytatów, których nie ma w źródle.
- Żadnych zewnętrznych skryptów, fontów, obrazów ani ikon.
- Żadnego logo poza tekstem `AudioVault`.

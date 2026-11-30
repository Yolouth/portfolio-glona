# WEBSTUDIO — portfolio web developera

Szybkie portfolio i strona sprzedażowa zbudowane w Astro, React, Tailwind CSS i Lucide. Statyczny HTML, lokalne grafiki SVG i lokalnie dostarczane fonty, bez ciężkiego CMS-a i bez własnej trasy `/admin`. Interaktywne elementy działają po załadowaniu JavaScriptu.

## 1. Uruchomienie lokalne

Wymagany Node.js 22.12 lub nowszy oraz npm. W katalogu projektu uruchom:

```bash
npm install
npm run dev
```

Otwórz `http://localhost:4321`. Przed publikacją wykonaj:

```bash
npm test
npm run check
npm run build
npm run preview
```

Wynik kompilacji znajduje się w `dist/`. Po pierwszej udanej instalacji zachowaj wygenerowany `package-lock.json` w repozytorium i używaj `npm ci` do kolejnych instalacji. Paczka źródłowa nie zawiera `node_modules` ani pliku blokady, ponieważ pobieranie pakietów w środowisku przygotowania było niedostępne. Testy jednostkowe uruchomiono bez instalacji zależności; pełny build i testy przeglądarkowe wymagają lokalnego uruchomienia.

## 2. Dane właściciela i linki do realizacji

Wszystkie dane zmienisz w **`src/data/portfolio.ts`**. Uzupełnij:

- `brand`, `developerName`, `email`, `phone`, `whatsapp`, `city`, `remoteInfo` i `social`.
- `available` i `responseTime` — aktualna dostępność oraz deklarowany czas odpowiedzi.
- `siteUrl` — docelowy publiczny adres HTTPS. Dopóki jest pusty, strona ma `noindex` i blokadę w robots.txt. Po wpisaniu domeny włącza się indeksowanie, canonical, mapa witryny i adres grafiki udostępniania.
- `privacy.controller`, `privacy.retention` oraz opcjonalny `privacy.url`. Uzupełnij pełną informację o przetwarzaniu danych odpowiednią dla Twojej działalności i wybranego dostawcy formularza.
- `offer` i `seo` — cena, deklaracje oferty i metadane. Jeśli zmieniasz długość realizacji lub warunki handlowe, zaktualizuj również zdania w `src/pages/index.astro` oraz `inquiryOptions` w konfiguracji.

Trzy projekty (`kinetik`, `lune`, `verde`) mają już skonfigurowane rzeczywiste adresy Cloudflare Workers, osobne adresy `/admin` i instrukcje dostępu. Przykład konfiguracji:

```ts
liveUrl: 'https://demo-trener-personalny.olivierdrozdek.workers.dev',
adminUrl: 'https://demo-trener-personalny.olivierdrozdek.workers.dev/admin',
adminAccessNote: 'Hasło demo: trener123 (lub kliknij przycisk „Szybkie logowanie demo”)',
adminDemoPassword: 'trener123', // wyłącznie publiczne hasło demonstracyjne
```

W projektach KINETIK i VERDE FIZJO zastosowano podane hasła, a w LUNE & GOLD także jawny kod `lune123` wyświetlany na jego publicznym ekranie logowania. Gdy usuniesz opcjonalne pole `adminDemoPassword`, zniknie przycisk kopiowania, a instrukcja pozostanie. Kopiowanie działa przez schowek przeglądarki na HTTPS lub localhost; w razie niepowodzenia hasło zostaje zaznaczone do ręcznego skopiowania.

Nie umieszczaj haseł produkcyjnych ani danych prawdziwych klientów lub pacjentów w kodzie. Panele demo powinny zawierać wyłącznie fikcyjne dane. W szczególności ekran LUNE & GOLD informuje o braku uwierzytelniania po stronie serwera — nie należy używać takiego wdrożenia do rzeczywistych danych. Portfolio nie tworzy własnego panelu `/admin` i nie loguje użytkownika automatycznie.

Opisy zmienisz przez `whatItIs`, `howItWorks.customer`, `howItWorks.owner`, `whyThisApproach`, `keyFeatures`. Dodając projekt, skopiuj istniejący obiekt, nadaj unikalne `id` i dopasuj `accentTheme`, `themeColors` oraz `preview`. Wszystkie projekty wyświetlają się bez filtrów i kategorii: jedna kolumna poniżej 768 px, dwie od 768 px, trzy od 1024 px. Grafiki SVG to ilustracje poglądowe, a nie zrzuty stron. Publiczne strony i adresy paneli sprawdzono przez odczyt stron; logowania i wewnętrznego działania paneli nie testowano.

## 3. Kontakt i formularz

Domyślnie `provider: 'mailto'`. Po wpisaniu `email` formularz otwiera klienta poczty z gotową treścią. Nie potwierdza wysłania wiadomości, gdyż musi to zrobić użytkownik w poczcie.

### Formspree

1. Załóż konto na [formspree.io](https://formspree.io/) i utwórz formularz kierujący wiadomości na Twój adres.
2. Potwierdź e-mail i skopiuj adres endpointu z panelu Formspree.
3. W `src/data/portfolio.ts` ustaw:

```ts
form: {
  provider: 'formspree',
  endpoint: 'https://formspree.io/f/TWOJ_IDENTYFIKATOR',
  accessKey: '',
},
```

### Web3Forms

1. Na [web3forms.com](https://web3forms.com/) uzyskaj klucz formularza dla własnego e-maila.
2. W konfiguracji ustaw:

```ts
form: {
  provider: 'web3forms',
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: 'TWOJ_PUBLICZNY_KLUCZ_FORMULARZA',
},
```

W obu przypadkach potwierdź działanie, wysyłając testowe zapytanie z wdrożonej strony. Formularz sprawdza wymagane pola, format telefonu lub e-maila, długości tekstów i ukryte pole antyspamowe; obsługuje wysyłkę, błąd, przekroczenie czasu i ponowienie. Komunikat sukcesu pojawia się po odpowiedzi API. W razie błędu pojawia się alternatywny link do poczty, jeśli wpisano adres e-mail. Włącz ochronę antyspamową i limity po stronie wybranego dostawcy. Zewnętrzne usługi mają własne limity, regulaminy i zasady przetwarzania danych; sprawdź aktualne warunki bezpłatnego planu. Publiczne identyfikatory formularzy nie są tajnymi kluczami.

## 4. Publikacja na Vercel

1. Utwórz repozytorium GitHub i prześlij zawartość katalogu projektu (bez `node_modules`, `dist` i `.env`).
2. W [Vercel](https://vercel.com/new) wybierz **Add New → Project**, zaimportuj repozytorium. Framework: Astro. Polecenie kompilacji: `npm run build`; katalog wynikowy: `dist`; Node.js: 22.x. Konfigurację zawiera również `vercel.json`.
3. Wybierz **Deploy**. Po pierwszym wdrożeniu otrzymasz adres `.vercel.app`. Dodaj własną domenę w **Settings → Domains**, jeśli ją posiadasz, i wpisz finalny adres do `siteUrl`. Wypchnij zmianę do repozytorium, aby uruchomić kolejne wdrożenie.

Sam import i rozpoczęcie wdrożenia zwykle zajmują kilka minut; kompilacja i propagacja DNS mogą trwać dłużej. Sprawdź, czy plan hostingowy dopuszcza komercyjne portfolio — bezpłatny plan Vercel może być ograniczony do zastosowań osobistych i niekomercyjnych. Przy działalności komercyjnej wybierz odpowiedni plan lub innego dostawcę statycznego hostingu.

## 5. Kontrola przed publikacją

- Uzupełnij prawdziwe dane kontaktowe, domenę portfolio i informacje o prywatności. Sprawdź aktualność skonfigurowanych linków demo.
- Zweryfikuj cenę, warunki płatności (standardowo brak zaliczki), termin roboczy, podatki i możliwe koszty usług zewnętrznych. Usuń deklaracje, których nie możesz spełnić.
- Wykonaj `npm test`, `npm run check`, `npm run build` i przetestuj stronę z `npm run preview`.
- Sprawdź szerokości 320, 375, 390, 768, 820, 1023, 1024 i 1280 px oraz telefon w poziomie. Przetestuj otwieranie i zamykanie menu przez hamburger, tło, Escape, wybór sekcji i zmianę szerokości. Sprawdź przewijanie, fokus klawiatury, motyw, kompletność galerii bez filtrów i etykiet, szczegóły i przyciski do obu dem, FAQ oraz formularz.
- Wyślij prawdziwe zapytanie testowe i zweryfikuj dostarczenie wiadomości; test bez błędów w przeglądarce nie oznacza dostarczenia e-maila.
- Sprawdź wydajność i dostępność w Lighthouse oraz linki do publicznych projektów. Nie deklarujemy niezmierzonych wyników wydajności.

## Struktura

```text
src/
  data/portfolio.ts        # konfiguracja właściciela, projektów i formularza
  data/validation.ts       # wspólna walidacja i bezpieczne linki
  components/             # React: nawigacja, galeria, formularz
  layouts/Layout.astro     # SEO, motyw przed pierwszym renderem
  pages/index.astro        # strona główna
  pages/robots.txt.ts      # reguły indeksowania
  pages/sitemap.xml.ts     # mapa witryny
  styles/global.css       # Tailwind i responsywne style obu motywów
public/                    # lokalne grafiki i ikona
 tests/                    # testy jednostkowe Node.js
```

## 6. Testy przeglądarkowe (Playwright)

Po instalacji zależności pobierz Chromium i uruchom testy:

```bash
npx playwright install chromium
npm run test:e2e
```

Testy obejmują dziewięć rozmiarów okna (w tym 1023 i 1024 px oraz telefon poziomo), zmianę rozmiaru, menu, przewijanie do sekcji, motyw, galerię bez filtrów i etykiet, okna szczegółów i powrót fokusu. Skrypt uruchamia lokalny serwer Astro. Testy jednostkowe i sprawdzenie typów konfiguracji wykonano w środowisku przygotowania; pełnych testów Playwright nie uruchomiono z powodu niedostępności rejestru npm. Adresy demo są już wpisane. Ręcznie przetestuj logowanie do osobnych demonstracyjnych paneli i kopiowanie haseł.

/** Jedyny plik do konfiguracji danych właściciela, oferty, formularza i linków demo. */
export type Project = {
  id: string;
  title: string;
  subtitle: string;
  liveUrl: string;
  adminUrl: string;
  adminAccessNote: string;
  /** Wyłącznie jawne hasło publicznego konta demonstracyjnego. */
  adminDemoPassword?: string;
  accentTheme: 'kinetik' | 'lune' | 'verde';
  themeColors: readonly string[];
  preview: { image: string; kicker: string; headline: string; description: string; cta: string };
  shortSummary: string;
  whatItIs: string;
  howItWorks: { customer: string[]; owner: string[] };
  whyThisApproach: string[];
  keyFeatures: { title: string; description: string }[];
  techStack: string[];
};
export const portfolio = {
  brand: 'WEBSTUDIO',
  developerName: '', // np. Kacper Nowak
  email: '', // np. kontakt@twojadomena.pl
  phone: '', // format międzynarodowy, np. +48 123 456 789
  whatsapp: '', // sam numer z kierunkowym, bez znaku +
  city: '', // np. Polkowice; pozostaw puste przy pracy zdalnej
  remoteInfo: 'Pracuję zdalnie na terenie całej Polski. Spotkanie na żywo ustalimy indywidualnie.',
  responseTime: 'Zazwyczaj odpowiadam w ciągu 2 godzin.',
  available: true,
  siteUrl: '', // docelowa domena, np. https://twojadomena.pl (bez końcowego /)
  social: { instagram: '', linkedin: '', github: '', facebook: '' },
  // Klucz Web3Forms oraz endpoint Formspree są publicznymi identyfikatorami formularza.
  // Nie umieszczaj tu żadnych prywatnych kluczy API ani haseł.
  form: {
    provider: 'mailto' as 'mailto' | 'formspree' | 'web3forms',
    endpoint: '', // https://formspree.io/f/TWOJ_IDENTYFIKATOR lub https://api.web3forms.com/submit
    accessKey: '', // tylko Web3Forms
  },
  privacy: {
    controller: '', // imię i nazwisko / firma administratora danych
    url: '', // opcjonalny adres własnej, kompletnej polityki prywatności
    retention: 'Przez okres potrzebny do obsługi zapytania, a następnie zgodnie z obowiązującymi przepisami.',
  },
  offer: { price: '1 000 zł', delivery: '7 dni roboczych', domainEstimate: '60–80 zł rocznie', year: 2026 },
  seo: {
    title: 'Strony internetowe dla firm w 7 dni',
    description: 'Szybkie strony internetowe dla lokalnych firm, kalendarze rezerwacji i autorskie panele edycji. Indywidualny projekt od 1 000 zł. Realizacja do 7 dni roboczych.',
  },
  projects: [
    {
      "id": "kinetik",
      "title": "KINETIK",
      "subtitle": "Trening personalny i prowadzenie",
      "liveUrl": "https://demo-trener-personalny.olivierdrozdek.workers.dev",
      "adminUrl": "https://demo-trener-personalny.olivierdrozdek.workers.dev/admin",
      "adminAccessNote": "Hasło demo: trener123 (lub kliknij przycisk „Szybkie logowanie demo”)",
      "adminDemoPassword": "trener123",
      "accentTheme": "kinetik",
      "themeColors": [
        "#09090B",
        "#DC2626"
      ],
      "preview": {
        "image": "/preview-kinetik.svg",
        "kicker": "TRENING. SIŁA. ROZWÓJ.",
        "headline": "Zbuduj swoją najlepszą wersję.",
        "description": "Trening dopasowany do Ciebie.",
        "cta": "Zacznij teraz"
      },
      "shortSummary": "Dynamiczna, czarno-czerwona strona dla trenera personalnego z interaktywnym suwakiem metamorfoz Przed i Po, przejrzystym cennikiem trzech pakietów, szybkim zapisem na trening oraz panelem CRM do prowadzenia podopiecznych.",
      "whatItIs": "Nowoczesna witryna sprzedażowa oraz prywatne narzędzie pracy dla trenera personalnego działającego stacjonarnie lub hybrydowo.",
      "howItWorks": {
        "customer": [
          "Odwiedzający przesuwa interaktywny suwak Przed i Po, aby zobaczyć efekty współpracy.",
          "Porównuje trzy pakiety: Pojedynczy trening, Pakiet 4 treningów i Pełne prowadzenie. Wybrany pakiet jest automatycznie uwzględniany przy rezerwacji.",
          "Wybiera dogodny dzień z 14-dniowej osi oraz wolną godzinę treningu. Zajęte godziny są zablokowane."
        ],
        "owner": [
          "Trener w panelu /admin zarządza rezerwacjami i dostępnością.",
          "W zakładce „Podopieczni” prowadzi kartotekę klientów z indywidualnym planem, datowanymi korektami techniki i historią pomiarów wagi i obwodów.",
          "Dodaje nowe pary zdjęć Przed i Po oraz zmienia ceny bez pomocy programisty."
        ]
      },
      "whyThisApproach": [
        "Zastępuje drogie abonamenty i chaos w notatkach na Messengerze jednym szybkim systemem: suwak efektów buduje zaufanie w kilka sekund, a zakładka „Podopieczni” w /admin daje trenerowi pełną kontrolę nad postępami klientów.",
        "Lekka strona bez WordPressa i zbędnych wtyczek skraca drogę do rezerwacji. Koszty infrastruktury zależą od wdrożenia."
      ],
      "keyFeatures": [
        {
          "title": "Interaktywny suwak Przed i Po",
          "description": "Porównanie metamorfoz myszką lub dotykiem na telefonie."
        },
        {
          "title": "Trzy pakiety współpracy",
          "description": "Przejrzysty cennik z automatycznym wyborem pakietu przy rezerwacji."
        },
        {
          "title": "Kalendarz najbliższych 14 dni",
          "description": "Szybki zapis na trening z blokadą zajętych godzin."
        },
        {
          "title": "Kartoteka podopiecznych w /admin",
          "description": "Plan treningowy, korekty z datami, pomiary wagi i obwodów."
        },
        {
          "title": "Samodzielna edycja metamorfoz i cen",
          "description": "Dodawanie nowych par zdjęć oraz aktualizacja cen bez programisty."
        }
      ],
      "techStack": [
        "Panel /admin"
      ]
    },
    {
      "id": "lune",
      "title": "LUNE & GOLD",
      "subtitle": "Pracownia złotnicza i jubiler",
      "liveUrl": "https://demo-zlotnik.olivierdrozdek.workers.dev",
      "adminUrl": "https://demo-zlotnik.olivierdrozdek.workers.dev/admin",
      "adminAccessNote": "Dane demo w panelu /admin (logowanie jednym kliknięciem na ekranie logowania)",
      "adminDemoPassword": "lune123",
      "accentTheme": "lune",
      "themeColors": [
        "#F7F3EC",
        "#D8CBB8",
        "#B68D40"
      ],
      "preview": {
        "image": "/preview-lune.svg",
        "kicker": "RĘCZNIE TWORZONA BIŻUTERIA",
        "headline": "Piękno w każdym detalu.",
        "description": "Biżuteria z Twoją historią.",
        "cta": "Odkryj kolekcję"
      },
      "shortSummary": "Elegancka, butikowa strona dla pracowni złotniczej. Katalog autorskiej biżuterii, przejrzysty cennik napraw i renowacji, rezerwacja indywidualnej konsultacji w pracowni oraz panel do edycji kolekcji i cen.",
      "whatItIs": "Dopracowana wizytówka rzemieślnicza dla jubilera, złotnika lub marki autorskiej biżuterii, zaprojektowana w spokojnej, szlachetnej stylistyce.",
      "howItWorks": {
        "customer": [
          "Klient przegląda wybrane wyroby z kolekcji, ich detale i kruszce.",
          "Sprawdza orientacyjny cennik usług złotniczych: naprawy, zmiany rozmiaru, grawerunku i renowacji.",
          "Umawia termin wizyty lub konsultacji w sprawie wyceny indywidualnego projektu."
        ],
        "owner": [
          "Właściciel pracowni loguje się do /admin i zarządza zgłoszeniami klientów.",
          "Samodzielnie dodaje zdjęcia wyrobów i aktualizuje kolekcje.",
          "Zmienia ceny usług i godziny otwarcia bez ingerencji w kod."
        ]
      },
      "whyThisApproach": [
        "W branży jubilerskiej liczy się zaufanie i estetyka detalu — lekki, edytorski układ eksponuje zdjęcia biżuterii bez przeładowania, a prosty panel pozwala aktualizować ofertę w minutę.",
        "Dedykowany edytor bez WordPressa nie wymaga rozbudowanej platformy sklepowej ani abonamentu za gotowy system; koszty infrastruktury zależą od wdrożenia."
      ],
      "keyFeatures": [
        {
          "title": "Katalog autorskiej biżuterii",
          "description": "Estetyczny podgląd detali i kruszców."
        },
        {
          "title": "Cennik usług złotniczych",
          "description": "Przejrzysta lista napraw, renowacji i pozostałych usług."
        },
        {
          "title": "Rezerwacja konsultacji",
          "description": "Formularz wizyty i wyceny indywidualnego projektu."
        },
        {
          "title": "Panel /admin",
          "description": "Samodzielna edycja kolekcji, zdjęć, cen i godzin otwarcia."
        }
      ],
      "techStack": [
        "Panel /admin"
      ]
    },
    {
      "id": "verde",
      "title": "VERDE FIZJO",
      "subtitle": "Gabinet fizjoterapii i terapii manualnej",
      "liveUrl": "https://demo-fizjoterapia.olivierdrozdek.workers.dev",
      "adminUrl": "https://demo-fizjoterapia.olivierdrozdek.workers.dev/admin",
      "adminAccessNote": "Hasło demo: fizjo123 (lub przycisk „Szybkie logowanie demo”)",
      "adminDemoPassword": "fizjo123",
      "accentTheme": "verde",
      "themeColors": [
        "#FFFFFF",
        "#F3F8F5",
        "#0F766E"
      ],
      "preview": {
        "image": "/preview-verde.svg",
        "kicker": "FIZJOTERAPIA I TERAPIA MANUALNA",
        "headline": "Wróć do swobodnego ruchu.",
        "description": "Indywidualna opieka i świadomy ruch.",
        "cta": "Umów wizytę"
      },
      "shortSummary": "Spokojna, budująca zaufanie strona gabinetu fizjoterapii z interaktywnym eksploratorem dolegliwości, opisem pierwszej wizyty, przejrzystym cennikiem, trzyetapowym kreatorem rezerwacji oraz kartoteką pacjentów w /admin.",
      "whatItIs": "Kompletna strona dla fizjoterapeuty, osteopaty lub gabinetu rehabilitacji, łącząca czytelną informację dla pacjenta z prostym systemem rejestracji i dokumentacji przebiegu terapii.",
      "howItWorks": {
        "customer": [
          "Pacjent wybiera obszar bólu, np. kręgosłup, kolano, bark lub uraz sportowy, i poznaje opis terapii.",
          "Sprawdza, jak wygląda pierwsza wizyta, oraz zapoznaje się z cennikiem.",
          "Przechodzi przez trzyetapowy kreator rezerwacji, wybierając dostępny termin."
        ],
        "owner": [
          "Fizjoterapeuta w /admin przegląda i potwierdza wizyty.",
          "W zakładce „Pacjenci” prowadzi kartotekę z notatkami z wizyt i zaleceniami ćwiczeń do domu.",
          "Zapisuje ocenę bólu w skali 1–10 i śledzi historię postępów."
        ]
      },
      "whyThisApproach": [
        "Pacjent z bólem potrzebuje jasnej odpowiedzi, czy trafił w dobre miejsce, oraz prostego zapisu bez zbędnych formalności — a terapeuta zyskuje uporządkowany grafik i historię postępów w jednym miejscu.",
        "Lekka architektura bez WordPressa ogranicza zbędne zależności. Wdrożenie z rzeczywistymi danymi zdrowotnymi wymaga osobnej oceny zabezpieczeń i zgodności z przepisami."
      ],
      "keyFeatures": [
        {
          "title": "Interaktywny eksplorator dolegliwości",
          "description": "Wybór obszaru bólu i opis możliwości terapii."
        },
        {
          "title": "Przewodnik pierwszej wizyty i cennik",
          "description": "Trzy etapy pierwszej wizyty oraz czytelna lista zabiegów."
        },
        {
          "title": "Trzyetapowy kreator rezerwacji",
          "description": "Pionowy układ zapisu online z blokadą zajętych terminów."
        },
        {
          "title": "Kartoteka pacjentów w /admin",
          "description": "Ćwiczenia domowe, notatki z wizyt i skala bólu VAS 1–10."
        }
      ],
      "techStack": [
        "Panel /admin"
      ]
    },
  ] satisfies Project[],
};
export const inquiryOptions = [
  `Pakiet ${portfolio.offer.price} (Strona w 7 dni)`,
  'Strona z rezerwacjami (trener / fryzjer męski / usługi)',
  'Strona z katalogiem (Złotnik / Rękodzieło / Firma)',
  'Inny projekt — wycena indywidualna',
] as const;

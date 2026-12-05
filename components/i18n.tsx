"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "nl" | "en";

const nl = {
  nav: {
    how: "Hoe het werkt",
    buy: "Wat wij kopen",
    about: "Over ons",
    faq: "FAQ",
    contact: "Contact",
    cta: "Gratis bod aanvragen",
    skip: "Direct naar inhoud",
  },
  form: {
    required: "Vul dit veld in.",
    email: "Vul een geldig e-mailadres in.",
    units: "Vul een aantal van 1 of meer in.",
  },
  hero: {
    eyebrow: "Wij kopen huurwoningen in heel Duitsland",
    title: "Wij kopen uw huurwoning direct —",
    highlight: "zonder makelaar, zonder gedoe.",
    sub: "Huurbaken koopt huurwoningen en appartementencomplexen rechtstreeks van eigenaren. U ontvangt binnen 48 uur een vrijblijvend schriftelijk bod. Uw huurders mogen gewoon blijven wonen.",
    points: [
      "Geen makelaarskosten",
      "Huurders mogen blijven",
      "U kiest de overdrachtsdatum",
    ],
    formTitle: "Vraag uw gratis bod aan",
    formSub: "Binnen 48 uur een vrijblijvend bod.",
    address: "Adres van het pand",
    addressPh: "Straat + huisnummer, plaats",
    type: "Type pand",
    typeOptions: [
      "Huurwoning",
      "Appartementencomplex",
      "Woningportefeuille",
      "Gemengd wonen / winkel",
    ],
    units: "Aantal wooneenheden",
    unitsPh: "Bijv. 4",
    name: "Uw naam",
    namePh: "Voor- en achternaam",
    email: "E-mailadres",
    emailPh: "u@voorbeeld.nl",
    phone: "Telefoonnummer (optioneel)",
    phonePh: "+49 …",
    submit: "Gratis bod aanvragen",
    note: "Vrijblijvend en gratis. Wij reageren binnen 48 uur.",
    successTitle: "Bedankt voor uw aanvraag!",
    successBody:
      "Wij hebben uw gegevens ontvangen en nemen binnen 48 uur contact met u op met een vrijblijvend bod.",
    successAgain: "Nog een pand indienen",
    successPersonal: (name: string) =>
      `Bedankt, ${name}. Uw aanvraag is bij ons binnen en wordt persoonlijk bekeken — geen callcenter, geen wachtrij.`,
    assurance: [
      "Eén vast aanspreekpunt",
      "Discrete afhandeling",
      "Geen verkooppagina's",
    ],
  },
  trust: [
    { value: "€100M+", label: "Aankoopvolume" },
    { value: "48 uur", label: "Tot een schriftelijk bod" },
    { value: "± 6 weken", label: "Tot aan de notaris" },
    { value: "0%", label: "Makelaarskosten voor u" },
  ],
  how: {
    eyebrow: "In vier stappen verkocht",
    title: "Hoe het werkt",
    sub: "Van eerste contact tot betaling in vier eenvoudige stappen.",
    steps: [
      {
        title: "Contact en intake",
        body: "Vertel ons kort over uw pand via het formulier of telefonisch. Wij stellen alleen de vragen die echt nodig zijn.",
      },
      {
        title: "Bezichtiging en waardering",
        body: "Wij plannen één discrete bezichtiging en waarderen uw pand op basis van de huurinkomsten en de staat van onderhoud.",
      },
      {
        title: "Schriftelijk bod binnen 48 uur",
        body: "U ontvangt een duidelijk schriftelijk bod. Geen kleine lettertjes en geen verplichtingen — u beslist zelf.",
      },
      {
        title: "Notaris en betaling",
        body: "Na akkoord regelt de notaris de overdracht, meestal binnen zes weken. U ontvangt het volledige bedrag via de notaris.",
      },
    ],
  },
  compare: {
    eyebrow: "Eerlijk vergeleken",
    title: "Waarom aan Huurbaken verkopen?",
    sub: "Vergelijk zelf: verkopen aan ons of via een traditionele makelaar.",
    colAspect: "",
    colUs: "Huurbaken",
    colAgent: "Traditionele makelaar",
    rows: [
      {
        aspect: "Makelaarskosten",
        us: "0% — wij betalen alles",
        agent: "Vaak 3–6% courtage",
      },
      {
        aspect: "Reparaties nodig",
        us: "Nee — wij kopen in de huidige staat",
        agent: "Meestal wel",
      },
      {
        aspect: "Huurders",
        us: "Mogen blijven wonen",
        agent: "Leegstand vaak gewenst",
      },
      {
        aspect: "Kijkdagen en bezichtigingen",
        us: "Eén discrete bezichtiging",
        agent: "Veel kijkdagen",
      },
      {
        aspect: "Overdrachtsdatum",
        us: "U kiest de datum",
        agent: "Afhankelijk van de koper",
      },
      {
        aspect: "Zekerheid",
        us: "Schriftelijk bod, geen financieringsvoorbehoud",
        agent: "Vaak onder voorbehoud van financiering",
      },
    ],
  },
  buy: {
    eyebrow: "In elke staat welkom",
    title: "Wat wij kopen",
    sub: "Van één huurwoning tot een complete portefeuille — in elke staat.",
    cards: [
      {
        title: "Huurwoningen",
        body: "Eengezins- en meergezinswoningen met lopende huurcontracten, verhuurd of deels leegstaand.",
      },
      {
        title: "Appartementencomplexen",
        body: "Complete complexen en meergezinshuizen, ook groter en met meerdere wooneenheden.",
      },
      {
        title: "Woningportefeuilles",
        body: "Portefeuilles van meerdere panden op verschillende locaties, in één keer over te nemen.",
      },
      {
        title: "Gemengd wonen en winkel",
        body: "Panden met winkels of kantoren onder de woningen — wij kijken naar het geheel.",
      },
    ],
    note: "Ook welkom: achterstallig onderhoud, leegstand, erfenispanden en panden met een complexe eigendomssituatie. Wij kopen in de huidige staat — opruimen of repareren is niet nodig.",
  },
  about: {
    eyebrow: "Familiebedrijf uit Berlijn",
    title: "Over Huurbaken",
    p1: "Huurbaken is een familiebedrijf uit Berlijn. Wij kopen huurwoningen en appartementencomplexen rechtstreeks van eigenaren — op eigen rekening en met eigen vermogen.",
    p2: "Wij beslissen zelf en snel. Er kijkt geen bank mee en er is geen financieringsvoorbehoud. Het bod dat u van ons ontvangt, staat vast: wij heronderhandelen niet vlak voor de notaris.",
    bullets: [
      "Eigen vermogen — geen financieringsvoorbehoud",
      "Eén vast aanspreekpunt",
      "Discrete afhandeling, geen verkooppagina's",
      "Huurders worden netjes geïnformeerd",
    ],
    signature: "— Familie Huurbaken, Berlijn",
    quote: {
      text: "Het bod lag binnen twee dagen op tafel en de huurders konden gewoon blijven wonen. Precies zoals beloofd, van begin tot eind.",
      name: "Een verkoper over Huurbaken",
      role: "Meergezinswoning in Berlijn — illustratief voorbeeld",
    },
  },
  faq: {
    eyebrow: "Goed om te weten",
    title: "Veelgestelde vragen",
    sub: "Staat uw vraag er niet bij? Neem gerust contact met ons op.",
    items: [
      {
        q: "Kunnen de huurders blijven wonen?",
        a: "Ja. Wij kopen het pand met de lopende huurcontracten. Uw huurders hoeven niet te verhuizen en merken alleen dat de eigenaar verandert.",
      },
      {
        q: "Wat kost de verkoop mij?",
        a: "Niets. Er zijn geen makelaarskosten, geen taxatiekosten en geen verborgen kosten. De notariskosten voor de overdracht nemen wij voor onze rekening.",
      },
      {
        q: "Hoe snel krijg ik een bod?",
        a: "Binnen 48 uur na de bezichtiging ontvangt u een schriftelijk bod. Het bod is vrijblijvend — u zit nergens aan vast.",
      },
      {
        q: "Kopen jullie ook panden in slechte staat?",
        a: "Ja. Wij kopen in de huidige staat, ook bij achterstallig onderhoud of leegstand. Reparaties of opruimen is niet nodig.",
      },
      {
        q: "Hoe verloopt de betaling?",
        a: "De overdracht en betaling verlopen altijd via de notaris. Zo is het voor beide partijen veilig en duidelijk geregeld.",
      },
      {
        q: "Wat als ik me bedenk?",
        a: "Tot het tekenen bij de notaris zit u nergens aan vast. Ons bod blijft 14 dagen geldig, zodat u rustig kunt nadenken.",
      },
    ],
  },
  contact: {
    eyebrow: "Persoonlijk contact",
    title: "Contact",
    sub: "Liever persoonlijk contact? Bel of mail ons — wij reageren binnen één werkdag.",
    company: "Huurbaken GmbH",
    addressLines: ["Beispielstraße 12", "10115 Berlin, Duitsland"],
    emailLabel: "E-mail",
    email: "info@huurbaken.de",
    phoneLabel: "Telefoon",
    phone: "+49 30 000 0000",
    hoursLabel: "Bereikbaar",
    hours: "Ma–vr, 9.00 – 17.00 uur",
    formTitle: "Stuur ons een bericht",
    name: "Uw naam",
    namePh: "Voor- en achternaam",
    emailField: "E-mailadres",
    emailPh: "u@voorbeeld.nl",
    message: "Uw bericht",
    messagePh: "Vertel kort over uw pand of uw vraag…",
    submit: "Verstuur bericht",
    successTitle: "Bedankt voor uw bericht!",
    successBody: "Wij nemen binnen één werkdag contact met u op.",
    successAgain: "Nog een bericht sturen",
    successPersonal: (name: string) =>
      `Bedankt, ${name}. Uw bericht is onderweg naar ons team in Berlijn — u hoort binnen één werkdag van ons.`,
  },
  footer: {
    tagline: "Wij kopen uw huurwoning direct — zonder makelaar, zonder gedoe.",
    note: "Huurbaken is een fictief bedrijf, gemaakt voor een designchallenge. Alle cijfers en gegevens op deze website zijn voorbeelden.",
    rights: "© 2026 Huurbaken. Alle rechten voorbehouden.",
  },
};

const en: typeof nl = {
  nav: {
    how: "How it works",
    buy: "What we buy",
    about: "About us",
    faq: "FAQ",
    contact: "Contact",
    cta: "Get a free offer",
    skip: "Skip to content",
  },
  form: {
    required: "Please fill in this field.",
    email: "Please enter a valid email address.",
    units: "Please enter a number of 1 or more.",
  },
  hero: {
    eyebrow: "We buy rental properties across Germany",
    title: "We buy your rental property directly —",
    highlight: "no agent, no hassle.",
    sub: "Huurbaken buys rental houses and apartment buildings directly from owners. You receive a written, no-obligation offer within 48 hours. Your tenants can simply stay.",
    points: [
      "No agent fees",
      "Tenants may stay",
      "You choose the closing date",
    ],
    formTitle: "Request your free offer",
    formSub: "A no-obligation offer within 48 hours.",
    address: "Property address",
    addressPh: "Street + number, city",
    type: "Property type",
    typeOptions: [
      "Rental house",
      "Apartment building",
      "Property portfolio",
      "Mixed residential / retail",
    ],
    units: "Number of units",
    unitsPh: "E.g. 4",
    name: "Your name",
    namePh: "First and last name",
    email: "Email address",
    emailPh: "you@example.com",
    phone: "Phone number (optional)",
    phonePh: "+49 …",
    submit: "Get a free offer",
    note: "Free and without obligation. We reply within 48 hours.",
    successTitle: "Thank you for your request!",
    successBody:
      "We have received your details and will contact you within 48 hours with a no-obligation offer.",
    successAgain: "Submit another property",
    successPersonal: (name: string) =>
      `Thank you, ${name}. Your request is with us and will be reviewed personally — no call centre, no queue.`,
    assurance: [
      "One fixed contact person",
      "Discreet handling",
      "No public listings",
    ],
  },
  trust: [
    { value: "€100M+", label: "Purchase volume" },
    { value: "48 hours", label: "To a written offer" },
    { value: "± 6 weeks", label: "To the notary" },
    { value: "0%", label: "Agent fees for you" },
  ],
  how: {
    eyebrow: "Sold in four steps",
    title: "How it works",
    sub: "From first contact to payment in four simple steps.",
    steps: [
      {
        title: "Contact & intake",
        body: "Tell us briefly about your property via the form or by phone. We only ask the questions that really matter.",
      },
      {
        title: "Viewing & valuation",
        body: "We arrange one discreet viewing and value your property based on its rental income and condition.",
      },
      {
        title: "Written offer within 48 hours",
        body: "You receive a clear written offer. No fine print and no obligations — the decision is entirely yours.",
      },
      {
        title: "Notary & payment",
        body: "Once you accept, the notary handles the transfer, usually within six weeks. You receive the full amount via the notary.",
      },
    ],
  },
  compare: {
    eyebrow: "An honest comparison",
    title: "Why sell to Huurbaken?",
    sub: "See for yourself: selling to us versus a traditional agent.",
    colAspect: "",
    colUs: "Huurbaken",
    colAgent: "Traditional agent",
    rows: [
      {
        aspect: "Agent fees",
        us: "0% — we cover everything",
        agent: "Often 3–6% commission",
      },
      {
        aspect: "Repairs needed",
        us: "No — we buy as-is",
        agent: "Usually yes",
      },
      {
        aspect: "Tenants",
        us: "May stay in place",
        agent: "Vacancy often preferred",
      },
      {
        aspect: "Viewings",
        us: "One discreet viewing",
        agent: "Many open viewings",
      },
      {
        aspect: "Closing date",
        us: "You choose the date",
        agent: "Depends on the buyer",
      },
      {
        aspect: "Certainty",
        us: "Written offer, no financing contingency",
        agent: "Often subject to financing",
      },
    ],
  },
  buy: {
    eyebrow: "Welcome in any condition",
    title: "What we buy",
    sub: "From a single rental house to a complete portfolio — in any condition.",
    cards: [
      {
        title: "Rental houses",
        body: "Single- and multi-family houses with running tenancies, fully let or partly vacant.",
      },
      {
        title: "Apartment buildings",
        body: "Complete buildings and apartment complexes, including larger properties with many units.",
      },
      {
        title: "Property portfolios",
        body: "Portfolios of several properties in different locations, taken over in a single transaction.",
      },
      {
        title: "Mixed residential & retail",
        body: "Buildings with shops or offices below the homes — we look at the whole picture.",
      },
    ],
    note: "Also welcome: deferred maintenance, vacancy, inherited properties and complex ownership situations. We buy as-is — no repairs or clearing out needed.",
  },
  about: {
    eyebrow: "A family business from Berlin",
    title: "About Huurbaken",
    p1: "Huurbaken is a family-run company based in Berlin. We buy rental houses and apartment buildings directly from owners — on our own account and with our own funds.",
    p2: "We decide ourselves, and we decide quickly. No bank needs to approve, and there is no financing contingency. The offer you receive from us is firm: we do not renegotiate just before the notary.",
    bullets: [
      "Own funds — no financing contingency",
      "One fixed point of contact",
      "Discreet process, no public listings",
      "Tenants are informed properly",
    ],
    signature: "— The Huurbaken family, Berlin",
    quote: {
      text: "The offer was on the table within two days and the tenants could simply stay. Exactly as promised, from start to finish.",
      name: "A seller on Huurbaken",
      role: "Multi-family house in Berlin — illustrative example",
    },
  },
  faq: {
    eyebrow: "Good to know",
    title: "Frequently asked questions",
    sub: "Can't find your question? Feel free to contact us.",
    items: [
      {
        q: "Can the tenants stay?",
        a: "Yes. We buy the property with the running tenancy agreements. Your tenants do not have to move — they simply get a new owner.",
      },
      {
        q: "What does selling cost me?",
        a: "Nothing. There are no agent fees, no valuation fees and no hidden costs. We cover the notary costs for the transfer.",
      },
      {
        q: "How quickly will I get an offer?",
        a: "Within 48 hours of the viewing you receive a written offer. The offer is without obligation — you are not committed to anything.",
      },
      {
        q: "Do you buy properties in poor condition?",
        a: "Yes. We buy as-is, including deferred maintenance or vacancy. No repairs or clearing out are needed.",
      },
      {
        q: "How does payment work?",
        a: "The transfer and payment always go through the notary. That keeps everything safe and clear for both sides.",
      },
      {
        q: "What if I change my mind?",
        a: "Until you sign at the notary, you are not committed to anything. Our offer stays valid for 14 days, so you can decide in peace.",
      },
    ],
  },
  contact: {
    eyebrow: "Talk to a person",
    title: "Contact",
    sub: "Prefer to talk to a person? Call or email us — we reply within one business day.",
    company: "Huurbaken GmbH",
    addressLines: ["Beispielstraße 12", "10115 Berlin, Germany"],
    emailLabel: "Email",
    email: "info@huurbaken.de",
    phoneLabel: "Phone",
    phone: "+49 30 000 0000",
    hoursLabel: "Available",
    hours: "Mon–Fri, 9:00 – 17:00",
    formTitle: "Send us a message",
    name: "Your name",
    namePh: "First and last name",
    emailField: "Email address",
    emailPh: "you@example.com",
    message: "Your message",
    messagePh: "Briefly tell us about your property or question…",
    submit: "Send message",
    successTitle: "Thank you for your message!",
    successBody: "We will contact you within one business day.",
    successAgain: "Send another message",
    successPersonal: (name: string) =>
      `Thank you, ${name}. Your message is on its way to our team in Berlin — you will hear from us within one business day.`,
  },
  footer: {
    tagline: "We buy your rental property directly — no agent, no hassle.",
    note: "Huurbaken is a fictional company created for a design challenge. All figures and details on this website are examples.",
    rights: "© 2026 Huurbaken. All rights reserved.",
  },
};

export type Dictionary = typeof nl;

const dictionaries: Record<Lang, Dictionary> = { nl, en };

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "nl",
  setLang: () => {},
  t: nl,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("nl");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return (
    <LanguageContext.Provider
      value={{ lang, setLang, t: dictionaries[lang] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

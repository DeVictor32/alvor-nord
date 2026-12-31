/* ============================================================

 NORD — Coaching & Services Website Template

 by ALVOR

 ★ YOU ONLY EDIT THIS CONFIG ★

 Change what is between the quotes. Keep every comma.

============================================================ */

const CONFIG = {

  defaultLanguage: "fr",

  /* — The coach — */

  person: {

    name: "Hélène Marchand",

    business: "Hélène Marchand Coaching",

    role: {
      fr: "Coach certifiée · Bruxelles",
      en: "Certified coach · Brussels"
    },

    photo: "images/portrait.jpg",

    email: "bonjour@helene-marchand.com",

    languages: ["FR", "EN", "NL"],

    credentials: ["ICF · PCC", "Certification EMCC", "15 ans RH · Bruxelles"]

  },

  /* — The opening: who you help, and the promise — */

  hero: {

    kicker: {
      fr: "Coaching de carrière · Bruxelles & en ligne",
      en: "Career coaching · Brussels & online"
    },

    line: {
      fr: "Retrouver un travail qui vous ressemble.",
      en: "Find work that feels like you."
    },

    body: {
      fr: "J'accompagne les professionnels en transition — reconversion, retour après une pause, premier poste de direction — avec un cadre clair, des séances structurées et un plan d'action entre chaque rendez-vous.",
      en: "I support professionals in transition — career change, return after a break, first leadership role — with a clear framework, structured sessions and an action plan between every meeting."
    },

    note: {
      fr: "Séances en français, anglais ou néerlandais — à Bruxelles (Ixelles) ou en visio.",
      en: "Sessions in French, English or Dutch — in Brussels (Ixelles) or by video call."
    }

  },

  /* — The proof strip, under the hero — */

  proof: [

    { value: "120+", label: { fr: "Clients accompagnés", en: "Clients supported" } },

    { value: "9 ans", label: { fr: "D'expérience", en: "Years of experience" } },

    { value: "ICF", label: { fr: "Coach certifiée PCC", en: "Certified PCC coach" } },

    { value: "FR·EN·NL", label: { fr: "Trois langues", en: "Three languages" } }

  ],

  /* — The services — */

services: [

  {
    title: { fr: "Transition de carrière", en: "Career transition" },
    text: {
      fr: "Clarifier la direction, reconstruire le récit professionnel et préparer les entretiens — sans repartir de zéro.",
      en: "Clarify the direction, rebuild your professional story and prepare for interviews — without starting from zero."
    }
  },

  {
    title: { fr: "Leadership & prise de poste", en: "Leadership & new role" },
    text: {
      fr: "Les 90 premiers jours, la communication avec l'équipe et les décisions difficiles, travaillés en séance.",
      en: "The first 90 days, communicating with your team and the hard decisions, worked through in session."
    }
  },

  {
    title: { fr: "Lancement indépendant", en: "Going independent" },
    text: {
      fr: "Offre, prix et premiers clients pour celles et ceux qui passent du salariat à l'activité indépendante en Belgique.",
      en: "Offer, pricing and first clients for those moving from employment to independent work in Belgium."
    }
  }

],

/* — The packages. price is a number, so the
   pathway builder below can add everything up.
   paymentLink: paste your Stripe or Mollie payment
   link for this package. Leave it empty and the
   Choose button simply takes the visitor to the
   pathway builder. — */

packages: [

  {
    name: { fr: "Séance unique", en: "Single session" },
    builderName: { fr: "Séance unique", en: "Single session" },
    price: 125,
    per: "55 min",
    featured: false,
    includes: [
      { fr: "Un sujet, un plan d'action", en: "One topic, one action plan" },
      { fr: "Bruxelles ou visio", en: "Brussels or video call" },
      { fr: "Compte rendu écrit inclus", en: "Written summary included" }
    ],
    note: {
      fr: "TVA incluse · annulation gratuite jusqu'à 48 h avant",
      en: "VAT included · free cancellation up to 48 h before"
    },
    paymentLink: ""
  },

  {
    name: { fr: "Parcours · 3 séances", en: "Pathway · 3 sessions" },
    builderName: { fr: "Parcours 3 séances", en: "Pathway · 3 sessions" },
    price: 360,
    per: "3 × 55 min",
    featured: true,
    includes: [
      { fr: "Objectif défini à la première séance", en: "Goal set at the first session" },
      { fr: "Suivi par message entre les séances", en: "Message follow-up between sessions" },
      { fr: "Bilan final écrit", en: "Written final review" }
    ],
    note: {
      fr: "TVA incluse · soit €120 la séance au lieu de €125",
      en: "VAT included · €120 per session instead of €125"
    },
    paymentLink: ""
  },

  {
    name: { fr: "Parcours long · 6 séances", en: "Long pathway · 6 sessions" },
    builderName: { fr: "Parcours long 6 séances", en: "Long pathway · 6 sessions" },
    price: 690,
    per: "6 × 55 min",
    featured: false,
    includes: [
      { fr: "Transition complète, 3 à 5 mois", en: "Full transition, 3 to 5 months" },
      { fr: "Priorité d'agenda", en: "Priority scheduling" },
      { fr: "Relecture CV & LinkedIn incluse", en: "CV & LinkedIn review included" }
    ],
    note: {
      fr: "TVA incluse · paiement en 2 fois possible",
      en: "VAT included · payment in 2 instalments possible"
    },
    paymentLink: ""
  }

],

/* — The extras of the pathway builder — */

extras: [

  {
    name: { fr: "Séance supplémentaire", en: "Extra session" },
    detail: { fr: "55 min, Bruxelles ou visio", en: "55 min, Brussels or video call" },
    price: 125
  },

  {
    name: { fr: "Relecture CV & LinkedIn", en: "CV & LinkedIn review" },
    detail: { fr: "Document annoté + appel de 30 min", en: "Annotated document + 30-min call" },
    price: 90
  },

  {
    name: { fr: "Suivi prioritaire 30 jours", en: "30-day priority follow-up" },
    detail: { fr: "Réponse sous 24 h ouvrées, par message", en: "Reply within one business day, by message" },
    price: 60
  }

],

/* — How it works: the three steps — */

steps: [

  {
    title: { fr: "Appel découverte · 20 min", en: "Discovery call · 20 min" },
    text: {
      fr: "Un appel gratuit de 20 minutes pour vérifier si le coaching répond à votre situation.",
      en: "A free 20-minute call to check whether coaching fits your situation."
    }
  },

  {
    title: { fr: "Formule & paiement", en: "Package & payment" },
    text: {
      fr: "Vous choisissez votre formule et réglez en ligne, en une ou deux fois selon le parcours.",
      en: "You choose your package and pay online, in one or two instalments depending on the pathway."
    }
  },

  {
    title: { fr: "Lien d'agenda & séances", en: "Scheduling link & sessions" },
    text: {
      fr: "Vous recevez votre lien d'agenda et réservez vos séances à votre rythme.",
      en: "You receive your scheduling link and book your sessions at your own pace."
    }
  }

],

/* — About the coach — */

about: {

  photo: "images/session.jpg",

  heading: { fr: "Bonjour, je suis Hélène", en: "Hello, I'm Hélène" },

  text: {
    fr: "Quinze ans en ressources humaines à Bruxelles avant de me certifier en coaching. J'accompagne depuis 2017 des professionnels qui veulent changer de cap sans tout recommencer — avec méthode, et sans promesses magiques.",
    en: "Fifteen years in human resources in Brussels before certifying as a coach. Since 2017 I have supported professionals who want to change course without starting over — with method, and no magic promises."
  },

  signature: "Hélène"

},

/* — Kind words — */

testimonials: [

  {
    quote: {
      fr: "Je suis arrivée sans direction et repartie avec un plan. Trois mois plus tard, je signais un poste qui me ressemble.",
      en: "I arrived with no direction and left with a plan. Three months later I signed a role that feels like me."
    },
    names: { fr: "Claire D., cadre en reconversion", en: "Claire D., executive in transition" }
  },

  {
    quote: {
      fr: "Cadre clair, questions justes, zéro blabla. Exactement ce qu'il me fallait pour passer indépendant.",
      en: "Clear framework, the right questions, zero fluff. Exactly what I needed to go independent."
    },
    names: { fr: "Thomas V., consultant indépendant", en: "Thomas V., independent consultant" }
  }

],
/* — Questions — */

faq: [

  {
    question: { fr: "L'appel découverte est-il vraiment gratuit ?", en: "Is the discovery call really free?" },
    answer: {
      fr: "Oui — 20 minutes, sans engagement. Si le coaching n'est pas le bon outil pour votre situation, je vous le dis et je vous oriente.",
      en: "Yes — 20 minutes, no commitment. If coaching is not the right tool for your situation, I will tell you and point you elsewhere."
    }
  },

  {
    question: { fr: "Où ont lieu les séances ?", en: "Where do the sessions take place?" },
    answer: {
      fr: "À Bruxelles (Ixelles) ou en visio, au choix. Les séances peuvent se dérouler en français, en anglais ou en néerlandais.",
      en: "In Brussels (Ixelles) or by video call, your choice. Sessions can be held in French, English or Dutch."
    }
  },

  {
    question: { fr: "Que se passe-t-il si je dois annuler ou reporter ?", en: "What if I need to cancel or reschedule?" },
    answer: {
      fr: "L'annulation est gratuite jusqu'à 48 heures avant la séance. Passé ce délai, la séance peut être facturée.",
      en: "Cancellation is free up to 48 hours before the session. After that, the session may be charged."
    }
  },

  {
    question: { fr: "Les prix incluent-ils la TVA ?", en: "Do the prices include VAT?" },
    answer: {
      fr: "Oui. Tous les prix affichés sur ce site sont TVA incluse — le prix que vous voyez est le prix que vous payez.",
      en: "Yes. Every price on this site includes VAT — the price you see is the price you pay."
    }
  },

  {
    question: { fr: "Comment se passe le paiement ?", en: "How does payment work?" },
    answer: {
      fr: "Après votre demande, vous recevez un lien de paiement sécurisé, puis votre lien d'agenda pour réserver les séances. Le parcours long peut se régler en deux fois.",
      en: "After your request, you receive a secure payment link, then your scheduling link to book the sessions. The long pathway can be paid in two instalments."
    }
  }

],

/* — Booking. discoveryUrl: your Calendly or Cal.com
   link for the free discovery call. Leave it empty
   and the buttons write an email to you instead.
   scheduleUrl: the scheduling link your paying
   clients use — it appears in the booking section
   as "Already a client?". — */

booking: {

  discoveryUrl: "",

  scheduleUrl: "",

  heading: {
    fr: "L'appel découverte est gratuit. Le reste est affiché.",
    en: "The discovery call is free. Everything else is listed."
  },

  body: {
    fr: "20 minutes pour vérifier si le coaching répond à votre situation. Aucune vente forcée : si ce n'est pas le bon outil, je vous le dis et je vous oriente.",
    en: "20 minutes to check whether coaching fits your situation. No hard sell: if it is not the right tool, I will tell you and point you elsewhere."
  }

},

/* — The legal block (Belgium). vatRegime:
   "normal"    = your prices include VAT
   "franchise" = you charge no VAT (small-business
   scheme). The footer line adapts on its own. — */

legal: {

  enterpriseNumber: "BE 0123.456.789",

  vatNumber: "BE 0123.456.789",

  address: "Avenue fictive 12, 1050 Ixelles, Bruxelles",

  vatRegime: "normal"

},
/* — For whom: the three moments — */

forWhom: [

  {
    fr: "Vous tournez en rond dans un poste qui ne vous ressemble plus.",
    en: "You are going in circles in a role that no longer feels like you."
  },

  {
    fr: "Vous reprenez après une pause, et la confiance n'est plus tout à fait là.",
    en: "You are returning after a break, and the confidence is not quite there yet."
  },

  {
    fr: "Vous passez indépendant et tout est à construire : offre, prix, premiers clients.",
    en: "You are going independent and everything needs building: offer, pricing, first clients."
  }

],

/* — The words of the site itself, in both languages.
   The coach's own content above carries its two
   languages with it; this block is the furniture:
   menus, titles, buttons. — */

texts: {

  fr: {

    navServices: "Services",
    navPackages: "Formules",
    navAbout: "À propos",
    navFaq: "Questions",

    bookCall: "Appel découverte gratuit",
    heroBook: "Réserver l'appel gratuit · 20 min",
    heroPackages: "Voir les formules",
    scroll: "Défiler",

    forWhomTitle: "Pour qui",
    forWhomHeading: "Trois moments où un cadre change tout.",

    servicesTitle: "Services",
    servicesHeading: "Trois façons de travailler ensemble",

    packagesTitle: "Formules & prix",
    packagesHeading: "Des prix affichés, TVA comprise",
    mostChosen: "Le plus choisi",
    choose: "Choisir",

    builderTitle: "Composez votre parcours",
    baseLabel: "Formule de base",
    extrasLabel: "Ajoutez, si besoin",
    summaryTitle: "Votre parcours",
    totalLabel: "Total, TVA incluse",
    totalLabelFranchise: "Total",
    builderSubmit: "Demander ce parcours",
    builderNote: "Le lien de paiement et le lien d'agenda arrivent après confirmation — rien n'est débité à cette étape.",

    journeyTitle: "Comment ça marche",
    journeyHeading: "Trois pas, aucun engagement caché",

    aboutTitle: "À propos",

    wordsTitle: "Mots doux",

    faqTitle: "Questions",
    faqHeading: "Avant de commencer.",

    bookTitle: "Première étape",
    bookButton: "Réserver mon appel gratuit",
    alreadyClient: "Déjà cliente ? Réservez votre séance",

    discoverySubject: "Appel découverte gratuit",
    pathwaySubject: "Demande de parcours",

    enterpriseLabel: "Nº d'entreprise",
    vatIncludedLine: "TVA incluse sur les prix affichés",
    vatFranchiseLine: "Pas de TVA facturée — régime de la franchise des petites entreprises",
    footerCredit: "NORD · by ALVOR"

  },
  en: {

  navServices: "Services",
  navPackages: "Packages",
  navAbout: "About",
  navFaq: "Questions",

  bookCall: "Free discovery call",
  heroBook: "Book the free call · 20 min",
  heroPackages: "See the packages",
  scroll: "Scroll",

  forWhomTitle: "For whom",
  forWhomHeading: "Three moments when a framework changes everything.",

  servicesTitle: "Services",
  servicesHeading: "Three ways of working together",

  packagesTitle: "Packages & prices",
  packagesHeading: "Prices shown, VAT included",
  mostChosen: "Most chosen",
  choose: "Choose",

  builderTitle: "Build your pathway",
  baseLabel: "Base package",
  extrasLabel: "Add, if useful",
  summaryTitle: "Your pathway",
  totalLabel: "Total, VAT included",
  totalLabelFranchise: "Total",
  builderSubmit: "Request this pathway",
  builderNote: "The payment link and the scheduling link arrive after confirmation — nothing is charged at this stage.",

  journeyTitle: "How it works",
  journeyHeading: "Three steps, no hidden commitment",

  aboutTitle: "About",

  wordsTitle: "Kind words",

  faqTitle: "Questions",
  faqHeading: "Before you start.",

  bookTitle: "First step",
  bookButton: "Book my free call",
  alreadyClient: "Already a client? Book your session",

  discoverySubject: "Free discovery call",
  pathwaySubject: "Pathway request",

  enterpriseLabel: "Enterprise no.",
  vatIncludedLine: "VAT included in listed prices",
  vatFranchiseLine: "No VAT charged — small-business franchise scheme",
  footerCredit: "NORD · by ALVOR"

}

}

};












































/* ============================================================

 THE ENGINE — you never need to touch below this line.

============================================================ */

let currentLanguage = CONFIG.defaultLanguage;

function texts() {
  return CONFIG.texts[currentLanguage];
}

/* Bilingual fields look like { fr: "...", en: "..." }.
   pick() returns the current language — and if the
   buyer only wrote one language, it uses that one.
   Nothing ever renders empty. */
function pick(field) {
  if (field === null || typeof field !== "object") {
    return field;
  }
  return field[currentLanguage] || field.fr || field.en || "";
}

function formatPrice(amount) {
  return "€" + amount;
}

function applyLanguage() {
  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    const key = element.getAttribute("data-i18n");
    if (texts()[key]) {
      element.textContent = texts()[key];
    }
  });

  document.querySelectorAll(".lang-switch button").forEach(function (button) {
    button.classList.toggle("active", button.getAttribute("data-lang") === currentLanguage);
  });

  buildHero();
  buildProof();
  buildForWhom();
  buildServices();
  buildPackages();
  buildBuilder();
  buildSteps();
  buildAbout();
  buildWords();
  buildFaq();
  buildBooking();
}

function buildHero() {
  document.getElementById("brandName").textContent = CONFIG.person.name;
  document.getElementById("heroKicker").textContent = pick(CONFIG.hero.kicker);
  document.getElementById("heroLine").textContent = pick(CONFIG.hero.line);
  document.getElementById("heroBody").textContent = pick(CONFIG.hero.body);
  document.getElementById("heroNote").textContent = pick(CONFIG.hero.note);

  const heroPhoto = document.getElementById("heroPhoto");
  heroPhoto.src = CONFIG.person.photo;
  heroPhoto.alt = CONFIG.person.name;
}

function buildProof() {
  const strip = document.getElementById("proofStrip");
  strip.innerHTML = "";

  CONFIG.proof.forEach(function (item) {
    const cell = document.createElement("div");

    const value = document.createElement("p");
    value.className = "proof-value";
    value.textContent = item.value;

    const label = document.createElement("p");
    label.className = "proof-label";
    label.textContent = pick(item.label);

    cell.appendChild(value);
    cell.appendChild(label);
    strip.appendChild(cell);
  });
}

function buildForWhom() {
  const list = document.getElementById("whomList");
  list.innerHTML = "";

  CONFIG.forWhom.forEach(function (item) {
    const cell = document.createElement("p");
    cell.className = "whom-item reveal";
    cell.textContent = pick(item);
    list.appendChild(cell);
  });
}

function buildServices() {
  const list = document.getElementById("serviceList");
  list.innerHTML = "";

  CONFIG.services.forEach(function (service, index) {
    const card = document.createElement("article");
    card.className = "service-card reveal";

    const number = document.createElement("p");
    number.className = "service-number";
    number.textContent = "0" + (index + 1);

    const title = document.createElement("h3");
    title.className = "service-title";
    title.textContent = pick(service.title);

    const text = document.createElement("p");
    text.className = "service-text";
    text.textContent = pick(service.text);

    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(text);
    list.appendChild(card);
  });
}

/* ——— Packages ——— */

function buildPackages() {
  const list = document.getElementById("packageList");
  list.innerHTML = "";

  CONFIG.packages.forEach(function (pack, index) {
    const card = document.createElement("article");
    card.className = "package-card reveal" + (pack.featured ? " featured" : "");

    const name = document.createElement("h3");
    name.className = "package-name";
    name.textContent = pick(pack.name);
    if (pack.featured) {
      const badge = document.createElement("span");
      badge.className = "package-badge";
      badge.textContent = texts().mostChosen;
      name.appendChild(badge);
    }

    const price = document.createElement("p");
    price.className = "package-price";
    price.textContent = formatPrice(pack.price);
    const per = document.createElement("span");
    per.className = "package-per";
    per.textContent = pick(pack.per);
    price.appendChild(per);

    const includes = document.createElement("ul");
    includes.className = "package-includes";
    pack.includes.forEach(function (line) {
      const item = document.createElement("li");
      item.textContent = pick(line);
      includes.appendChild(item);
    });

    const note = document.createElement("p");
    note.className = "package-note";
    note.textContent = pick(pack.note);

    const choose = document.createElement("a");
    choose.className = "package-choose";
    choose.textContent = texts().choose;
    if (pack.paymentLink) {
      choose.href = pack.paymentLink;
      choose.target = "_blank";
      choose.rel = "noopener";
    } else {
      choose.href = "#builder";
      choose.addEventListener("click", function () {
        selectBase(index);
      });
    }

    card.appendChild(name);
    card.appendChild(price);
    card.appendChild(includes);
    card.appendChild(note);
    card.appendChild(choose);
    list.appendChild(card);
  });
}

/* ——— Pathway builder ——— */

let selectedBase = CONFIG.packages.findIndex(function (pack) { return pack.featured; });
if (selectedBase < 0) { selectedBase = 0; }

function buildBuilder() {
  const baseBox = document.getElementById("builderBase");
  baseBox.innerHTML = "";

  CONFIG.packages.forEach(function (pack, index) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "base-option" + (index === selectedBase ? " selected" : "");

    const name = document.createElement("span");
    name.textContent = pick(pack.builderName);

    const price = document.createElement("span");
    price.className = "base-option-price";
    price.textContent = formatPrice(pack.price);

    option.appendChild(name);
    option.appendChild(price);
    option.addEventListener("click", function () {
      selectBase(index);
    });
    baseBox.appendChild(option);
  });

  const extrasBox = document.getElementById("builderExtras");
  extrasBox.innerHTML = "";

  CONFIG.extras.forEach(function (extra, index) {
    const label = document.createElement("label");
    label.className = "extra-option";

    const box = document.createElement("input");
    box.type = "checkbox";
    box.className = "extra-check";
    box.setAttribute("data-index", index);
    box.addEventListener("change", updateSummary);

    const main = document.createElement("span");
    main.className = "extra-option-main";

    const nameLine = document.createElement("span");
    nameLine.className = "extra-option-name";
    nameLine.textContent = pick(extra.name);

    const detailLine = document.createElement("span");
    detailLine.className = "extra-option-detail";
    detailLine.textContent = pick(extra.detail);

    main.appendChild(nameLine);
    main.appendChild(document.createElement("br"));
    main.appendChild(detailLine);

    const price = document.createElement("span");
    price.className = "extra-option-price";
    price.textContent = "+ " + formatPrice(extra.price);

    label.appendChild(box);
    label.appendChild(main);
    label.appendChild(price);
    extrasBox.appendChild(label);
  });

  updateSummary();
}

function selectBase(index) {
  selectedBase = index;
  document.querySelectorAll(".base-option").forEach(function (option, i) {
    option.classList.toggle("selected", i === index);
  });
  updateSummary();
}

function updateSummary() {
  const pack = CONFIG.packages[selectedBase];
  const lines = [pick(pack.builderName) + " — " + formatPrice(pack.price)];
  let total = pack.price;

  document.querySelectorAll(".extra-check").forEach(function (box) {
    if (box.checked) {
      const extra = CONFIG.extras[Number(box.getAttribute("data-index"))];
      total += extra.price;
      lines.push(pick(extra.name) + " — + " + formatPrice(extra.price));
    }
  });

  document.getElementById("builderSummary").textContent = lines.join("\n");
  document.getElementById("builderTotalLabel").textContent =
    CONFIG.legal.vatRegime === "franchise" ? texts().totalLabelFranchise : texts().totalLabel;
  document.getElementById("builderTotal").textContent = formatPrice(total);
}

/* ——— How it works ——— */

function buildSteps() {
  const list = document.getElementById("stepList");
  list.innerHTML = "";

  CONFIG.steps.forEach(function (step, index) {
    const card = document.createElement("article");
    card.className = "step-card reveal";

    const number = document.createElement("p");
    number.className = "step-number";
    number.textContent = index + 1;

    const title = document.createElement("h3");
    title.className = "step-title";
    title.textContent = pick(step.title);

    const text = document.createElement("p");
    text.className = "step-text";
    text.textContent = pick(step.text);

    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(text);
    list.appendChild(card);
  });
}

/* ——— About ——— */

function buildAbout() {
  const photo = document.getElementById("aboutPhoto");
  photo.src = CONFIG.about.photo;
  photo.alt = CONFIG.person.name;

  document.getElementById("aboutHeading").textContent = pick(CONFIG.about.heading);
  document.getElementById("aboutBody").textContent = pick(CONFIG.about.text);
  document.getElementById("aboutSignature").textContent = CONFIG.about.signature;

  const row = document.getElementById("chipRow");
  row.innerHTML = "";
  CONFIG.person.credentials.forEach(function (credential) {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = credential;
    row.appendChild(chip);
  });
}

/* ——— Kind words ——— */

function buildWords() {
  const list = document.getElementById("wordList");
  list.innerHTML = "";

  CONFIG.testimonials.forEach(function (word) {
    const block = document.createElement("blockquote");
    block.className = "reveal";

    const quote = document.createElement("p");
    quote.className = "word-quote";
    quote.textContent = "« " + pick(word.quote) + " »";

    const names = document.createElement("span");
    names.className = "word-names";
    names.textContent = word.name + " · " + pick(word.role);

    quote.appendChild(names);
    block.appendChild(quote);
    list.appendChild(block);
  });
}

/* ——— FAQ (one open at a time) ——— */

function buildFaq() {
  const list = document.getElementById("faqList");
  list.innerHTML = "";

  CONFIG.faq.forEach(function (item) {
    const details = document.createElement("details");
    details.className = "faq-item reveal";
    details.name = "faq";

    const summary = document.createElement("summary");
    summary.textContent = pick(item.question);

    const answer = document.createElement("p");
    answer.className = "faq-answer";
    answer.textContent = pick(item.answer);

    details.appendChild(summary);
    details.appendChild(answer);
    list.appendChild(details);
  });
}

/* ——— Booking & footer ——— */

function discoveryHref() {
  if (CONFIG.booking.discoveryUrl) {
    return CONFIG.booking.discoveryUrl;
  }
  return "mailto:" + CONFIG.person.email +
    "?subject=" + encodeURIComponent(texts().discoverySubject);
}

function buildBooking() {
  document.getElementById("bookingHeading").textContent = pick(CONFIG.booking.heading);
  document.getElementById("bookingBody").textContent = pick(CONFIG.booking.body);

  const button = document.getElementById("bookingButton");
  button.href = discoveryHref();
  if (CONFIG.booking.discoveryUrl) {
    button.target = "_blank";
    button.rel = "noopener";
  } else {
    button.removeAttribute("target");
  }

  const schedule = document.getElementById("scheduleLink");
  if (CONFIG.booking.scheduleUrl) {
    schedule.href = CONFIG.booking.scheduleUrl;
    schedule.target = "_blank";
    schedule.rel = "noopener";
    schedule.parentElement.style.display = "";
  } else {
    schedule.parentElement.style.display = "none";
  }

  document.getElementById("footerName").textContent = CONFIG.person.business;

  const vatLine = CONFIG.legal.vatRegime === "franchise" ? texts().vatFranchiseLine : texts().vatIncludedLine;
  document.getElementById("footerLegal").textContent =
    CONFIG.person.business + " · " + CONFIG.legal.address + " · " +
    texts().enterpriseLabel + ": " + CONFIG.legal.enterpriseNumber + " · " + vatLine;
}

/* ——— The builder's request arrives by email ——— */

function setupBuilderSubmit() {
  document.getElementById("builderSubmit").addEventListener("click", function () {
    const summary = document.getElementById("builderSummary").textContent;
    const total = document.getElementById("builderTotalLabel").textContent + ": " +
      document.getElementById("builderTotal").textContent;
    const body = summary + "\n\n" + total;
    window.location.href = "mailto:" + CONFIG.person.email +
      "?subject=" + encodeURIComponent(texts().pathwaySubject) +
      "&body=" + encodeURIComponent(body);
  });
}

/* ——— Small behaviours ——— */

function setupLanguageSwitch() {
  document.querySelectorAll(".lang-switch button").forEach(function (button) {
    button.addEventListener("click", function () {
      currentLanguage = button.getAttribute("data-lang");
      applyLanguage();
      setupReveal();
    });
  });
}

function setupHeader() {
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", function () {
    header.classList.toggle("scrolled", window.scrollY > 40);
  });
}

function setupReveal() {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal:not(.visible)").forEach(function (element) {
    observer.observe(element);
  });
}

function setupBackToTop() {
  const button = document.getElementById("backToTop");
  window.addEventListener("scroll", function () {
    button.classList.toggle("show", window.scrollY > 600);
  });
  button.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ——— Ignition ——— */

applyLanguage();
setupBuilderSubmit();
setupLanguageSwitch();
setupHeader();
setupReveal();
setupBackToTop();

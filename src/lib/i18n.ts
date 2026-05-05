export type Language = 'en' | 'it';

export const SUPPORTED_LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'it', label: 'IT' },
];

export const DEFAULT_LANGUAGE: Language = 'en';

const translations = {
  en: {
    // Header
    nav: {
      services: 'Services',
      dentists: 'Dentists',
      aboutUs: 'About Us',
      gallery: 'Gallery',
      bookAppointment: 'Book Appointment',
      ourStory: 'Our Story',
      ourTechnology: 'Our Technology',
      sameDayRestorations: 'Same Day Restorations',
      teledentistry: 'Teledentistry',
      teethWhitening: 'Teeth Whitening',
      invisalign: 'Invisalign',
      dentalImplants: 'Dental Implants',
    },
    // Footer
    footer: {
      tagline: 'Gentle, modern dental care for the whole family in Singapore.',
      openToday: 'Open Today · Mon–Sat 9am–9pm',
      services: 'Services',
      ourDentists: 'Our Dentists',
      aboutUs: 'About Us',
      contact: 'Contact',
      privacyPolicy: 'Privacy Policy',
      terms: 'Terms',
      copyright: '© 2026 SmileDental Pte. Ltd. · 12 Orchard Link, Singapore 238823',
    },
    // Hero Section
    hero: {
      cyclingWords: ['Confident', 'Healthy', 'Radiant', 'Beautiful', 'Bright'],
      headline1: 'Your',
      headline2: 'Smile Starts Here.',
      subtitle: 'From same-day restorations to teledentistry, we make exceptional dental care accessible, comfortable, and built around your schedule.',
      bookAppointment: 'Book Appointment',
      exploreServices: 'Explore Services',
      stats: [
        { value: '12,000+', label: 'Patients Treated' },
        { value: '15 yrs', label: 'Clinical Experience' },
        { value: '4.9★', label: 'Average Rating' },
      ],
    },
    // Services Section
    services: {
      sectionLabel: 'What We Offer',
      heading1: 'Dental care that fits',
      headingItalic: 'your life.',
      subheading: 'From routine check-ups to advanced restorations — all under one roof, with evening and weekend availability.',
      learnMore: 'Learn more',
      items: [
        {
          title: 'Same Day Restorations',
          description: 'Cracked, chipped, or lost a filling? We restore your tooth to full function in a single visit using CEREC technology — no temporaries, no second appointments.',
          tag: 'Most Popular',
        },
        {
          title: 'Teledentistry',
          description: 'Consult our dentists from home via secure video. Get prescriptions, triage emergencies, and plan treatments without leaving your sofa.',
          tag: 'Remote Care',
        },
        {
          title: 'Teeth Whitening',
          description: 'Professional-grade whitening that delivers results up to 8 shades brighter in 60 minutes, customised to your enamel sensitivity.',
          tag: 'Cosmetic',
        },
        {
          title: 'Invisalign',
          description: 'Straighten teeth discreetly with clear aligners. We provide full digital scanning, 3D treatment previews, and fortnightly progress check-ins.',
          tag: 'Orthodontics',
        },
        {
          title: 'Dental Implants',
          description: 'Permanent tooth replacement that looks, feels, and functions like your natural teeth — titanium-grade, lifetime guaranteed.',
          tag: 'Restorative',
        },
        {
          title: 'Emergency & Night Dentistry',
          description: 'Toothache at midnight? We offer evening and weekend emergency slots. Call our after-hours line and be seen within 2 hours.',
          tag: 'After Hours',
        },
      ],
    },
    // Dentists Section
    dentists: {
      sectionLabel: 'Our Team',
      heading1: 'Dentists who',
      headingItalic: 'listen.',
      subheading: 'Every dentist on our team is registered with the Singapore Dental Council and committed to continuous education.',
      viewProfile: 'View Profile',
    },
    // About Section
    about: {
      sectionLabel: 'Our Equipment',
      heading1: 'Technology that puts',
      headingItalic: 'you first.',
      subheading: 'We invest in clinical technology so that your visits are shorter, more comfortable, and more precise. Our clinic is equipped with tools typically found only in specialist centres — available to every patient, every day.',
      mohLicensed: 'MOH',
      mohLabel: 'Licensed Clinic',
      yearsServing: 'Years Serving SG',
      equipment: [
        { title: 'CEREC Same-Day CAD/CAM', desc: 'Mill ceramic crowns and inlays on-site in under 90 minutes.' },
        { title: '3D Cone Beam CT Scanner', desc: 'Full-mouth imaging with 80% less radiation than traditional CT.' },
        { title: 'Digital Impressions', desc: 'No more gooey molds — our iTero scanner captures your bite in seconds.' },
        { title: 'Hospital-Grade Sterilisation', desc: 'Class B autoclave sterilisation with documented traceability for every instrument.' },
      ],
    },
    // Testimonials Section
    testimonials: {
      sectionLabel: 'Patient Stories',
      heading1: 'Heard from',
      headingItalic: 'our patients.',
      verified: 'Verified',
      stats: [
        { value: '12,000+', label: 'Patients treated' },
        { value: '98%', label: 'Would recommend us' },
        { value: '4.9★', label: 'Google rating' },
        { value: '<2 hrs', label: 'Emergency response' },
      ],
    },
    // Contact Section
    contact: {
      sectionLabel: 'Get in Touch',
      heading1: 'Ready for your',
      headingItalic: 'best smile?',
      subheading: 'Book an appointment, ask a question, or request an emergency slot — we respond within 2 hours.',
      clinicDetails: 'Clinic Details',
      address: 'Address',
      phone: 'Phone',
      email: 'Email',
      hours: 'Hours',
      hoursValue: 'Mon–Fri: 9am–9pm\nSat: 9am–6pm\nEmergency: 24/7',
      directions: 'Directions',
      bookTitle: 'Book an Appointment',
      bookSubtitle: 'We respond within 2 hours',
      live: 'Live',
    },
    // Gallery Page
    gallery: {
      title: 'Smile Transformations',
      subtitle: 'Real patients, real results. Explore our before-and-after gallery to see what\'s possible.',
      filterAll: 'All',
      dragToCompare: '← Drag to compare →',
      before: 'BEFORE',
      after: 'AFTER',
      duration: 'Duration',
      treatment: 'Treatment',
      backHome: 'Back to Home',
    },
    // Service Page
    servicePage: {
      backToServices: 'Back to Services',
      bookAppointment: 'Book Appointment',
      whyChoose: 'Why Choose This Treatment',
      howItWorks: 'How It Works',
      faq: 'Frequently Asked Questions',
      gallery: 'Treatment Gallery',
      readyToStart: 'Ready to get started?',
      bookToday: 'Book Today',
      otherServices: 'Explore Other Services',
    },
    // Dentist Page
    dentistPage: {
      backToDentists: 'Back to Dentists',
      bookWith: 'Book with',
      experience: 'Experience',
      availability: 'Availability',
      languages: 'Languages',
      qualifications: 'Qualifications',
      areasOfExpertise: 'Areas of Expertise',
      funFact: 'Fun Fact',
      achievements: 'Achievements',
      bookAppointment: 'Book Appointment',
      meetOurTeam: 'Meet Our Full Team',
    },
    // About Us Page
    aboutPage: {
      ourStory: 'Our Story',
      ourTechnology: 'Our Technology',
      ourValues: 'Our Values',
      ourTeam: 'Our Team',
      awards: 'Awards & Recognition',
      backToHome: 'Back to Home',
      readMore: 'Read More',
    },
    // Not Found
    notFound: {
      title: 'Page Not Found',
      subtitle: 'The page you are looking for does not exist.',
      backHome: 'Back to Home',
    },
  },
  it: {
    // Header
    nav: {
      services: 'Servizi',
      dentists: 'Dentisti',
      aboutUs: 'Chi Siamo',
      gallery: 'Galleria',
      bookAppointment: 'Prenota Appuntamento',
      ourStory: 'La Nostra Storia',
      ourTechnology: 'La Nostra Tecnologia',
      sameDayRestorations: 'Restauri in Giornata',
      teledentistry: 'Teledentistica',
      teethWhitening: 'Sbiancamento Denti',
      invisalign: 'Invisalign',
      dentalImplants: 'Impianti Dentali',
    },
    // Footer
    footer: {
      tagline: 'Cure dentistiche delicate e moderne per tutta la famiglia a Singapore.',
      openToday: 'Aperto Oggi · Lun–Sab 9:00–21:00',
      services: 'Servizi',
      ourDentists: 'I Nostri Dentisti',
      aboutUs: 'Chi Siamo',
      contact: 'Contatti',
      privacyPolicy: 'Privacy Policy',
      terms: 'Termini',
      copyright: '© 2026 SmileDental Pte. Ltd. · 12 Orchard Link, Singapore 238823',
    },
    // Hero Section
    hero: {
      cyclingWords: ['Sicuro', 'Sano', 'Radioso', 'Bello', 'Luminoso'],
      headline1: 'Il Tuo',
      headline2: 'Sorriso Inizia Qui.',
      subtitle: 'Dai restauri in giornata alla teledentistica, rendiamo le cure dentistiche eccezionali accessibili, confortevoli e costruite intorno alla tua agenda.',
      bookAppointment: 'Prenota Appuntamento',
      exploreServices: 'Esplora i Servizi',
      stats: [
        { value: '12.000+', label: 'Pazienti Trattati' },
        { value: '15 anni', label: 'Esperienza Clinica' },
        { value: '4.9★', label: 'Valutazione Media' },
      ],
    },
    // Services Section
    services: {
      sectionLabel: 'Cosa Offriamo',
      heading1: 'Cure dentistiche che si adattano',
      headingItalic: 'alla tua vita.',
      subheading: 'Dai controlli di routine ai restauri avanzati — tutto sotto un unico tetto, con disponibilità serale e nel fine settimana.',
      learnMore: 'Scopri di più',
      items: [
        {
          title: 'Restauri in Giornata',
          description: 'Dente incrinato, scheggiato o otturazione persa? Ripristiniamo il tuo dente in piena funzione in una sola visita con la tecnologia CEREC — nessun provvisorio, nessun secondo appuntamento.',
          tag: 'Più Richiesto',
        },
        {
          title: 'Teledentistica',
          description: 'Consulta i nostri dentisti da casa tramite video sicuro. Ricevi prescrizioni, gestisci le emergenze e pianifica i trattamenti senza uscire di casa.',
          tag: 'Cura Remota',
        },
        {
          title: 'Sbiancamento Denti',
          description: 'Sbiancamento professionale che offre risultati fino a 8 tonalità più bianche in 60 minuti, personalizzato per la sensibilità del tuo smalto.',
          tag: 'Estetico',
        },
        {
          title: 'Invisalign',
          description: 'Raddrizza i denti in modo discreto con gli allineatori trasparenti. Offriamo scansione digitale completa, anteprime del trattamento 3D e controlli quindicinali.',
          tag: 'Ortodonzia',
        },
        {
          title: 'Impianti Dentali',
          description: 'Sostituzione permanente del dente che sembra, si sente e funziona come i tuoi denti naturali — qualità titanio, garanzia a vita.',
          tag: 'Restaurativo',
        },
        {
          title: 'Odontoiatria d\'Urgenza e Notturna',
          description: 'Mal di denti a mezzanotte? Offriamo slot di emergenza serali e nel fine settimana. Chiama la nostra linea fuori orario e sarai visitato entro 2 ore.',
          tag: 'Fuori Orario',
        },
      ],
    },
    // Dentists Section
    dentists: {
      sectionLabel: 'Il Nostro Team',
      heading1: 'Dentisti che',
      headingItalic: 'ascoltano.',
      subheading: 'Ogni dentista del nostro team è registrato presso il Singapore Dental Council e impegnato nella formazione continua.',
      viewProfile: 'Vedi Profilo',
    },
    // About Section
    about: {
      sectionLabel: 'Le Nostre Attrezzature',
      heading1: 'Tecnologia che mette',
      headingItalic: 'te al primo posto.',
      subheading: 'Investiamo in tecnologia clinica affinché le tue visite siano più brevi, più confortevoli e più precise. La nostra clinica è dotata di strumenti tipicamente disponibili solo nei centri specialistici — a disposizione di ogni paziente, ogni giorno.',
      mohLicensed: 'MOH',
      mohLabel: 'Clinica Autorizzata',
      yearsServing: 'Anni di Servizio a SG',
      equipment: [
        { title: 'CEREC CAD/CAM in Giornata', desc: 'Fresatura di corone e intarsi in ceramica in loco in meno di 90 minuti.' },
        { title: 'Scanner TC Cone Beam 3D', desc: 'Imaging completo della bocca con l\'80% di radiazioni in meno rispetto alla TC tradizionale.' },
        { title: 'Impronte Digitali', desc: 'Niente più calchi — il nostro scanner iTero cattura il tuo morso in pochi secondi.' },
        { title: 'Sterilizzazione di Grado Ospedaliero', desc: 'Sterilizzazione in autoclave di classe B con tracciabilità documentata per ogni strumento.' },
      ],
    },
    // Testimonials Section
    testimonials: {
      sectionLabel: 'Storie dei Pazienti',
      heading1: 'Raccontato dai',
      headingItalic: 'nostri pazienti.',
      verified: 'Verificato',
      stats: [
        { value: '12.000+', label: 'Pazienti trattati' },
        { value: '98%', label: 'Ci consiglierebbe' },
        { value: '4.9★', label: 'Valutazione Google' },
        { value: '<2 ore', label: 'Risposta emergenze' },
      ],
    },
    // Contact Section
    contact: {
      sectionLabel: 'Contattaci',
      heading1: 'Pronto per il tuo',
      headingItalic: 'miglior sorriso?',
      subheading: 'Prenota un appuntamento, fai una domanda o richiedi uno slot di emergenza — rispondiamo entro 2 ore.',
      clinicDetails: 'Dettagli Clinica',
      address: 'Indirizzo',
      phone: 'Telefono',
      email: 'Email',
      hours: 'Orari',
      hoursValue: 'Lun–Ven: 9:00–21:00\nSab: 9:00–18:00\nEmergenza: 24/7',
      directions: 'Indicazioni',
      bookTitle: 'Prenota un Appuntamento',
      bookSubtitle: 'Rispondiamo entro 2 ore',
      live: 'Live',
    },
    // Gallery Page
    gallery: {
      title: 'Trasformazioni del Sorriso',
      subtitle: 'Pazienti reali, risultati reali. Esplora la nostra galleria prima e dopo per vedere cosa è possibile.',
      filterAll: 'Tutti',
      dragToCompare: '← Trascina per confrontare →',
      before: 'PRIMA',
      after: 'DOPO',
      duration: 'Durata',
      treatment: 'Trattamento',
      backHome: 'Torna alla Home',
    },
    // Service Page
    servicePage: {
      backToServices: 'Torna ai Servizi',
      bookAppointment: 'Prenota Appuntamento',
      whyChoose: 'Perché Scegliere Questo Trattamento',
      howItWorks: 'Come Funziona',
      faq: 'Domande Frequenti',
      gallery: 'Galleria del Trattamento',
      readyToStart: 'Pronto per iniziare?',
      bookToday: 'Prenota Oggi',
      otherServices: 'Esplora Altri Servizi',
    },
    // Dentist Page
    dentistPage: {
      backToDentists: 'Torna ai Dentisti',
      bookWith: 'Prenota con',
      experience: 'Esperienza',
      availability: 'Disponibilità',
      languages: 'Lingue',
      qualifications: 'Qualifiche',
      areasOfExpertise: 'Aree di Competenza',
      funFact: 'Curiosità',
      achievements: 'Riconoscimenti',
      bookAppointment: 'Prenota Appuntamento',
      meetOurTeam: 'Incontra il Nostro Team',
    },
    // About Us Page
    aboutPage: {
      ourStory: 'La Nostra Storia',
      ourTechnology: 'La Nostra Tecnologia',
      ourValues: 'I Nostri Valori',
      ourTeam: 'Il Nostro Team',
      awards: 'Premi e Riconoscimenti',
      backToHome: 'Torna alla Home',
      readMore: 'Leggi di Più',
    },
    // Not Found
    notFound: {
      title: 'Pagina Non Trovata',
      subtitle: 'La pagina che stai cercando non esiste.',
      backHome: 'Torna alla Home',
    },
  },
};

export type Translations = typeof translations.en;

export function getTranslations(lang: Language): Translations {
  return translations[lang] ?? translations.en;
}

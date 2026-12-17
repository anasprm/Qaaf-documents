// ---------------------------------------------------------------------------
// Qaaf Documents Clearing Services — site content (English + Arabic)
// Edit text here; build.mjs regenerates every page.
// Anything marked CONFIRM in README.md should be checked with the owner.
// ---------------------------------------------------------------------------

export const site = {
  name: 'Qaaf Documents Clearing Services',
  nameAr: 'قاف لتخليص المعاملات',
  licence: '1529320',
  authority: 'Dubai Department of Economy and Tourism (DET)',
  authorityAr: 'دائرة الاقتصاد والسياحة – دبي',
  phoneLandline: '+971 4 553 3042',
  phoneLandlineHref: '+97145533042',
  phoneMobile: '+971 52 111 3478',
  phoneMobileHref: '+971521113478',
  whatsappNumber: '971521113478',
  email: 'info@qaafdxb.ae',
  maps:
    'https://www.google.com/maps/search/?api=1&query=Qaaf+Documents+Clearing+Services&query_place_id=ChIJewTn7xldXz4RQISoUL0HO9c',
  mapEmbed:
    'https://www.google.com/maps?q=25.2783594,55.3461074&z=17&output=embed',
  streetViewEmbed:
    'https://www.google.com/maps/embed?pb=!4v1796925531495!6m8!1m7!1sAh35TUKM7rMecJaOUCXvjg!2m2!1d25.27814294453119!2d55.34592406343457!3f0!4f0!5f0.4000000000000002',
  streetViewUrl:
    'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=25.2781429%2C55.3459241',
  geo: { lat: 25.2783594, lng: 55.3461074 },
  domain: 'qaafdocuments.vercel.app',
  established: '2025',
  googleSiteVerification: '39Ibl896NN3AfOH2',
  googleVerification: '39Ibl896NN3AfOH2',
  google_verification: '39Ibl896NN3AfOH2',
  verification: '39Ibl896NN3AfOH2',
};

export const servicePricing = {
  visa: { type: 'quote', minimum: null, maximum: null, currency: 'AED', approved: false },
  eid: { type: 'quote', minimum: null, maximum: null, currency: 'AED', approved: false },
  labour: { type: 'quote', minimum: null, maximum: null, currency: 'AED', approved: false },
  business: { type: 'quote', minimum: null, maximum: null, currency: 'AED', approved: false },
  attestation: { type: 'quote', minimum: null, maximum: null, currency: 'AED', approved: false },
  pro: { type: 'quote', minimum: null, maximum: null, currency: 'AED', approved: false },
};

// WhatsApp deep link with a pre-filled message per language
export const wa = (text) =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

// ---------------------------------------------------------------------------

const en = {
  locale: 'en_AE',
  dir: 'ltr',
  htmlLang: 'en',
  switchLabel: 'العربية',
  brandLine: 'Documents Clearing & Typing · Deira, Dubai',

  nav: {
    home: 'Home',
    services: 'Services',
    visa: 'Visa & Emirates ID',
    business: 'Business setup',
    businessPro: 'Business PRO',
    how: 'How it works',
    attestation: 'Attestation',
    deira: 'Deira centre',
    visit: 'Visit us',
    about: 'About',
    contact: 'Contact',
    appointment: 'Consultation',
    privacy: 'Privacy',
    terms: 'Terms',
    menu: 'Menu',
    close: 'Close',
  },

  ui: {
    call: 'Call',
    callNow: 'Call 04 553 3042',
    whatsapp: 'WhatsApp',
    whatsappQuote: 'Get a quote on WhatsApp',
    sendWhatsApp: 'Send on WhatsApp',
    directions: 'Get directions',
    openMaps: 'Open in Google Maps',
    readMore: 'Read more',
    allServices: 'All services',
    talkToUs: 'Talk to us',
    backHome: 'Back to home',
    skip: 'Skip to content',
    hours: 'Opening hours',
    address: 'Address',
    phone: 'Phone',
    email: 'Email',
    licence: 'Trade licence',
    openNow: 'Open Now',
    closedNow: 'Closed Now · Opens 9:00 AM',
    closesAt: 'Closes',
    copyAddress: 'Copy address',
    copied: 'Address copied',
    copyAddressError: 'Could not copy the address. Please copy it manually.',
    askAbout: 'Ask about this',
    chatOnWhatsApp: 'Chat on WhatsApp',
    checkedCount: 'selected',
    pricingLabel: 'Request a Quote',
    serviceSearch: 'Find a service',
    serviceSearchHint: 'Search by service, authority or document',
    servicesCount: 'services',
    noServicesFound: 'No matching service. Contact us and we will point you in the right direction.',
    faqLede:
      'If your question is not here, send it on WhatsApp with the document type. You will get the form, the fee and the list of papers in one reply.',
    faqMessage: 'Hello Qaaf, I have a question about my documents.',
    faqEyebrow: 'Questions',
    formNote:
      'This form opens WhatsApp with your details filled in. Nothing is stored on this website.',
  },

  trust: {
    licensed: 'Licensed by Dubai DET',
    licenceShort: 'DET licence',
    serviceCount: '6',
    servicesLabel: 'Service categories',
    googleReviews: 'Google reviews',
    customerCount: 1400,
    customerCountLabel: 'Customers served',
    secondCustomerCount: 532,
    secondCustomerCountLabel: 'Business statistic',
    bilingual: 'Arabic & English',
    languageShort: 'Languages',
    location: 'Hor Al Anz, Deira',
    districtShort: 'District',
    metroShort: 'Abu Hail Metro',
    metroValue: '3 min',
  },

  authorities: {
    title: 'Authorities we file with',
    note: 'Typed, submitted and followed up through the channel each body recognises.',
    items: [
      { code: 'GDRFA', name: 'Residency & entry permits', icon: 'passport' },
      { code: 'ICP', name: 'Emirates ID', icon: 'id' },
      { code: 'MOHRE', name: 'Labour & work permits', icon: 'briefcase' },
      { code: 'DET', name: 'Trade licences', icon: 'building' },
      { code: 'MOFA', name: 'Attestation', icon: 'stamp' },
      { code: 'DHA', name: 'Medical typing', icon: 'medical' },
      { code: 'EJARI', name: 'Tenancy registration', icon: 'folder' },
      { code: 'COURTS', name: 'Notary & power of attorney', icon: 'scale' },
    ],
  },

  quickQuote: {
    title: 'Get a Quick Quote',
    name: 'Your name',
    namePlaceholder: 'Enter your name',
    nameError: 'Enter at least 2 characters for your name.',
    service: 'Service needed',
    servicePlaceholder: 'Choose a service',
    serviceError: 'Choose a service.',
    services: [
      { value: 'visa', label: 'Visa / Residency' },
      { value: 'emirates-id', label: 'Emirates ID' },
      { value: 'labour', label: 'Labour / MOHRE' },
      { value: 'trade', label: 'Trade License / Ejari' },
      { value: 'attestation', label: 'Attestation / MOFA' },
      { value: 'other', label: 'Other PRO' },
    ],
    urgency: 'Urgency',
    standard: 'Standard',
    note: 'Urgent requests depend on the service and availability. We will confirm timing before starting.',
    submit: 'Get quote on WhatsApp',
    express: 'Urgent / time-sensitive',
    messageGreeting: 'Hello Qaaf Documents, my name is',
    messageQuote: 'I need a quote for',
    fallback: 'If WhatsApp did not open, use this link.',
    fallbackOpen: 'Open WhatsApp',
  },

  corporate: {
    eyebrow: 'For Dubai businesses',
    title: 'Running a Business in Dubai? Monthly PRO & Corporate Paperwork Packages',
    body: 'Keep routine government paperwork moving with one local point of contact and predictable monthly support.',
    items: [
      'Employee visas and renewals',
      'Labour quotas and MOHRE paperwork',
      'Trade licence renewals',
      'Ejari and tenancy follow-up',
    ],
    cta: 'Inquire for Corporate Rates',
    message: 'Hello Qaaf Documents, I would like to inquire about monthly PRO and corporate paperwork packages.',
  },

  governmentHub: {
    eyebrow: 'Official portals',
    title: 'UAE Government Status & Service Links',
    note: 'Use official portals to check your application or status:',
    items: {
      icp: { name: 'ICP Smart Services', detail: 'Emirates ID & visa validity' },
      gdrfa: { name: 'GDRFA Dubai', detail: 'Entry permit & residency status' },
      mohre: { name: 'MOHRE', detail: 'Labour card & offer letter checks' },
    },
    help: 'Need help clearing a fine or typing an application?',
    helpCta: 'Message us on WhatsApp',
    helpMessage: 'Hello Qaaf, I need help checking a fine or typing an application.',
  },

  assistant: {
    launcher: 'Ask Qaaf AI · Visa & PRO Help',
    title: 'Qaaf AI Typing & PRO Assistant',
    subtitle: 'Available 24/7 · English and Arabic',
    assistantName: 'Qaaf AI',
    you: 'You',
    close: 'Close assistant',
    conversation: 'Assistant conversation',
    privacy:
      'General guidance only. Do not share passport or Emirates ID numbers, OTPs, payment details, or upload documents. Messages go to Google Gemini for replies. Lead details are sent to Qaaf only if you opt in below; this website does not save chat history.',
    intro: 'Ask a paperwork question or start with one of these:',
    startersLabel: 'Sample questions',
    starters: [
      'I want to cancel my labour contract, what do I need?',
      'What documents are needed to bring my family to Dubai?',
      'How do I renew my Emirates ID?',
    ],
    inputLabel: 'Your question',
    placeholder: 'Ask about visas, Emirates ID, labour, trade licences or attestation',
    send: 'Send',
    thinking: 'Qaaf AI is preparing a reply…',
    yes: 'Yes, handle it for me',
    another: 'Ask another question',
    leadTitle: 'Let’s connect you with Qaaf',
    leadDescription:
      'Your details will be added to a WhatsApp draft. You can also opt in below to send them to Qaaf’s staff webhook for follow-up.',
    fullName: 'Full name',
    phone: 'UAE mobile / WhatsApp number',
    phonePlaceholder: '05X XXX XXXX or +971 5X XXX XXXX',
    notes: 'Preferred contact method, time or notes (optional)',
    notesPlaceholder: 'For example: Call me after 5 PM',
    nameError: 'Enter at least 2 characters for your name.',
    phoneError: 'Enter a valid UAE mobile number.',
    leadSubmit: 'Prepare WhatsApp handoff',
    backupConsent:
      'Also send my name, mobile number, inquiry and notes to Qaaf for follow-up.',
    backupPending: 'Sending the optional lead backup…',
    backupSuccess: 'Lead backup sent to the team. Continue in WhatsApp to complete the handoff.',
    backupFailure: 'Lead backup is unavailable. Please continue with the WhatsApp handoff.',
    error: 'The AI assistant could not answer right now. Please try again or contact our team on WhatsApp.',
    support: 'Message Qaaf on WhatsApp',
    supportMessage: 'Hello Qaaf, I need help with a UAE paperwork question.',
    successTitle: 'Your details are ready to send',
    successBody: 'WhatsApp should open in a new tab. If it does not, use the button below.',
    handoff: 'Open WhatsApp to Connect with Staff Now',
    nameLabel: 'Name',
    phoneLabel: 'Phone',
    inquiryLabel: 'Inquiry',
    notesLabel: 'Notes',
    noNotes: 'None',
    handoffClosing:
      'Hello Qaaf team, I spoke with your website AI assistant and want to proceed with this service.',
  },

  home: {
    title: 'Qaaf Documents Clearing Services | Typing Centre in Deira, Dubai',
    description:
      'Licensed typing centre and documents clearing in Hor Al Anz, Deira, Dubai. Visa, Emirates ID, labour, trade licence and MOFA attestation. Quote on WhatsApp.',
    eyebrow: 'Licensed by Dubai DET · Licence 1529320',
    h1: 'Dubai paperwork,<br>handled with clarity.',
    lede:
      'Qaaf Documents Clearing Services is a licensed typing and PRO centre in Hor Al Anz, Deira. We prepare visas, Emirates ID applications, labour contracts, trade licences and attestation in Arabic and English, check them against the authority’s format, and submit them for you.',
    ctaPrimary: 'Request a Quote',
    ctaSecondary: 'Explore Services',
    ctaCall: 'Call 04 553 3042',
    micro:
      'Walk in, or send a photo of your document on WhatsApp · We confirm the service steps and fee before starting',
    heroCardTitle: 'Service menu',
    heroCardItems: [
      'Visa renewal & cancellation',
      'Emirates ID renewal',
      'Labour contract typing',
      'Trade licence renewal',
      'MOFA attestation',
      'Power of attorney',
    ],
    heroCardFoot: 'Open Monday–Saturday, 9:00–19:00 · Sunday closed',
    officeCardLabel: 'Visit our Deira office',
    officeCardTitle: 'A local typing centre, with a real address.',
    officeCardAction: 'Plan your visit',
    officeLocationShort: 'Hor Al Anz East, Deira, Dubai',
    officeShowcaseAlt: "Illustration of a typing centre storefront, not a photograph of Qaaf's office",
    officeShowcaseCaption: 'Office illustration · not a photograph',
    officeShowcaseLink: 'View Street View · captured October 2022',
    ticket: {
      feeLabel: 'Typing fee',
      feeValue: 'Quoted before we start',
      stamp: 'QAAF',
      cta: 'WhatsApp us',
    },

    servicesTitle: 'What we handle',
    servicesLede:
      'One counter for the paperwork that sits between you and a government approval. If you are unsure which form you need, send us the document and we will advise you.',
    servicesCta: 'See all services and document checklists',

    stepsTitle: 'How it works',
    stepsLede: 'Three steps, no queues to work out on your own.',
    steps: [
      {
        title: 'Send it, or bring it in',
        body:
          'WhatsApp a clear photo or scan of your document, or walk into the office in Hor Al Anz. You get the typing fee before work starts. Government fees are quoted separately at cost.',
      },
      {
        title: 'We type and check',
        body:
          'Forms are prepared in Arabic and English to the receiving authority’s format, then checked line by line for the small errors that get applications returned.',
      },
      {
        title: 'Submitted, with the receipt',
        body:
          'We submit through the right channel: GDRFA/Amer, ICP, MOHRE/Tawjeeh, DET or the municipality. We then give you the receipt and reference number.',
      },
    ],

    whyTitle: 'Why clients stay with Qaaf',
    whyLede:
      'A local Deira office with clear service steps, fee information and a direct way to get in touch.',
    why: [
      {
        title: 'Licensed and local',
        body:
          'Registered with Dubai DET under trade licence 1529320, Qaaf has an office you can walk into.',
      },
      {
        title: 'Arabic and English, first time',
        body:
          'Every form is prepared in both languages where the authority requires it, and checked before submission. Rejections usually come from one wrong field.',
      },
      {
        title: 'Timelines confirmed first',
        body:
          'Timing depends on the service and the relevant authority. We confirm what to expect before starting, without promising an approval date.',
      },
      {
        title: 'Fees you can see',
        body:
          'The typing fee is quoted before we start. Government fees are passed through at cost with the receipt, so nothing appears later.',
      },
    ],

    reviews: {
      eyebrow: 'Google reviews',
      title: 'Trusted by the people we help',
      lede: 'See the rating customers have shared on Qaaf’s Google profile.',
      businessName: 'Qaaf Documents Clearing Services',
      ratingAccessible: 'Rated {rating} out of 5 based on {count} Google reviews',
      reviewsLabel: 'Google reviews',
      profileChecked: 'Profile last checked',
      readAll: 'Read all reviews on Google',
      collectionLabel: 'Google customer reviews',
      emptyTitle: 'Read the original customer feedback',
      emptyBody:
        'Individual review text is not published on this website. Visit Qaaf’s Google profile for customers’ original posts and the latest profile information.',
      ratingLabel: '{rating} out of 5 stars',
      viewOnGoogle: 'View on Google',
    },

    visitTitle: 'Find us in Hor Al Anz',
    visitBody:
      'Shop M10 is on the mezzanine floor of Al Habtoor Building, on Abu Hail Street. It is about three minutes on foot from Abu Hail Metro Station. Walk-ins are welcome. Sending documents ahead on WhatsApp can save a trip.',
    faqTitle: 'Common questions',
    faq: [
      {
        q: 'What does a typing centre actually do?',
        a: 'It prepares and submits official forms for visas, Emirates ID, labour, licensing and attestation in the exact format each authority requires. You bring the documents. The centre handles data entry, Arabic and English wording, the compliance check and submission.',
      },
      {
        q: 'Do I have to visit in person?',
        a: 'For typing and most submissions, no. Send clear photos or scans on WhatsApp and we confirm the form, the fee and the documents. Originals are only needed where the authority requires them, such as notarisation, biometrics or MOFA.',
      },
      {
        q: 'How much does it cost?',
        a: 'The typing fee depends on the form and how many pages it runs to. You get that figure before we start, and government fees are quoted separately at cost, with the receipt. There is no charge for asking.',
      },
      {
        q: 'How long will it take?',
        a: 'Timing depends on the service, document and workload. We confirm an estimate before starting; multi-step transactions may also depend on the authority.',
      },
      {
        q: 'What should I bring?',
        a: 'Passport copy, current visa or entry permit, and any sponsor or company documents that apply. For Emirates ID renewals, the existing card. Message us first and we will confirm the exact list so you only make one trip.',
      },
      {
        q: 'Are you licensed, and which authorities do you deal with?',
        a: 'Qaaf is licensed by Dubai DET under trade licence 1529320. We prepare and submit for GDRFA/Amer (residency), ICP (Emirates ID), MOHRE/Tawjeeh (labour), DET and municipality (licensing), and MOFA (attestation).',
      },
    ],
    ctaTitle: 'Tell us what you need typed',
    ctaBody:
      'Send the document type on WhatsApp and you will get the exact form, the turnaround and a quote, usually within the hour during opening times.',
    ctaNote: 'No payment to get a quote. Government fees are always quoted separately.',
  },

  services: {
    title: 'Services & Document Checklists | Qaaf Documents Clearing, Deira',
    description:
      'Visa and Emirates ID typing, labour contracts, trade licences, MOFA attestation and PRO support in Deira, Dubai. Document checklists and WhatsApp quotes.',
    eyebrow: 'Services',
    h1: 'Everything the form needs,<br>in one place.',
    lede:
      'Qaaf handles individual forms and full chains. Below is what each service covers and what to bring, so you only make one trip. If your case is not listed, ask. Most Deira paperwork passes through this office at some point.',
    items: [
      {
        id: 'visa',
        icon: 'passport',
        title: 'Visa & residency typing',
        tag: 'GDRFA · Amer',
        body:
          'New residence visas, renewals, cancellations, status change and family sponsorship applications, typed to GDRFA/Amer format and submitted through the authorised channel.',
        list: [
          'New residence visa and entry permit applications',
          'Visa renewal, cancellation and status change',
          'Family sponsorship: spouse, children and parents',
          'Visa for widows and divorced women (1-year extension guidance)',
          'Entry permit and status adjustment support',
        ],
        bring: 'Passport copy, current visa or entry permit, sponsor’s passport and visa, Emirates ID copies, photographs where required.',
        link: { label: 'Visa & Emirates ID detail', href: 'visa-emirates-id' },
      },
      {
        id: 'eid',
        icon: 'id',
        title: 'Emirates ID typing',
        tag: 'ICP',
        body:
          'New, renewal, replacement and lost-card Emirates ID applications on the ICP system, with biometrics appointment guidance where it is required.',
        list: [
          'New Emirates ID applications',
          'Renewal and replacement (lost, damaged, stolen)',
          'Data correction and status updates',
          'Biometrics appointment guidance',
        ],
        bring: 'Passport, visa page, existing Emirates ID for renewals, and the police report for a lost card.',
        link: { label: 'Visa & Emirates ID detail', href: 'visa-emirates-id' },
      },
      {
        id: 'labour',
        icon: 'briefcase',
        title: 'Labour & MOHRE / Tawjeeh',
        tag: 'MOHRE',
        body:
          'Offer letters, labour contracts, work permits, contract amendments and quota paperwork prepared in the bilingual format MOHRE requires.',
        list: [
          'Offer letters and labour contracts',
          'New work permits and quota applications',
          'Contract amendments and renewals',
          'Tawjeeh and Tasheel transactions',
          'Labour cancellation support',
        ],
        bring: 'Company trade licence and establishment card, employee passport and visa copies, signed offer letter.',
      },
      {
        id: 'business',
        icon: 'building',
        title: 'Trade licence & business setup',
        tag: 'DET',
        body:
          'New trade licences, renewals, amendments, initial approvals and Ejari. Services range from a starter licence to an operating company with a bank account.',
        list: [
          'New trade licence: mainland and free zone guidance',
          'Licence renewal and amendment',
          'Initial approval, trade name and activity selection',
          'Ejari and tenancy contract registration',
          'Bank account opening support',
        ],
        bring: 'Passport and visa copies of owners, proposed trade name and activities, tenancy contract or Ejari, and any existing licence for renewals.',
        link: { label: 'Business setup detail', href: 'business-setup' },
      },
      {
        id: 'attestation',
        icon: 'stamp',
        title: 'Attestation & MOFA',
        tag: 'MOFA · Embassy',
        body:
          'Educational, commercial and personal documents through embassy and MOFA attestation. We cover the full legalisation chain for use inside or outside the UAE.',
        list: [
          'Degree, diploma, marksheet and school certificates',
          'Marriage, birth and police clearance certificates',
          'Powers of attorney, MOA, invoices and agreements',
          'Embassy attestation and MOFA stamping',
          'Certified true copies where required',
        ],
        bring: 'The original document, earlier attestation stamps already completed, and a copy of your passport and visa.',
        link: { label: 'Attestation detail', href: 'attestation' },
      },
      {
        id: 'pro',
        icon: 'folder',
        title: 'Document clearing & PRO support',
        tag: 'PRO',
        body:
          'For other transactions: powers of attorney, notarisation, medical typing, lost-passport guidance and company documents. We handle the route from start to finish.',
        list: [
          'Power of attorney and MOA preparation',
          'Notarisation and legal translation coordination',
          'DHA medical typing and medical fitness support',
          'Lost passport reporting guidance',
          'Company document clearing and renewals',
        ],
        bring: 'Send us the document on WhatsApp. We will confirm the checklist for the transaction.',
      },
    ],
    checklistTitle: 'One checklist, one trip',
    checklistBody:
      'The most common reason a Deira application bounces is a missing page, not a wrong form. Message us before you come in and we will confirm exactly what to bring for your case.',
    checklist: {
      title: 'Check Required Documents Before You Visit',
      lede:
        'Choose a service to see a practical starting list. Requirements vary by case and authority, so we will confirm the exact documents before you visit.',
      serviceLabel: 'Select a service',
      servicePlaceholder: 'Choose a UAE typing service',
      serviceLegend: 'Common documents for this service',
      docsLabel: 'Documents I have',
      copyCta: 'Copy Checklist',
      whatsappCta: 'Send Checklist to My WhatsApp',
      copied: 'Checklist copied!',
      copyError: 'Could not copy the checklist. Please select and copy it manually.',
      cta: 'Send Checklist to My WhatsApp',
      clear: 'Clear all',
      chooseService: 'Choose a service first.',
      chooseDocument: 'Select at least one document you already have.',
      handoffFallback: 'If WhatsApp did not open, use this direct checklist link.',
      handoffOpen: 'Open WhatsApp',
      countLabel: 'documents selected',
      messageTitle: 'Hello Qaaf, I am preparing documents for:',
      messageTail: 'Please confirm what else is required for my case.',
      services: [
        {
          value: 'family-visa',
          name: 'New Family / Dependent Visa',
          items: [
            'Applicant passport copy',
            'Sponsor passport and residence visa copy',
            'Sponsor Emirates ID copy',
            'Attested marriage or birth certificate, as applicable',
            'Ejari or tenancy contract',
            'Salary certificate or labour contract',
            'Recent white-background photo',
          ],
        },
        {
          value: 'residence-renewal',
          name: 'Residence Visa Renewal',
          items: [
            'Applicant passport copy',
            'Current residence visa copy',
            'Emirates ID copy (front and back)',
            'Sponsor passport and visa copy',
            'Recent white-background photo',
            'Medical fitness result, if required',
          ],
        },
        {
          value: 'emirates-id',
          name: 'Emirates ID Renewal / Replacement',
          items: [
            'Passport copy',
            'Residence visa copy',
            'Current Emirates ID, if available',
            'Recent white-background photo',
            'Police report for a lost card, if applicable',
            'Parent or guardian Emirates ID for a child, if applicable',
          ],
        },
        {
          value: 'trade-license',
          name: 'New Trade License / Company Setup',
          items: [
            'Passport copies for owners and partners',
            'Emirates ID and visa copies, if available',
            'Proposed trade names and business activities',
            'Ejari or tenancy details, if already arranged',
            'MOA or shareholder details, if applicable',
          ],
        },
        {
          value: 'attestation',
          name: 'MOFA & Embassy Document Attestation',
          items: [
            'Original document',
            'Passport or Emirates ID copy',
            'Previous attestation stamps, if any',
            'Arabic or English translation, if required',
            'Destination country and intended use',
          ],
        },
        {
          value: 'mohre',
          name: 'Labour Contract / Work Permit (MOHRE)',
          items: [
            'Passport copy',
            'Emirates ID and residence visa copy',
            'Signed job offer or labour contract',
            'Employer trade licence and establishment details',
            'Recent white-background photo',
          ],
        },
      ],
    },
    faqTitle: 'Service questions',
    faq: [
      {
        q: 'I do not know which form I need. Can you tell me?',
        a: 'Yes. Send a photo of the document or describe the situation, and we will name the form, the authority and the fee before anything starts.',
      },
      {
        q: 'Do you only type, or do you also submit?',
        a: 'Both. Forms are typed to the authority’s format and submitted through the appropriate channel, and you get the receipt and reference number back.',
      },
      {
        q: 'Can you handle a transaction that spans several authorities?',
        a: 'Often. A new company, for example, runs through a trade name, an initial approval, DET licensing, Ejari, then immigration for visas. We will map the order and tell you which step blocks the next.',
      },
      {
        q: 'Do you work in Arabic?',
        a: 'Yes. The office works in Arabic, English, Hindi and Urdu, and every government form is prepared in the language and layout the authority requires.',
      },
    ],
  },

  visa: {
    title: 'Visa & Emirates ID Typing in Deira, Dubai | Qaaf',
    description:
      'Visa renewal, cancellation, family sponsorship and Emirates ID typing in Deira, Dubai. GDRFA/Amer and ICP forms prepared in Arabic and English, with biometrics guidance.',
    eyebrow: 'Visa & Emirates ID',
    h1: 'Visas and Emirates ID,<br>typed without the runaround.',
    lede:
      'Residency paperwork punishes small mistakes, such as a name that does not match the passport, an expired entry permit or a missing sponsor page. Qaaf prepares visa and Emirates ID applications against the authority’s own format and submits them through the right channel.',
    blocks: [
      {
        title: 'Visa typing (GDRFA / Amer)',
        body:
          'New residence visas, renewals, cancellations, status change and family sponsorship. We confirm which channel your case belongs to before typing, so you are not sent to a counter that cannot help.',
        list: [
          'New residence visa applications and entry permits',
          'Visa renewal, cancellation and status change',
          'Spouse, child and parent sponsorship',
          'Guidance on the 1-year extension for widows and divorced women',
          'Overstay and fine queries, with the current fee position',
        ],
      },
      {
        title: 'Emirates ID typing (ICP)',
        body:
          'New, renewal, replacement and lost-card applications, plus data corrections. Where biometrics are needed, we tell you what to expect at the ICP centre rather than letting you find out at the door.',
        list: [
          'New Emirates ID applications',
          'Renewal and replacement',
          'Lost, damaged or stolen card replacement: police report first',
          'Data correction and status updates',
        ],
      },
    ],
    bringTitle: 'What to bring',
    bring: [
      'Passport copy: the photo page and visa page',
      'Current visa, entry permit or cancellation paper',
      'Sponsor’s passport, visa and Emirates ID copies',
      'Existing Emirates ID, if you are renewing',
      'Recent photograph, where the application asks for one',
      'Police report, for a lost or stolen card',
    ],
    note:
      'Send photos of the documents on WhatsApp first. We will check them and tell you if anything is missing before you travel to the office.',
    faq: [
      {
        q: 'Can you handle a visa cancellation and a new visa in the same week?',
        a: 'Usually yes, if the cancellation is completed first and the new sponsor’s documents are ready. The order matters more than the speed, and we will tell you which step blocks which.',
      },
      {
        q: 'My name is spelled differently on my passport and my Emirates ID. Can this be fixed?',
        a: 'Yes. This is a data correction rather than a new application. Bring the passport and existing card. We correct the spelling to match the passport exactly.',
      },
      {
        q: 'Do I have to come to Deira in person?',
        a: 'For typing and submission, usually not. WhatsApp is enough for most cases. Originals are needed where the authority requires them, such as notarisation or biometrics.',
      },
    ],
  },

  business: {
    title: 'Trade Licence & Business Setup in Dubai | Qaaf Documents Clearing',
    description:
      'Trade licence, renewal, amendment and Ejari support in Dubai. Starter licences, activity selection and bank account guidance from a licensed DET typing centre in Deira.',
    eyebrow: 'Business setup',
    h1: 'From a trade name<br>to an operating company.',
    lede:
      'Setting up in Dubai is a sequence, not a single form: name, activity, legal structure, tenancy, licence, then visas and banking. Qaaf works through that sequence with you, and types each stage to DET’s format.',
    blocks: [
      {
        title: 'Starting out',
        body:
          'A starter licence with a sensible activity mix is usually the cheapest way to become legal and start invoicing. We explain what a licence does and does not include, including the difference between a licence and a residence visa.',
        list: [
          'Trade name search and reservation',
          'Activity selection: up to 10 activities on starter packages',
          'Mainland or free zone guidance for your business type',
          'Initial approval and licence issuance',
          'Ejari and tenancy contract registration',
        ],
      },
      {
        title: 'Once you are running',
        body:
          'Renewals, amendments, shareholder changes and the documents banks ask for. If you are outside the UAE, most of this can be handled remotely with a power of attorney.',
        list: [
          'Trade licence renewal and amendment',
          'Activity and shareholder changes',
          'MOA amendments and notarisation',
          'Power of attorney for owners abroad',
          'Corporate bank account opening support',
        ],
      },
    ],
    note:
      'Government fees change and depend on activity and jurisdiction. We quote the typing and service fee first, and list government fees separately at cost before anything is paid.',
    faq: [
      {
        q: 'How much does a trade licence cost?',
        a: 'It depends on the activity, the jurisdiction and whether you need a physical office. Ask for a written breakdown: licence fee, typing fee and government charges should be separate lines, and you should see them before you commit.',
      },
      {
        q: 'Can I run the company without living in the UAE?',
        a: 'Often yes, with the right structure and a power of attorney for local filings. Residence visas and banking have their own requirements, which we will walk through before you choose a package.',
      },
    ],
  },

  attestation: {
    title: 'MOFA & Embassy Attestation in Dubai | Qaaf Documents Clearing',
    description:
      'Degree, marriage, birth and commercial document attestation in Dubai. We provide embassy, MOFA and certified copy support with realistic timelines for the full chain.',
    eyebrow: 'Attestation',
    h1: 'Documents that travel<br>between countries.',
    lede:
      'Attestation is a chain, and skipping a link means starting again. Qaaf maps the chain for your document and destination, then moves it through the embassy and MOFA legs.',
    blocks: [
      {
        title: 'What we attest',
        body:
          'Educational, personal and commercial documents, for use in the UAE or abroad. The route differs by country, so the destination matters as much as the document.',
        list: [
          'Degrees, diplomas, marksheets and school certificates',
          'Marriage, birth and police clearance certificates',
          'Powers of attorney, MOA, invoices and agreements',
          'Commercial documents for company registration abroad',
          'Certified true copies',
        ],
      },
      {
        title: 'How the chain works',
        body:
          'Most documents need the issuing country’s foreign ministry, then the UAE embassy there, then MOFA in the UAE. Some countries add a translation or notary step. We tell you the sequence and which stamps you already have before quoting.',
        list: [
          'Check which stamps your document already carries',
          'Translation where the receiving body requires Arabic',
          'Embassy attestation in the issuing country',
          'MOFA attestation in the UAE',
          'Delivery of the attested original',
        ],
      },
    ],
    note:
      'Timelines depend on embassy queues, not on us. We give a realistic range and update you when the document moves, rather than repeating an optimistic date.',
    faq: [
      {
        q: 'Can you attest a document that was issued in another country?',
        a: 'Yes, but the chain starts there. The document normally needs its own foreign ministry and the UAE embassy in that country before MOFA in the UAE will stamp it. Send a photo of the document and we will confirm what is missing.',
      },
      {
        q: 'How long does attestation take?',
        a: 'A UAE-issued document can move in a few working days. A foreign degree often takes two to four weeks depending on the embassy. We quote a range after seeing the document, not before.',
      },
    ],
  },

  deira: {
    title: 'Typing Centre in Hor Al Anz, Deira | Qaaf Documents Clearing',
    description:
      'Typing centre near Abu Hail Metro, Deira. Visa, Emirates ID, labour, trade licence and attestation typing in Arabic and English. Walk in or send documents on WhatsApp.',
    eyebrow: 'Deira centre',
    h1: 'A typing centre you can<br>actually walk into.',
    lede:
      'Qaaf sits on Abu Hail Street in Hor Al Anz, a few minutes from Abu Hail Metro. If you live or work in Deira, send the document first so we can confirm the service steps and expected timing before you visit.',
    points: [
      {
        title: 'Three minutes from Abu Hail Metro',
        body:
          'Shop M10 is on the mezzanine floor of Al Habtoor Building, 257–261 Abu Hail Street. Take the Green Line to Abu Hail, then walk. No taxi is needed from the station.',
      },
      {
        title: 'Walk in without an appointment',
        body:
          'Monday to Saturday, 9:00–19:00. Sunday closed. Timing depends on the service and workload; we confirm an estimate before starting.',
      },
      {
        title: 'Serving Deira and the border',
        body:
          'Hor Al Anz, Abu Hail, Al Qusais, Al Nahda, Al Twar, Al Rigga and Muhaisnah. We also help clients from Sharjah who want paperwork checked before submission.',
      },
    ],
    areasTitle: 'Areas we regularly serve',
    areas: [
      'Hor Al Anz',
      'Abu Hail',
      'Al Qusais',
      'Al Nahda',
      'Al Twar',
      'Al Rigga',
      'Muhaisnah',
      'Al Mamzar',
      'Sharjah border',
    ],
    localTitle: 'Why people in Deira use a typing centre',
    localBody:
      'Most government transactions in Dubai are submitted online, but the form still has to be right. A typing centre is where that happens: the activity, the sponsor details, the Arabic spelling and the fee category all have to match what the authority expects. Doing it once, correctly, is cheaper than doing it twice.',
    localList: [
      'Forms prepared in Arabic and English to the authority’s own format',
      'A person to ask when the portal rejects something',
      'Government fees shown separately, with the receipt',
      'Your documents not sent to a number you cannot visit',
    ],
    faq: [
      {
        q: 'Where exactly is the office?',
        a: 'Qaaf is in Shop M10 on the mezzanine floor of Al Habtoor Building, 257–261 Abu Hail Street, Hor Al Anz East, Deira. It is about a three-minute walk from Abu Hail Metro Station on the Green Line.',
      },
      {
        q: 'Do you have parking?',
        a: 'There is street parking around Abu Hail Street and paid parking near the building. Most clients come by metro, which is why the location matters more than the parking.',
      },
      {
        q: 'Can I send documents from Sharjah or another emirate?',
        a: 'Yes for typing and many submissions. Originals are only needed for transactions that require them, such as notarisation or biometrics, and we will say so before you travel.',
      },
    ],
  },

  about: {
    title: 'About Qaaf Documents Clearing Services | Deira, Dubai',
    description:
      'Licensed documents clearing and typing centre in Hor Al Anz, Deira. DET trade licence 1529320, working in Arabic and English.',
    eyebrow: 'About',
    h1: 'A small office,<br>a straight answer.',
    lede:
      'Qaaf Documents Clearing Services opened in 2025 with one idea: the paperwork should be explained before it is charged for. We are licensed by Dubai’s Department of Economy and Tourism, we sit in Hor Al Anz, and we work in Arabic and English.',
    storyTitle: 'What we do differently',
    story: [
      'Most people arrive at a typing centre after something has gone wrong: a rejected application, a fine or a deadline that moved. The useful thing is someone who can explain which form applies, what it costs and how long it takes.',
      'So the office runs on three habits: quote before starting, check before submitting, and hand back the receipt. If a transaction needs an authority we cannot submit to directly, we say that at the start rather than after payment.',
      'We are deliberately small. That means the person who types your form is the person you speak to, and the office is somewhere you can come back to if a portal behaves badly a week later.',
    ],
    values: [
      {
        title: 'Licensed, not informal',
        body:
          'Trade licence 1529320 is issued by Dubai DET for document-clearing activity. Ask to see the licence. A licensed centre should be able to show it.',
      },
      {
        title: 'Quoted before charged',
        body:
          'Typing and service fees are agreed first. Government fees are passed through at cost and shown on the receipt.',
      },
      {
        title: 'Bilingual by default',
        body:
          'Arabic and English forms, checked against the authority’s format. One wrong field is the usual reason an application comes back.',
      },
      {
        title: 'Reachable after the fact',
        body:
          'A WhatsApp number and an office you can walk into, for the follow-up question that always comes two days later.',
      },
    ],
    factsTitle: 'Company details',
    facts: [
      ['Trade name', 'Qaaf Documents Clearing Services'],
      ['Trade licence', '1529320'],
      ['Issuing authority', 'Dubai Department of Economy and Tourism'],
      ['Legal form', 'Sole establishment'],
      ['Activity', 'Documents clearing services'],
      ['Licensed', '2025'],
      ['Office', 'Shop M10, Mezzanine, Al Habtoor Building, 257–261 Abu Hail Street, Hor Al Anz East, Deira, Dubai'],
      ['Languages', 'Arabic, English, Hindi, Urdu'],
    ],
  },

  contact: {
    title: 'Contact Qaaf Documents Clearing Services | Hor Al Anz, Deira',
    description:
      'Call +971 4 553 3042 or WhatsApp +971 52 111 3478. Visit Shop M10, Al Habtoor Building, Abu Hail Street, Hor Al Anz, Deira. Mon–Sat 9:00–19:00; Sunday closed.',
    eyebrow: 'CONTACT QAAF',
    h1: "Let’s get your documents sorted.",
    lede:
      'Send us a document or tell us what you need. Our team can help clarify the form, papers and next step.',
    formTitle: 'Request a quote',
    formFields: {
      name: 'Your name',
      phone: 'Phone or WhatsApp number',
      nameError: 'Enter at least 2 characters for your name.',
      phoneError: 'Enter a phone number with at least 7 digits.',
      service: 'What do you need?',
      servicePlaceholder: 'Choose a service',
      serviceError: 'Choose a service.',
      visitDate: 'Preferred visit date (optional)',
      visitDateError: 'Choose today or a future date.',
      visitTime: 'Preferred visit time (optional)',
      visitNote: 'Your preferred date and time are a request, not a confirmed appointment. We will confirm availability on WhatsApp.',
      message: 'Details',
      messagePlaceholder:
        'For example: visa renewal for my wife, residence expires in two weeks.',
      submit: 'Send on WhatsApp',
    },
    formOptions: [
      'Visa or residency',
      'Emirates ID',
      'Labour or MOHRE',
      'Trade licence or business setup',
      'Attestation or MOFA',
      'Other document clearing',
    ],
    hoursTitle: 'Opening hours',
    hours: [
      ['Monday – Saturday', '9:00 – 19:00'],
      ['Sunday', 'Closed'],
    ],
    note:
      'Government offices and some portals keep their own hours. If your transaction depends on one, message before travelling.',
  },

  appointment: {
    title: 'Request a Consultation | Qaaf Documents Clearing Services',
    description:
      'Request an office consultation with Qaaf in Hor Al Anz, Deira. Your preferred date and time are subject to confirmation on WhatsApp.',
    eyebrow: 'Consultation',
    h1: 'Request an office visit.',
    lede:
      'Share the service you need and a preferred time. This is a consultation request, not a confirmed booking; Qaaf will confirm availability by phone or WhatsApp.',
  },

  privacy: {
    title: 'Privacy Notice | Qaaf Documents Clearing Services',
    description:
      'A plain-language privacy notice describing website form handoff, optional AI assistance and external services.',
  },

  terms: {
    title: 'Website Terms | Qaaf Documents Clearing Services',
    description:
      'Website terms covering service information, enquiries and the non-governmental role of Qaaf Documents Clearing Services.',
  },

  footer: {
    blurb:
      'Licensed documents clearing and typing centre in Hor Al Anz, Deira. Services include visas, Emirates ID, labour, trade licences and attestation in Arabic and English.',
    servicesTitle: 'Services',
    companyTitle: 'Company',
    contactTitle: 'Contact',
    locationShort: 'Shop M10 · Abu Hail Street · Hor Al Anz, Deira',
    legal: 'Trade licence 1529320 · Dubai DET',
    disclaimer:
      'Qaaf Documents Clearing Services is a licensed documents clearing and typing centre. We are not a government body, and approval of any application rests with the relevant authority. Fees shown on request exclude government charges unless stated.',
    rights: 'All rights reserved.',
  },

  notFound: {
    title: 'Page not found | Qaaf Documents Clearing Services',
    h1: 'This page has moved.',
    body:
      'The link you followed does not exist. The services index is probably where you wanted to be.',
  },
};

// ---------------------------------------------------------------------------
// Arabic
// ---------------------------------------------------------------------------

const ar = {
  locale: 'ar_AE',
  dir: 'rtl',
  htmlLang: 'ar',
  switchLabel: 'English',
  brandLine: 'تخليص المعاملات والطباعة · ديرة، دبي',

  nav: {
    home: 'الرئيسية',
    services: 'الخدمات',
    visa: 'التأشيرات والهوية',
    business: 'تأسيس الأعمال',
    businessPro: 'خدمات الشركات PRO',
    how: 'كيف نعمل',
    attestation: 'التصديق',
    deira: 'فرع ديرة',
    visit: 'موقعنا',
    about: 'من نحن',
    contact: 'اتصل بنا',
    appointment: 'استشارة',
    privacy: 'الخصوصية',
    terms: 'الشروط',
    menu: 'القائمة',
    close: 'إغلاق',
  },

  ui: {
    call: 'اتصال',
    callNow: 'اتصل 04 553 3042',
    whatsapp: 'واتساب',
    whatsappQuote: 'اطلب عرض سعر على واتساب',
    sendWhatsApp: 'أرسل على واتساب',
    directions: 'الاتجاهات',
    openMaps: 'افتح في خرائط جوجل',
    readMore: 'اقرأ المزيد',
    allServices: 'جميع الخدمات',
    talkToUs: 'تواصل معنا',
    backHome: 'العودة للرئيسية',
    skip: 'تجاوز إلى المحتوى',
    hours: 'ساعات العمل',
    address: 'العنوان',
    phone: 'الهاتف',
    email: 'البريد الإلكتروني',
    licence: 'الرخصة التجارية',
    openNow: 'مفتوح الآن',
    closedNow: 'مغلق الآن · يفتح ٩:٠٠ صباحاً',
    closesAt: 'يغلق',
    copyAddress: 'نسخ العنوان',
    copied: 'تم نسخ العنوان',
    copyAddressError: 'تعذر نسخ العنوان. يرجى نسخه يدوياً.',
    askAbout: 'اسأل عن هذه الخدمة',
    chatOnWhatsApp: 'تحدث معنا على واتساب',
    checkedCount: 'محدد',
    pricingLabel: 'اطلب عرض سعر',
    serviceSearch: 'ابحث عن خدمة',
    serviceSearchHint: 'ابحث بالخدمة أو الجهة أو المستند',
    servicesCount: 'خدمات',
    noServicesFound: 'لم نجد خدمة مطابقة. تواصل معنا لنرشدك إلى الخدمة المناسبة.',
    faqLede:
      'إن لم يكن سؤالك هنا، أرسله على واتساب مع نوع المستند. ستحصل على النموذج والرسوم وقائمة الأوراق في رد واحد.',
    faqMessage: 'مرحباً قاف، لدي سؤال عن مستنداتي.',
    faqEyebrow: 'أسئلة',
    formNote:
      'هذا النموذج يفتح واتساب مع بياناتك جاهزة. لا يتم تخزين أي شيء على هذا الموقع.',
  },

  trust: {
    licensed: 'مرخّص من دائرة الاقتصاد في دبي',
    licenceShort: 'الرخصة التجارية',
    serviceCount: '٦',
    servicesLabel: 'فئات الخدمات',
    googleReviews: 'تقييمات جوجل',
    customerCount: 1400,
    customerCountLabel: 'عميل تم خدمتهم',
    secondCustomerCount: 532,
    secondCustomerCountLabel: 'إحصائية أعمال',
    bilingual: 'العربية والإنجليزية',
    languageShort: 'اللغات',
    location: 'هور العنز، ديرة',
    districtShort: 'المنطقة',
    metroShort: 'مترو أبو هيل',
    metroValue: '٣ دقائق',
  },

  authorities: {
    title: 'الجهات التي نتعامل معها',
    note: 'طباعة وتقديم ومتابعة عبر القناة التي تعتمدها كل جهة.',
    items: [
      { code: 'الإقامة', name: 'التأشيرات وتصاريح الدخول', icon: 'passport' },
      { code: 'الهوية', name: 'الهوية الإماراتية', icon: 'id' },
      { code: 'الموارد البشرية', name: 'العمل وتصاريحه', icon: 'briefcase' },
      { code: 'الاقتصاد', name: 'الرخص التجارية', icon: 'building' },
      { code: 'الخارجية', name: 'التصديق', icon: 'stamp' },
      { code: 'صحة دبي', name: 'الطباعة الطبية', icon: 'medical' },
      { code: 'إيجاري', name: 'تسجيل الإيجار', icon: 'folder' },
      { code: 'المحاكم', name: 'التوثيق والوكالات', icon: 'scale' },
    ],
  },

  quickQuote: {
    title: 'اطلب عرض سعر سريعاً',
    name: 'اسمك',
    namePlaceholder: 'أدخل اسمك',
    nameError: 'أدخل اسمك في حرفين على الأقل.',
    service: 'الخدمة المطلوبة',
    servicePlaceholder: 'اختر خدمة',
    serviceError: 'اختر الخدمة المطلوبة.',
    services: [
      { value: 'visa', label: 'تأشيرة / إقامة' },
      { value: 'emirates-id', label: 'الهوية الإماراتية' },
      { value: 'labour', label: 'العمل / وزارة الموارد البشرية' },
      { value: 'trade', label: 'رخصة تجارية / إيجاري' },
      { value: 'attestation', label: 'التصديق / وزارة الخارجية' },
      { value: 'other', label: 'خدمات علاقات حكومية أخرى' },
    ],
    urgency: 'مدى الاستعجال',
    standard: 'عادي',
    express: 'مستعجل / حساس للوقت',
    note: 'تعتمد الطلبات المستعجلة على نوع المعاملة والتوفر. نؤكد المدة قبل البدء.',
    submit: 'اطلب عرض سعر على واتساب',
    messageGreeting: 'مرحباً قاف لتخليص المعاملات، اسمي',
    messageQuote: 'أحتاج إلى عرض سعر لـ',
    fallback: 'إذا لم يفتح واتساب، استخدم هذا الرابط.',
    fallbackOpen: 'افتح واتساب',
  },

  corporate: {
    eyebrow: 'للشركات في دبي',
    title: 'تدير شركة في دبي؟ باقات شهرية لعلاقات المتعاملين وأوراق الشركات',
    body: 'أنجز معاملات الشركة الحكومية بمتابعة شهرية واضحة ومن خلال نقطة تواصل محلية واحدة.',
    items: [
      'تأشيرات الموظفين وتجديدها',
      'حصص العمل ومعاملات وزارة الموارد البشرية',
      'تجديد الرخص التجارية',
      'متابعة إيجاري وعقود الإيجار',
    ],
    cta: 'استفسر عن أسعار الشركات',
    message: 'مرحباً قاف، أود الاستفسار عن باقات العلاقات الحكومية وأوراق الشركات الشهرية.',
  },

  governmentHub: {
    eyebrow: 'بوابات رسمية',
    title: 'روابط الخدمات وحالة المعاملات الحكومية في الإمارات',
    note: 'استخدم البوابات الرسمية للتحقق من طلبك أو حالتك:',
    items: {
      icp: { name: 'الخدمات الذكية للهوية والجنسية (ICP)', detail: 'الهوية الإماراتية وصلاحية التأشيرة' },
      gdrfa: { name: 'الإدارة العامة للإقامة وشؤون الأجانب بدبي', detail: 'تصاريح الدخول وحالة الإقامة' },
      mohre: { name: 'وزارة الموارد البشرية والتوطين', detail: 'بطاقة العمل والتحقق من عرض العمل' },
    },
    help: 'تحتاج مساعدة في تسوية مخالفة أو طباعة طلب؟',
    helpCta: 'راسلنا على واتساب',
    helpMessage: 'مرحباً قاف، أحتاج مساعدة في التحقق من مخالفة أو طباعة طلب.',
  },

  assistant: {
    launcher: 'اسأل مساعد قاف الذكي · التأشيرات والعلاقات الحكومية',
    title: 'مساعد قاف الذكي للطباعة والعلاقات الحكومية',
    subtitle: 'متاح على مدار الساعة · العربية والإنجليزية',
    assistantName: 'مساعد قاف الذكي',
    you: 'أنت',
    close: 'إغلاق المساعد',
    conversation: 'محادثة المساعد',
    privacy:
      'إرشادات عامة فقط. لا تشارك أرقام جواز السفر أو الهوية الإماراتية أو رموز التحقق أو بيانات الدفع، ولا ترفع مستندات. تُرسل الرسائل إلى Google Gemini لإنشاء الردود. لا تُرسل بيانات التواصل إلى قاف إلا إذا وافقت أدناه؛ ولا يحفظ هذا الموقع سجل المحادثة.',
    intro: 'اسأل عن معاملاتك أو اختر أحد الأسئلة:',
    startersLabel: 'أسئلة مقترحة',
    starters: [
      'أريد إلغاء عقد العمل، ما المطلوب؟',
      'ما المستندات المطلوبة لإحضار عائلتي إلى دبي؟',
      'كيف أجدد الهوية الإماراتية؟',
    ],
    inputLabel: 'سؤالك',
    placeholder: 'اسأل عن التأشيرات أو الهوية أو العمل أو الرخص أو التصديق',
    send: 'إرسال',
    thinking: 'مساعد قاف يجهّز الرد…',
    yes: 'نعم، تولّوا المعاملة من أجلي',
    another: 'أريد طرح سؤال آخر',
    leadTitle: 'لنتواصل معك من قاف',
    leadDescription:
      'ستُضاف بياناتك إلى مسودة واتساب. ويمكنك اختيارياً الموافقة أدناه على إرسالها إلى فريق قاف للمتابعة.',
    fullName: 'الاسم الكامل',
    phone: 'رقم الهاتف المتحرك / واتساب في الإمارات',
    phonePlaceholder: '05X XXX XXXX أو +971 5X XXX XXXX',
    notes: 'طريقة التواصل أو الوقت أو ملاحظات (اختياري)',
    notesPlaceholder: 'مثال: اتصلوا بي بعد الخامسة مساءً',
    nameError: 'أدخل الاسم في حرفين على الأقل.',
    phoneError: 'أدخل رقم هاتف متحرك إماراتي صالحاً.',
    leadSubmit: 'جهّز رسالة واتساب',
    backupConsent:
      'أوافق أيضاً على إرسال اسمي ورقم هاتفي واستفساري وملاحظاتي إلى قاف للمتابعة.',
    backupPending: 'جارٍ إرسال نسخة المتابعة الاختيارية…',
    backupSuccess: 'تم إرسال بيانات المتابعة إلى الفريق. أكمل التواصل عبر واتساب.',
    backupFailure: 'خدمة إرسال بيانات المتابعة غير متاحة. أكمل التواصل عبر واتساب.',
    error: 'تعذّر على المساعد الرد الآن. حاول مجدداً أو تواصل مع فريقنا عبر واتساب.',
    support: 'راسل قاف على واتساب',
    supportMessage: 'مرحباً قاف، أحتاج مساعدة في معاملة حكومية في الإمارات.',
    successTitle: 'بياناتك جاهزة للإرسال',
    successBody: 'من المفترض أن يفتح واتساب في نافذة جديدة. إن لم يفتح، استخدم الزر أدناه.',
    handoff: 'افتح واتساب للتواصل مع فريقنا الآن',
    nameLabel: 'الاسم',
    phoneLabel: 'الهاتف',
    inquiryLabel: 'الاستفسار',
    notesLabel: 'ملاحظات',
    noNotes: 'لا توجد',
    handoffClosing:
      'مرحباً فريق قاف، تحدثت مع مساعد الموقع وأرغب في متابعة هذه المعاملة.',
  },

  home: {
    title: 'قاف لتخليص المعاملات | مركز طباعة في ديرة، دبي',
    description:
      'مركز طباعة وتخليص معاملات مرخّص في هور العنز، ديرة. التأشيرات والهوية الإماراتية وعقود العمل والرخص والتصديق. عرض سعر على واتساب.',
    eyebrow: 'مرخّص من دائرة الاقتصاد · رخصة ١٥٢٩٣٢٠',
    h1: 'معاملاتك في دبي،<br>نتولاها بوضوح.',
    lede:
      'قاف لتخليص المعاملات مركز مرخّص للطباعة والعلاقات الحكومية في هور العنز، ديرة. التأشيرات، الهوية الإماراتية، عقود العمل، الرخص التجارية والتصديق — تُطبع بالعربية والإنجليزية، وتُراجع حسب نموذج الجهة، وتُقدَّم نيابة عنك.',
    ctaPrimary: 'اطلب عرض سعر',
    ctaSecondary: 'استكشف الخدمات',
    ctaCall: 'اتصل 04 553 3042',
    micro:
      'زرنا في المكتب، أو أرسل صورة مستندك على واتساب · نؤكد خطوات الخدمة ورسومها قبل البدء',
    heroCardTitle: 'قائمة الخدمات',
    heroCardItems: [
      'تجديد وإلغاء التأشيرة',
      'تجديد الهوية الإماراتية',
      'طباعة عقد العمل',
      'تجديد الرخصة التجارية',
      'تصديق وزارة الخارجية',
      'وكالة قانونية',
    ],
    heroCardFoot: 'الاثنين–السبت ٩:٠٠–١٩:٠٠ · الأحد مغلق',
    officeCardLabel: 'زر مكتبنا في ديرة',
    officeCardTitle: 'مركز طباعة محلي، بعنوان واضح.',
    officeCardAction: 'خطط لزيارتك',
    officeLocationShort: 'هور العنز شرق، ديرة، دبي',
    officeShowcaseAlt: 'رسم توضيحي لمركز طباعة، وليس صورة فوتوغرافية لمكتب قاف',
    officeShowcaseCaption: 'رسم توضيحي للمكتب · ليس صورة فوتوغرافية',
    officeShowcaseLink: 'عرض الشارع · صورة ملتقطة في أكتوبر ٢٠٢٢',
    ticket: {
      feeLabel: 'رسوم الطباعة',
      feeValue: 'تُحدد قبل البدء',
      stamp: 'قاف',
      cta: 'راسلنا على واتساب',
    },

    servicesTitle: 'ما نتولاه',
    servicesLede:
      'شبّاك واحد للأوراق التي تفصلك عن الموافقة الحكومية. إن لم تكن متأكداً من النموذج المطلوب، أرسل لنا المستند ونخبرك.',
    servicesCta: 'جميع الخدمات وقوائم المستندات',

    stepsTitle: 'كيف نعمل',
    stepsLede: 'ثلاث خطوات، دون أن تحتاج لفهم الطوابير بنفسك.',
    steps: [
      {
        title: 'أرسل أو أحضر',
        body:
          'أرسل صورة واضحة على واتساب أو زر المكتب في هور العنز. تعرف رسوم الطباعة قبل البدء، والرسوم الحكومية تُذكر منفصلة بسعر التكلفة.',
      },
      {
        title: 'نطبع ونراجع',
        body:
          'تُعدّ النماذج بالعربية والإنجليزية حسب نموذج الجهة، ثم تُراجع سطراً سطراً لتفادي الأخطاء الصغيرة التي تُرجع المعاملة.',
      },
      {
        title: 'تقديم مع الإيصال',
        body:
          'نقدّم المعاملة عبر القناة الصحيحة — الإقامة والأجانب/أمريكان، الهوية، الموارد البشرية/توجيه، الاقتصاد أو البلدية — ونسلّمك الإيصال ورقم المرجع.',
      },
    ],

    whyTitle: 'لماذا يبقى عملاؤنا مع قاف',
    whyLede:
      'مكتب محلي في ديرة يوضح خطوات الخدمة ورسومها ويوفر وسيلة مباشرة للتواصل.',
    why: [
      {
        title: 'مرخّص وقريب',
        body:
          'مسجّل في دائرة الاقتصاد برخصة تجارية ١٥٢٩٣٢٠، بمكتب يمكنك زيارته — لا رقم واتساب يختفي.',
      },
      {
        title: 'عربي وإنجليزي من المرة الأولى',
        body:
          'يُعدّ كل نموذج باللغتين حيث تطلب الجهة ذلك، ويُراجع قبل التقديم. أكثر حالات الرفض سببها حقل واحد خاطئ.',
      },
      {
        title: 'تأكيد المدة أولاً',
        body:
          'تعتمد المدة على نوع الخدمة والجهة المختصة. نوضح ما يمكن توقعه قبل البدء دون ضمان موعد للموافقة.',
      },
      {
        title: 'رسوم واضحة',
        body:
          'رسوم الطباعة تُحدد قبل البدء، والرسوم الحكومية تُمرَّر بسعر التكلفة مع الإيصال، فلا تظهر مبالغ لاحقاً.',
      },
    ],

    reviews: {
      eyebrow: 'تقييمات Google',
      title: 'ثقة من نخدمهم',
      lede: 'اطّلع على تقييم العملاء المنشور في ملف قاف على Google.',
      businessName: 'قاف لتخليص المعاملات',
      ratingAccessible: 'التقييم {rating} من ٥، بناءً على {count} تقييماً على Google',
      reviewsLabel: 'تقييماً على Google',
      profileChecked: 'آخر مراجعة للملف',
      readAll: 'اقرأ جميع التقييمات على Google',
      collectionLabel: 'تقييمات العملاء على Google',
      emptyTitle: 'اقرأ آراء العملاء الأصلية',
      emptyBody:
        'لا ننشر نصوص التقييمات الفردية على هذا الموقع. زر ملف قاف على Google لقراءة آراء العملاء الأصلية والاطلاع على أحدث معلومات الملف.',
      ratingLabel: '{rating} من ٥ نجوم',
      viewOnGoogle: 'عرض على Google',
    },

    visitTitle: 'تجدنا في هور العنز',
    visitBody:
      'محل M10 في الطابق الميزانين، مبنى الحبتور، شارع أبو هيل — على نحو ثلاث دقائق سيراً من محطة مترو أبو هيل. الزيارة دون موعد مرحّب بها، وإرسال المستندات مسبقاً على واتساب يوفّر عليك الرحلة.',
    faqTitle: 'أسئلة شائعة',
    faq: [
      {
        q: 'ماذا يفعل مركز الطباعة فعلياً؟',
        a: 'يُعدّ النماذج الرسمية ويقدّمها — التأشيرة، الهوية الإماراتية، العمل، الترخيص والتصديق — بالصيغة التي تطلبها كل جهة. أنت تحضر المستندات، والمركز يتولى الإدخال والصياغة العربية والإنجليزية والمراجعة والتقديم.',
      },
      {
        q: 'هل يجب أن أحضر شخصياً؟',
        a: 'للطباعة ومعظم التقديمات لا. أرسل صوراً واضحة على واتساب ونؤكد النموذج والرسوم والمستندات. الأصل مطلوب فقط حيث تشترطه الجهة — التوثيق أو البصمة أو وزارة الخارجية.',
      },
      {
        q: 'كم التكلفة؟',
        a: 'رسوم الطباعة تعتمد على النموذج وعدد الصفحات. تعرف الرقم قبل البدء، والرسوم الحكومية تُذكر منفصلة بسعر التكلفة مع الإيصال. ولا رسوم على السؤال.',
      },
      {
        q: 'كم يستغرق الإنجاز؟',
        a: 'تعتمد المدة على الخدمة والمستندات وحجم العمل. نؤكد تقديراً قبل البدء، وقد تعتمد المعاملات متعددة الخطوات أيضاً على الجهة المختصة.',
      },
      {
        q: 'ماذا يجب أن أحضر؟',
        a: 'صورة الجواز، والتأشيرة أو تصريح الدخول الحالي، وأي مستندات كفيل أو شركة تنطبق. ولتجديد الهوية، البطاقة الحالية. راسلنا أولاً لنؤكد القائمة بدقة لتكتفي بزيارة واحدة.',
      },
      {
        q: 'هل أنتم مرخّصون، وما الجهات التي تتعاملون معها؟',
        a: 'قاف مرخّص من دائرة الاقتصاد في دبي برخصة تجارية ١٥٢٩٣٢٠. نعدّ ونقدّم لدى الإقامة والأجانب/أمريكان (الإقامة)، الهوية (الهوية الإماراتية)، الموارد البشرية/توجيه (العمل)، الاقتصاد والبلدية (الترخيص)، ووزارة الخارجية (التصديق).',
      },
    ],
    ctaTitle: 'أخبرنا بما تحتاج طباعته',
    ctaBody:
      'أرسل نوع المستند على واتساب وستحصل على النموذج المطلوب والمدة وعرض السعر — عادة خلال ساعة في أوقات العمل.',
    ctaNote: 'لا رسوم على عرض السعر. الرسوم الحكومية تُذكر منفصلة دائماً.',
  },

  services: {
    title: 'الخدمات وقوائم المستندات | قاف لتخليص المعاملات، ديرة',
    description:
      'طباعة التأشيرات والهوية وعقود العمل والرخص التجارية والتصديق وتخليص المعاملات في ديرة، دبي. قوائم المستندات وعرض سعر على واتساب.',
    eyebrow: 'الخدمات',
    h1: 'كل ما يحتاجه النموذج،<br>في مكان واحد.',
    lede:
      'نتولى النماذج الفردية والمعاملات الكاملة. أدناه ما تغطيه كل خدمة وما يجب إحضاره، حتى لا تحتاج لأكثر من زيارة واحدة. إن لم تجد حالتك، اسأل — فمعظم أوراق ديرة تمرّ بهذا المكتب.',
    items: [
      {
        id: 'visa',
        icon: 'passport',
        title: 'طباعة التأشيرات والإقامة',
        searchTerms: ['تأشيرة', 'إقامة'],
        tag: 'الإقامة والأجانب · أمريكان',
        body:
          'طلبات الإقامة الجديدة والتجديد والإلغاء وتغيير الوضع والكفالة العائلية، تُطبع حسب نموذج الإقامة والأجانب وتُقدَّم عبر القناة المعتمدة.',
        list: [
          'طلبات الإقامة الجديدة وتأشيرات الدخول',
          'تجديد وإلغاء التأشيرة وتغيير الوضع',
          'كفالة الزوج/الزوجة والأبناء والوالدين',
          'إرشاد حول تمديد سنة للأرامل والمطلقات',
          'دعم تأشيرة الدخول وتعديل الوضع',
        ],
        bring:
          'صورة الجواز، التأشيرة أو تصريح الدخول الحالي، جواز الكفيل وتأشيرته، صور الهوية الإماراتية، وصور شخصية عند الحاجة.',
        link: { label: 'تفاصيل التأشيرات والهوية', href: 'visa-emirates-id' },
      },
      {
        id: 'eid',
        icon: 'id',
        title: 'طباعة الهوية الإماراتية',
        tag: 'هيئة الهوية',
        body:
          'طلبات الهوية الجديدة والتجديد والبدل والتالف عبر نظام الهوية، مع إرشاد لموعد البصمة عند الحاجة.',
        list: [
          'طلبات الهوية الإماراتية الجديدة',
          'التجديد والبدل (فقدان، تلف، سرقة)',
          'تصحيح البيانات وتحديث الحالة',
          'إرشاد موعد البصمة',
        ],
        bring:
          'الجواز، صفحة التأشيرة، الهوية الحالية عند التجديد، وتقرير الشرطة في حالة الفقدان.',
        link: { label: 'تفاصيل التأشيرات والهوية', href: 'visa-emirates-id' },
      },
      {
        id: 'labour',
        icon: 'briefcase',
        title: 'العمل والموارد البشرية / توجيه',
        tag: 'الموارد البشرية',
        body:
          'عروض العمل، عقود العمل، تصاريح العمل، تعديل العقود والحصص، بالصيغة ثنائية اللغة التي تطلبها الوزارة.',
        list: [
          'عروض العمل وعقود العمل',
          'تصاريح العمل الجديدة وطلبات الحصة',
          'تعديل العقود وتجديدها',
          'معاملات توجيه وتسهيل',
          'دعم إلغاء العمل',
        ],
        bring:
          'الرخصة التجارية وبطاقة المنشأة، صورة جواز الموظف وتأشيرته، وعرض العمل الموقّع.',
      },
      {
        id: 'business',
        icon: 'building',
        title: 'الرخصة التجارية وتأسيس الأعمال',
        tag: 'دائرة الاقتصاد',
        body:
          'رخص تجارية جديدة، تجديد، تعديل، موافقة مبدئية وإيجاري — من رخصة مبتدئة إلى شركة تعمل بحساب بنكي.',
        list: [
          'رخصة تجارية جديدة — البر الرئيسي والمناطق الحرة',
          'تجديد الرخصة وتعديلها',
          'الموافقة المبدئية واختيار الاسم والنشاط',
          'إيجاري وتسجيل عقد الإيجار',
          'دعم فتح الحساب البنكي',
        ],
        bring:
          'صور جوازات وتأشيرات المالكين، الاسم التجاري والأنشطة المقترحة، عقد الإيجار أو إيجاري، والرخصة الحالية عند التجديد.',
        link: { label: 'تفاصيل تأسيس الأعمال', href: 'business-setup' },
      },
      {
        id: 'attestation',
        icon: 'stamp',
        title: 'التصديق ووزارة الخارجية',
        tag: 'وزارة الخارجية · السفارات',
        body:
          'المستندات التعليمية والتجارية والشخصية عبر تصديق السفارة ووزارة الخارجية — سلسلة التصديق الكاملة للاستخدام داخل الدولة أو خارجها.',
        list: [
          'الشهادات الجامعية والدبلومات وكشوف الدرجات',
          'شهادات الزواج والولادة والصحيفة الجنائية',
          'الوكالات وعقد التأسيس والفواتير والاتفاقيات',
          'تصديق السفارات وختم وزارة الخارجية',
          'صور طبق الأصل مصدّقة عند الطلب',
        ],
        bring:
          'المستند الأصلي، وأختام التصديق السابقة المكتملة، وصورة الجواز والتأشيرة.',
        link: { label: 'تفاصيل التصديق', href: 'attestation' },
      },
      {
        id: 'pro',
        icon: 'folder',
        title: 'تخليص المعاملات والعلاقات الحكومية',
        tag: 'خدمات PRO',
        body:
          'المعاملات التي لا تنتمي لشبّاك واحد: الوكالات، التوثيق، الطباعة الطبية، الجواز المفقود، ومستندات الشركة من البداية للنهاية.',
        list: [
          'إعداد الوكالة وعقد التأسيس',
          'تنسيق التوثيق والترجمة القانونية',
          'الطباعة الطبية لصحة دبي ودعم الفحص الطبي',
          'إرشاد الإبلاغ عن جواز مفقود',
          'تخليص مستندات الشركة وتجديدها',
        ],
        bring: 'يختلف حسب المعاملة — أرسل المستند على واتساب ونؤكد لك القائمة.',
      },
    ],
    checklistTitle: 'قائمة واحدة، زيارة واحدة',
    checklistBody:
      'أكثر سبب لإرجاع معاملة في ديرة هو صفحة ناقصة، لا نموذج خاطئ. راسلنا قبل الحضور ونؤكد لك ما تحتاج إحضاره لحالتك.',
    checklist: {
      title: 'تحقق من المستندات المطلوبة قبل الزيارة',
      lede:
        'اختر الخدمة لعرض قائمة مبدئية. تختلف المتطلبات حسب الحالة والجهة، وسنؤكد لك المستندات المطلوبة قبل الزيارة.',
      serviceLabel: 'اختر الخدمة',
      servicePlaceholder: 'اختر خدمة طباعة في الإمارات',
      serviceLegend: 'المستندات الشائعة لهذه الخدمة',
      docsLabel: 'المستندات المتوفرة لديّ',
      copyCta: 'نسخ قائمة المستندات',
      whatsappCta: 'أرسل القائمة إلى واتساب',
      copied: 'تم نسخ القائمة!',
      copyError: 'تعذر نسخ القائمة. يرجى تحديدها ونسخها يدوياً.',
      cta: 'أرسل القائمة إلى واتساب',
      clear: 'مسح الكل',
      chooseService: 'اختر الخدمة أولاً.',
      chooseDocument: 'حدّد مستنداً واحداً على الأقل من المتوفر لديك.',
      handoffFallback: 'إذا لم يفتح واتساب، استخدم رابط القائمة المباشر.',
      handoffOpen: 'افتح واتساب',
      countLabel: 'مستندات محددة',
      messageTitle: 'مرحباً قاف، أجهّز مستندات خدمة:',
      messageTail: 'أرجو تأكيد المستندات الإضافية المطلوبة لحالتي.',
      services: [
        {
          value: 'family-visa',
          name: 'تأشيرة عائلية / مُعال جديد',
          items: [
            'صورة جواز سفر مقدم الطلب',
            'صورة جواز سفر الكفيل وتأشيرة الإقامة',
            'صورة الهوية الإماراتية للكفيل',
            'شهادة زواج أو ميلاد مصدقة حسب الحالة',
            'إيجاري أو عقد الإيجار',
            'شهادة راتب أو عقد عمل',
            'صورة شخصية حديثة بخلفية بيضاء',
          ],
        },
        {
          value: 'residence-renewal',
          name: 'تجديد تأشيرة الإقامة',
          items: [
            'صورة جواز سفر مقدم الطلب',
            'صورة تأشيرة الإقامة الحالية',
            'صورة الهوية الإماراتية (الوجهان)',
            'صورة جواز سفر الكفيل وتأشيرته',
            'صورة شخصية حديثة بخلفية بيضاء',
            'نتيجة الفحص الطبي عند الحاجة',
          ],
        },
        {
          value: 'emirates-id',
          name: 'تجديد / بدل فاقد للهوية الإماراتية',
          items: [
            'صورة جواز السفر',
            'صورة تأشيرة الإقامة',
            'الهوية الإماراتية الحالية إن وجدت',
            'صورة شخصية حديثة بخلفية بيضاء',
            'بلاغ شرطة للبطاقة المفقودة عند انطباق الحالة',
            'هوية ولي الأمر للطفل عند انطباق الحالة',
          ],
        },
        {
          value: 'trade-license',
          name: 'رخصة تجارية جديدة / تأسيس شركة',
          items: [
            'صور جوازات سفر المالك والشركاء',
            'صور الهوية الإماراتية والإقامة إن توفرت',
            'الأسماء التجارية والأنشطة المقترحة',
            'بيانات إيجاري أو عقد الإيجار إن تم ترتيبه',
            'عقد التأسيس أو بيانات الشركاء عند الحاجة',
          ],
        },
        {
          value: 'attestation',
          name: 'تصديق وزارة الخارجية والسفارات',
          items: [
            'المستند الأصلي',
            'صورة جواز السفر أو الهوية الإماراتية',
            'أختام التصديق السابقة إن وجدت',
            'ترجمة عربية أو إنجليزية عند الحاجة',
            'الدولة المقصودة والغرض من استخدام المستند',
          ],
        },
        {
          value: 'mohre',
          name: 'عقد عمل / تصريح عمل (وزارة الموارد البشرية)',
          items: [
            'صورة جواز السفر',
            'صورة الهوية الإماراتية وتأشيرة الإقامة',
            'عرض العمل أو عقد العمل الموقّع',
            'الرخصة التجارية وبيانات المنشأة',
            'صورة شخصية حديثة بخلفية بيضاء',
          ],
        },
      ],
    },
    faqTitle: 'أسئلة عن الخدمات',
    faq: [
      {
        q: 'لا أعرف أي نموذج أحتاج. هل تخبرونني؟',
        a: 'نعم — وهذا معظم عملنا. أرسل صورة المستند أو اشرح الحالة، ونسمّي النموذج والجهة والرسوم قبل البدء.',
      },
      {
        q: 'هل تطبعون فقط أم تقدّمون أيضاً؟',
        a: 'الاثنان. تُطبع النماذج حسب صيغة الجهة وتُقدَّم عبر القناة المناسبة، وتستلم الإيصال ورقم المرجع.',
      },
      {
        q: 'هل تتولون معاملة تشمل عدة جهات؟',
        a: 'غالباً. الشركة الجديدة مثلاً تمرّ بالاسم التجاري، الموافقة المبدئية، الرخصة، إيجاري، ثم الإقامة للتأشيرات. نوضح الترتيب وأي خطوة تعطّل التالية.',
      },
      {
        q: 'هل تعملون بالعربية؟',
        a: 'نعم. يعمل المكتب بالعربية والإنجليزية والهندية والأردية، وكل نموذج حكومي يُعدّ باللغة والتنسيق الذي تطلبه الجهة.',
      },
    ],
  },

  visa: {
    title: 'طباعة التأشيرات والهوية الإماراتية في ديرة | قاف',
    description:
      'تجديد وإلغاء التأشيرة، كفالة العائلة، وطباعة الهوية الإماراتية في ديرة، دبي. نماذج الإقامة والهوية بالعربية والإنجليزية مع إرشاد البصمة.',
    eyebrow: 'التأشيرات والهوية',
    h1: 'تأشيرتك وهويّتك،<br>دون لف ودوران.',
    lede:
      'معاملات الإقامة تعاقب الأخطاء الصغيرة — اسم لا يطابق الجواز، تصريح دخول منتهٍ، صفحة كفيل ناقصة. يعدّ قاف طلبات التأشيرة والهوية حسب نموذج الجهة ويقدّمها عبر القناة الصحيحة.',
    blocks: [
      {
        title: 'طباعة التأشيرات (الإقامة والأجانب / أمريكان)',
        body:
          'إقامات جديدة، تجديد، إلغاء، تغيير وضع وكفالة عائلية. نؤكد القناة التي تنتمي إليها حالتك قبل الطباعة، حتى لا تُرسل إلى شبّاك لا يخدمك.',
        list: [
          'طلبات الإقامة الجديدة وتأشيرات الدخول',
          'تجديد وإلغاء التأشيرة وتغيير الوضع',
          'كفالة الزوج/الزوجة والأبناء والوالدين',
          'إرشاد تمديد سنة للأرامل والمطلقات',
          'استفسارات التأخير والغرامات مع وضع الرسوم الحالي',
        ],
      },
      {
        title: 'طباعة الهوية الإماراتية',
        body:
          'طلبات جديدة وتجديد وبدل وتصحيح بيانات. وحيث تُطلب البصمة، نوضح لك ما يحدث في مركز الهوية بدلاً من أن تكتشفه عند الباب.',
        list: [
          'طلبات الهوية الجديدة',
          'التجديد والبدل',
          'بدل الفقدان أو التلف أو السرقة — تقرير الشرطة أولاً',
          'تصحيح البيانات وتحديث الحالة',
        ],
      },
    ],
    bringTitle: 'ما يجب إحضاره',
    bring: [
      'صورة الجواز — صفحة الصورة وصفحة التأشيرة',
      'التأشيرة أو تصريح الدخول أو ورقة الإلغاء الحالية',
      'صور جواز الكفيل وتأشيرته وهويته',
      'الهوية الإماراتية الحالية عند التجديد',
      'صورة شخصية حديثة حيث يطلبها النموذج',
      'تقرير شرطة في حالة الفقدان أو السرقة',
    ],
    note:
      'أرسل صور المستندات على واتساب أولاً. نراجعها ونخبرك بما ينقص قبل أن تتكبد عناء الحضور.',
    faq: [
      {
        q: 'هل يمكن إلغاء تأشيرة وإصدار أخرى في الأسبوع نفسه؟',
        a: 'غالباً نعم، إذا اكتمل الإلغاء أولاً وكانت مستندات الكفيل الجديد جاهزة. الترتيب أهم من السرعة، وسنوضح لك أي خطوة تعطّل الأخرى.',
      },
      {
        q: 'اسمي مكتوب بشكل مختلف في الجواز والهوية. هل يمكن تصحيحه؟',
        a: 'نعم — هذا تصحيح بيانات وليس طلباً جديداً. أحضر الجواز والهوية الحالية، ويُصحح الاسم ليطابق الجواز تماماً.',
      },
      {
        q: 'هل يجب الحضور إلى ديرة شخصياً؟',
        a: 'للطباعة والتقديم غالباً لا — واتساب يكفي في معظم الحالات. الأصل مطلوب حيث تشترطه الجهة، مثل التوثيق أو البصمة.',
      },
    ],
  },

  business: {
    title: 'الرخصة التجارية وتأسيس الأعمال في دبي | قاف',
    description:
      'رخصة تجارية جديدة، تجديد، تعديل ودعم إيجاري في دبي. رخص مبتدئة، اختيار النشاط، وإرشاد فتح الحساب البنكي — مركز طباعة مرخّص في ديرة.',
    eyebrow: 'تأسيس الأعمال',
    h1: 'من الاسم التجاري<br>إلى شركة تعمل.',
    lede:
      'التأسيس في دبي سلسلة لا نموذج واحد: الاسم، النشاط، الشكل القانوني، العقد، الرخصة، ثم التأشيرات والبنك. يمشي قاف معك في هذه السلسلة ويطبع كل مرحلة حسب نموذج دائرة الاقتصاد.',
    blocks: [
      {
        title: 'البداية',
        body:
          'الرخصة المبتدئة بمزيج أنشطة مناسب هي عادةً أرخص طريق للعمل بشكل قانوني وإصدار الفواتير. نوضح لك ما تمنحه الرخصة وما لا تمنحه — بما في ذلك الفرق بين الرخصة وتأشيرة الإقامة.',
        list: [
          'البحث عن الاسم التجاري وحجزه',
          'اختيار النشاط — حتى ١٠ أنشطة في باقات البداية',
          'إرشاد البر الرئيسي أو المنطقة الحرة حسب نشاطك',
          'الموافقة المبدئية وإصدار الرخصة',
          'إيجاري وتسجيل عقد الإيجار',
        ],
      },
      {
        title: 'بعد التشغيل',
        body:
          'التجديد والتعديل وتغيير الشركاء والمستندات التي تطلبها البنوك. وإن كنت خارج الدولة، يمكن إنجاز معظم ذلك عن بُعد بوكالة.',
        list: [
          'تجديد الرخصة التجارية وتعديلها',
          'تغيير النشاط والشركاء',
          'تعديل عقد التأسيس وتوثيقه',
          'وكالة للمالكين خارج الدولة',
          'دعم فتح الحساب البنكي للشركة',
        ],
      },
    ],
    note:
      'الرسوم الحكومية تتغير وتختلف حسب النشاط والجهة. نحدد رسوم الطباعة والخدمة أولاً، وندرج الرسوم الحكومية منفصلة بسعر التكلفة قبل أي دفع.',
    faq: [
      {
        q: 'كم تكلفة الرخصة التجارية؟',
        a: 'تختلف حسب النشاط والجهة والحاجة لمكتب فعلي. اطلب تفصيلاً مكتوباً: رسوم الرخصة ورسوم الطباعة والرسوم الحكومية يجب أن تكون بنوداً منفصلة تراها قبل الالتزام.',
      },
      {
        q: 'هل يمكنني إدارة الشركة دون الإقامة في الدولة؟',
        a: 'غالباً نعم، بالهيكل المناسب ووكالة للمعاملات المحلية. التأشيرات والبنوك لها متطلباتها، وسنوضحها قبل اختيار الباقة.',
      },
    ],
  },

  attestation: {
    title: 'تصديق وزارة الخارجية والسفارات في دبي | قاف',
    description:
      'تصديق الشهادات وعقود الزواج والولادة والمستندات التجارية في دبي — السفارة ووزارة الخارجية والصور المصدّقة، بمدة واقعية للسلسلة الكاملة.',
    eyebrow: 'التصديق',
    h1: 'مستندات تعبر<br>بين الدول.',
    lede:
      'التصديق سلسلة، وتخطي حلقة يعني البدء من جديد. يرسم قاف السلسلة لمستندك ووجهته، ثم يحرّكها عبر السفارة ووزارة الخارجية.',
    blocks: [
      {
        title: 'ما نصدّقه',
        body:
          'مستندات تعليمية وشخصية وتجارية، للاستخدام داخل الدولة أو خارجها. المسار يختلف حسب الدولة، فالوجهة لا تقل أهمية عن المستند.',
        list: [
          'الشهادات الجامعية والدبلومات وكشوف الدرجات',
          'شهادات الزواج والولادة والصحيفة الجنائية',
          'الوكالات وعقد التأسيس والفواتير والاتفاقيات',
          'المستندات التجارية لتسجيل شركة في الخارج',
          'صور طبق الأصل مصدّقة',
        ],
      },
      {
        title: 'كيف تسير السلسلة',
        body:
          'معظم المستندات تحتاج وزارة خارجية بلد الإصدار، ثم سفارة الدولة هناك، ثم وزارة الخارجية في الإمارات. بعض الدول تضيف ترجمة أو توثيقاً. نوضح الترتيب والأختام الموجودة لديك قبل تحديد السعر.',
        list: [
          'التحقق من الأختام الموجودة على المستند',
          'الترجمة حيث تشترط الجهة العربية',
          'تصديق السفارة في بلد الإصدار',
          'تصديق وزارة الخارجية في الإمارات',
          'تسليم الأصل المصدّق',
        ],
      },
    ],
    note:
      'المدة تعتمد على طوابير السفارات لا علينا. نعطيك نطاقاً واقعياً ونحدّثك عند تحرك المستند، بدلاً من تكرار موعد متفائل.',
    faq: [
      {
        q: 'هل تصدّقون مستنداً صادراً في دولة أخرى؟',
        a: 'نعم، لكن السلسلة تبدأ هناك. يحتاج المستند عادةً وزارة خارجية تلك الدولة وسفارة الإمارات فيها قبل أن تختمه وزارة الخارجية هنا. أرسل صورة المستند ونؤكد ما ينقص.',
      },
      {
        q: 'كم يستغرق التصديق؟',
        a: 'المستند الصادر في الإمارات قد ينجز في أيام عمل قليلة. الشهادة الأجنبية غالباً بين أسبوعين وأربعة حسب السفارة. نحدد النطاق بعد رؤية المستند لا قبله.',
      },
    ],
  },

  deira: {
    title: 'مركز طباعة في هور العنز، ديرة | قاف لتخليص المعاملات',
    description:
      'مركز طباعة قريب من مترو أبو هيل، ديرة. طباعة التأشيرات والهوية والعمل والرخصة التجارية والتصديق بالعربية والإنجليزية. زرنا أو أرسل المستندات على واتساب.',
    eyebrow: 'فرع ديرة',
    h1: 'مركز طباعة<br>يمكنك زيارته فعلاً.',
    lede:
      'يقع قاف في شارع أبو هيل بهور العنز، على دقائق من مترو أبو هيل. وإن كنت تعمل أو تسكن في ديرة، أرسل المستند أولاً لنؤكد خطوات الخدمة والمدة المتوقعة قبل زيارتك.',
    points: [
      {
        title: 'ثلاث دقائق من مترو أبو هيل',
        body:
          'محل M10، الطابق الميزانين، مبنى الحبتور، ٢٥٧–٢٦١ شارع أبو هيل. الخط الأخضر إلى أبو هيل ثم مشي قصير — دون حاجة لتاكسي من المحطة.',
      },
      {
        title: 'زيارة دون موعد',
        body:
          'الاثنين إلى السبت ٩:٠٠–١٩:٠٠. الأحد مغلق. تعتمد المدة على الخدمة وحجم العمل، ونؤكد تقديراً قبل البدء.',
      },
      {
        title: 'نخدم ديرة والحدود',
        body:
          'هور العنز، أبو هيل، القصيص، النهدة، الطوار، الرقة والمحيصنة — وعملاء يأتون من الشارقة لمراجعة الأوراق قبل التقديم.',
      },
    ],
    areasTitle: 'مناطق نخدمها بانتظام',
    areas: [
      'هور العنز',
      'أبو هيل',
      'القصيص',
      'النهدة',
      'الطوار',
      'الرقة',
      'المحيصنة',
      'الممزر',
      'حدود الشارقة',
    ],
    localTitle: 'لماذا يستخدم أهل ديرة مركز طباعة',
    localBody:
      'معظم معاملات دبي تُقدَّم إلكترونياً، لكن النموذج يجب أن يكون صحيحاً. مركز الطباعة هو مكان ذلك: النشاط، بيانات الكفيل، الإملاء العربي وفئة الرسوم يجب أن تطابق ما تتوقعه الجهة. الإنجاز مرة واحدة صحيحاً أرخص من مرتين.',
    localList: [
      'نماذج بالعربية والإنجليزية حسب نموذج الجهة نفسه',
      'شخص تسأله عند رفض البوابة الإلكترونية',
      'الرسوم الحكومية منفصلة ومع الإيصال',
      'مستنداتك لا تُرسل إلى رقم لا تستطيع زيارته',
    ],
    faq: [
      {
        q: 'أين المكتب بالتحديد؟',
        a: 'مبنى الحبتور، ٢٥٧–٢٦١ شارع أبو هيل، هور العنز شرق، ديرة — محل M10 في الطابق الميزانين. يبعد نحو ثلاث دقائق سيراً عن محطة مترو أبو هيل على الخط الأخضر.',
      },
      {
        q: 'هل توجد مواقف سيارات؟',
        a: 'توجد مواقف على الشارع حول أبو هيل ومواقف مدفوعة قرب المبنى. معظم العملاء يأتون بالمترو، ولهذا الموقع أهم من المواقف.',
      },
      {
        q: 'هل أستطيع الإرسال من الشارقة أو إمارة أخرى؟',
        a: 'نعم للطباعة وكثير من التقديمات. الأصل مطلوب فقط للمعاملات التي تشترطه، مثل التوثيق أو البصمة، وسنخبرك قبل أن تسافر.',
      },
    ],
  },

  about: {
    title: 'من نحن | قاف لتخليص المعاملات، ديرة، دبي',
    description:
      'مركز مرخّص لتخليص المعاملات والطباعة في هور العنز، ديرة. رخصة تجارية ١٥٢٩٣٢٠ من دائرة الاقتصاد، بالعربية والإنجليزية.',
    eyebrow: 'من نحن',
    h1: 'مكتب صغير،<br>وجواب صريح.',
    lede:
      'افتتح قاف لتخليص المعاملات أبوابه في ٢٠٢٥ بفكرة واحدة: أن تُشرح المعاملة قبل أن يُطلب مقابلها. نحن مرخّصون من دائرة الاقتصاد والسياحة في دبي، ومكتبنا في هور العنز، ونعمل بالعربية والإنجليزية.',
    storyTitle: 'ما نفعله بشكل مختلف',
    story: [
      'يصل معظم الناس إلى مركز الطباعة بعد أن حدث خطأ — طلب مرفوض، غرامة، أو موعد تحرّك. المفيد في تلك اللحظة ليس كتيّباً، بل شخص يستطيع أن يقول أي نموذج ينطبق، وكم يكلف، وكم يستغرق.',
      'لذلك يقوم المكتب على ثلاث عادات: عرض السعر قبل البدء، والمراجعة قبل التقديم، وتسليم الإيصال. وإن كانت المعاملة تحتاج جهة لا نقدّم إليها مباشرة، نقول ذلك في البداية لا بعد الدفع.',
      'نحن صغار بقصد. أي أن من يطبع نموذجك هو من تتحدث إليه، والمكتب مكان يمكنك العودة إليه إن تعطّلت بوابة إلكترونية بعد أسبوع.',
    ],
    values: [
      {
        title: 'مرخّص، لا عشوائي',
        body:
          'رخصة تجارية ١٥٢٩٣٢٠ من دائرة الاقتصاد، بنشاط تخليص المعاملات. اطلبها — أي مركز يجب أن يستطيع إظهارها.',
      },
      {
        title: 'سعر قبل الدفع',
        body:
          'رسوم الطباعة والخدمة تُتفق أولاً، والرسوم الحكومية تُمرَّر بسعر التكلفة وتظهر في الإيصال.',
      },
      {
        title: 'باللغتين افتراضياً',
        body:
          'نماذج عربية وإنجليزية تُراجع حسب نموذج الجهة. حقل واحد خاطئ هو السبب المعتاد لإرجاع الطلب.',
      },
      {
        title: 'متاح بعد الإنجاز',
        body:
          'رقم واتساب ومكتب يمكنك زيارته، للسؤال الذي يأتي دائماً بعد يومين.',
      },
    ],
    factsTitle: 'بيانات الشركة',
    facts: [
      ['الاسم التجاري', 'قاف لتخليص المعاملات'],
      ['الرخصة التجارية', '١٥٢٩٣٢٠'],
      ['الجهة المصدرة', 'دائرة الاقتصاد والسياحة – دبي'],
      ['الشكل القانوني', 'مؤسسة فردية'],
      ['النشاط', 'خدمات تخليص المعاملات'],
      ['سنة الترخيص', '٢٠٢٥'],
      ['المكتب', 'محل M10، الميزانين، مبنى الحبتور، ٢٥٧–٢٦١ شارع أبو هيل، هور العنز شرق، ديرة، دبي'],
      ['اللغات', 'العربية، الإنجليزية، الهندية، الأردية'],
    ],
  },

  contact: {
    title: 'اتصل بقاف لتخليص المعاملات | هور العنز، ديرة',
    description:
      'اتصل ‎+971 4 553 3042‎ أو واتساب ‎+971 52 111 3478‎، أو زر محل M10، مبنى الحبتور، شارع أبو هيل، هور العنز، ديرة، دبي. من الاثنين إلى السبت ٩:٠٠–١٩:٠٠، والأحد مغلق.',
    eyebrow: 'اتصل بقاف',
    h1: 'لنرتّب معاملاتك.',
    lede:
      'أرسل لنا المستند أو أخبرنا بما تحتاجه. يساعدك فريقنا في توضيح النموذج والأوراق والخطوة التالية.',
    formTitle: 'اطلب عرض سعر',
    formFields: {
      name: 'اسمك',
      phone: 'رقم الهاتف أو واتساب',
      nameError: 'أدخل اسمك في حرفين على الأقل.',
      phoneError: 'أدخل رقم هاتف يحتوي على ٧ أرقام على الأقل.',
      service: 'ما تحتاجه؟',
      servicePlaceholder: 'اختر خدمة',
      serviceError: 'اختر الخدمة المطلوبة.',
      visitDate: 'تاريخ الزيارة المفضّل (اختياري)',
      visitDateError: 'اختر اليوم أو تاريخاً لاحقاً.',
      visitTime: 'وقت الزيارة المفضّل (اختياري)',
      visitNote: 'التاريخ والوقت المفضّلان طلب وليسا موعداً مؤكداً. سنؤكد التوفر عبر واتساب.',
      message: 'التفاصيل',
      messagePlaceholder:
        'مثال: تجديد تأشيرة زوجتي، والإقامة تنتهي بعد أسبوعين.',
      submit: 'أرسل على واتساب',
    },
    formOptions: [
      'تأشيرة أو إقامة',
      'الهوية الإماراتية',
      'العمل أو الموارد البشرية',
      'رخصة تجارية أو تأسيس شركة',
      'تصديق أو وزارة الخارجية',
      'تخليص معاملة أخرى',
    ],
    hoursTitle: 'ساعات العمل',
    hours: [
      ['الاثنين – السبت', '٩:٠٠ – ١٩:٠٠'],
      ['الأحد', 'مغلق'],
    ],
    note:
      'الدوائر الحكومية وبعض البوابات لها أوقاتها. إن كانت معاملتك تعتمد عليها، راسلنا قبل الحضور.',
  },

  appointment: {
    title: 'اطلب استشارة | قاف لتخليص المعاملات',
    description:
      'اطلب زيارة مكتب قاف في هور العنز، ديرة. تاريخ ووقت الزيارة المفضّلان بانتظار التأكيد عبر واتساب.',
    eyebrow: 'الاستشارة',
    h1: 'اطلب زيارة للمكتب.',
    lede:
      'أرسل الخدمة التي تحتاجها والوقت المفضّل. هذا طلب استشارة وليس حجزاً مؤكداً؛ ستتواصل قاف لتأكيد التوفر عبر الهاتف أو واتساب.',
  },

  privacy: {
    title: 'إشعار الخصوصية | قاف لتخليص المعاملات',
    description:
      'إشعار خصوصية بلغة واضحة يوضح استخدام نماذج الموقع ومساعد الذكاء الاصطناعي والخدمات الخارجية.',
  },

  terms: {
    title: 'شروط الموقع | قاف لتخليص المعاملات',
    description:
      'شروط استخدام الموقع وخدمات الاستفسار ودور قاف كمركز مرخص لتخليص المعاملات وليس جهة حكومية.',
  },

  footer: {
    blurb:
      'مركز مرخّص لتخليص المعاملات والطباعة في هور العنز، ديرة — التأشيرات، الهوية الإماراتية، العمل، الرخص التجارية والتصديق، بالعربية والإنجليزية.',
    servicesTitle: 'الخدمات',
    companyTitle: 'الشركة',
    contactTitle: 'التواصل',
    locationShort: 'محل M10 · شارع أبو هيل · هور العنز، ديرة',
    legal: 'رخصة تجارية ١٥٢٩٣٢٠ · دائرة الاقتصاد دبي',
    disclaimer:
      'قاف لتخليص المعاملات مركز مرخّص لتخليص المعاملات والطباعة. نحن لسنا جهة حكومية، والموافقة على أي طلب تعود للجهة المختصة. الرسوم المذكورة عند الطلب لا تشمل الرسوم الحكومية إلا إذا ذُكر خلاف ذلك.',
    rights: 'جميع الحقوق محفوظة.',
  },

  notFound: {
    title: 'الصفحة غير موجودة | قاف لتخليص المعاملات',
    h1: 'هذه الصفحة غير متاحة.',
    body: 'الرابط الذي فتحته غير موجود. صفحة الخدمات هي الأقرب لما تبحث عنه.',
  },
};

export const COPY = { en, ar };

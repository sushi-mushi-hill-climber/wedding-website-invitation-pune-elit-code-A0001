/**
 * ============================================================================
 *  WEDDING INVITATION CONFIGURATION — आरव व सानवी शुभविवाह (Demo Template)
 *  Edit the values below or open `index.html?customize=true` to customize live.
 * ============================================================================
 */
window.WEDDING_CONFIG = {
  // मंगलाचरण (Sacred Invocations)
  invocations: [
    "।। श्री गणेशाय नमः ।।",
    "।। श्री कुलदैवत प्रसन्न ।।",
    "।। श्री लक्ष्मी-नारायण प्रसन्न ।।",
    "।। शुभं भवतु ।।"
  ],

  monogram: "आ & सा",
  sacredInvocation: "।। श्री गणेशाय नमः ।।",
  invitationHeading: "शुभविवाह निमंत्रण",
  headerSubtitle:
    "सप्रेम नमस्कार, वि.वि. आमचे येथे कै. सुमन प्रभाकर देशमुख यांचा नातू चि. आरव आणि चि.सौ.कां. सानवी यांचा शुभविवाह आयोजित केला आहे.",

  // वर व वधू माहिती (Groom & Bride Details)
  groom: {
    fullName: "चि. आरव राजेश देशमुख",
    firstName: "आरव",
    familyName: "देशमुख परिवार",
    parentsLine:
      "श्री. राजेश प्रभाकर देशमुख, मु. कोथरूड, ता. हवेली, जि. पुणे यांचा ज्येष्ठ पुत्र"
  },
  bride: {
    fullName: "चि.सौ.कां. सानवी विजय कुलकर्णी",
    firstName: "सानवी",
    familyName: "कुलकर्णी परिवार",
    parentsLine:
      "श्री. विजय श्रीकांत कुलकर्णी, मु.पो. शिवाजीनगर, ता. कराड, जि. सातारा यांची द्वितीय कन्या"
  },

  // काव्यात्मक आमंत्रण (Poetic Verse)
  verseLines: [
    "सागराला साक्ष लाटांची, सूर्याला साक्ष किरणांची, पृथ्वीतलावर जोडी शोभे आरव-सानवी यांची ।",
    "ईश्वराने गाठ बांधली सात जन्माची । पूर्व जन्माची देशमुख-कुलकर्णी घराण्याची ।",
    "सहपरिवारासह येऊन शोभा वाढवावी मंडपाची । वधू-वरांस शुभाशीर्वाद द्यावे हीच विनंती."
  ],

  // मुख्य शुभमुहूर्त (Main Time Shown Large on Card & Countdown Target)
  mainEvent: {
    label: "शुभविवाह मुहूर्त • मिती माघ ८, शके १९४८",
    dateDisplay: "रविवार, दिनांक १४ फेब्रुवारी २०२७",
    timeDisplay: "१२:१५ दुपारी",
    timeSubDisplay: "12:15 PM IST",
    timezoneLabel: "भारतीय प्रमाणवेळ (IST)",
    isoDateTime: "2027-02-14T12:15:00+05:30",
    endIsoDateTime: "2027-02-14T15:00:00+05:30",
    forceCountdownEnded: false,
    calendarTitle: "आरव आणि सानवी — शुभविवाह सोहळा (Aarav & Saanvi Wedding)",
    calendarDescription:
      "देशमुख व कुलकर्णी परिवारातर्फे चि. आरव आणि चि.सौ.कां. सानवी यांच्या शुभविवाह सोहळ्यास सहपरिवार अगत्य येण्याचे आग्रहाचे निमंत्रण. स्थळ: मंगलम हॉल, प्रभात रोड, पुणे."
  },

  // कार्यक्रमांचे वेळापत्रक व स्थळे (Ceremonies)
  ceremonies: [
    {
      id: "sakharpuda",
      badge: "सोहळा ०१",
      photo: "rings.jpg",
      name: "साखरपुडा",
      subtitle: "अंगठी समारंभ व मंगल वाङ्निश्चय",
      eventDate: "शुक्रवार, दिनांक १२-०२-२०२७",
      eventTime: "सायंकाळी ५.०० वाजता (05:00 PM)",
      isoStart: "2027-02-12T17:00:00+05:30",
      isoEnd: "2027-02-12T19:00:00+05:30",
      attire: "उत्सवी पारंपरिक पोशाख",
      venueLine: "रत्नमहाल सभागृह, टिळक रोड, पुणे.",
      description:
        "सात जन्माच्या मंगल नात्याची गोड सुरुवात — कुटुंबीयांच्या साक्षीने साखरपुडा व अंगठी समारंभ."
    },
    {
      id: "haladi",
      badge: "सोहळा ०२",
      photo: "haladi.jpg",
      photos: ["haladi.jpg", "haladi-2.avif"],
      slideIntervalMs: 2500,
      hideControls: true,
      name: "हळदी समारंभ",
      subtitle: "मंगलमय हळदी व वराचा पत्ता",
      eventDate: "शनिवार, दिनांक १३-०२-२०२७",
      eventTime: "दुपारी ३.०० वाजता (03:00 PM)",
      isoStart: "2027-02-13T15:00:00+05:30",
      isoEnd: "2027-02-13T18:00:00+05:30",
      attire: "पिवळा व पारंपरिक पोशाख",
      venueLine:
        "फ्लॅट नं. ४०२, मंगलमूर्ती अपार्टमेंट, कर्वे नगर रोड, पुणे.",
      mapUrl:
        "https://maps.google.com/?q=Karve+Nagar+Pune+Maharashtra",
      description:
        "मंगल गाणी, सनई-चौघड्यांच्या निनादात आणि आप्तेष्टांच्या आशीर्वादात संपन्न होणारा हळदी समारंभ."
    },
    {
      id: "wedding",
      badge: "मुख्य सोहळा ०३",
      photo: "grihapravesh.jpg",
      photos: ["grihapravesh.jpg", "placeholder-wedding-hands.svg"],
      slideIntervalMs: 2500,
      hideControls: true,
      name: "शुभविवाह सोहळा",
      subtitle: "मिती माघ ८, शके १९४८ • शुभमुहूर्त",
      eventDate: "रविवार, दिनांक १४-०२-२०२७",
      eventTime: "दुपारी १२ वा. १५ मि. (12:15 PM)",
      isoStart: "2027-02-14T12:15:00+05:30",
      isoEnd: "2027-02-14T15:00:00+05:30",
      attire: "पारंपरिक विवाह वेशभूषा",
      featured: true,
      venueLine:
        "मंगलम हॉल, प्रभात रोड, डेक्कन जिमखाना, पुणे.",
      mapUrl:
        "https://maps.google.com/?q=Prabhat+Road+Deccan+Gymkhana+Pune+Maharashtra",
      description:
        "अंतरपाट, मंगलाष्टके आणि सप्तपदीचा मंगल सोहळा. वधू-वरांस शुभाशीर्वाद देण्यासाठी सहपरिवार उपस्थित राहावे."
    },
    {
      id: "satyanarayan",
      badge: "सोहळा ०४",
      photo: "puja.jpg",
      name: "सत्यनारायणाची पूजा",
      subtitle: "घरी मंगल पूजा व प्रसाद",
      eventDate: "बुधवार, दिनांक १७-०२-२०२७",
      eventTime: "सकाळी १०.०० वाजता पुढे (संपूर्ण दिवस)",
      isoStart: "2027-02-17T10:00:00+05:30",
      isoEnd: "2027-02-17T14:00:00+05:30",
      attire: "पारंपरिक पोशाख",
      venueLine: "मु.पो. कोथरूड, ता. हवेली, जि. पुणे.",
      mapUrl: "https://maps.google.com/?q=Kothrud+Pune+Maharashtra",
      description:
        "नवदाम्पत्याच्या सुख-समृद्धीसाठी श्री सत्यनारायणाची महापूजा व तीर्थप्रसाद."
    }
  ],

  // स्वागत व शुभाशीर्वाद / स्नेहभोजन वेळ (Welcome & Reception Times)
  hospitality: {
    sectionTitle: "स्वागत व शुभाशीर्वाद वेळ",
    welcome: {
      tag: "स्वागत वेळ (Welcome)",
      title: "वर-वधू स्वागत व अक्षता पूर्व तयारी",
      eventDate: "रविवार, १४ फेब्रुवारी २०२७",
      eventTime: "सकाळी ११:१५ वा. पासून",
      detail:
        "मंगलम हॉल, पुणे येथे पाहुण्यांचे स्नेहपूर्वक स्वागत, अल्पोपहार आणि वरातीचे आगमन."
    },
    reception: {
      tag: "शुभाशीर्वाद व स्नेहभोजन (Reception)",
      title: "शुभाशीर्वाद सोहळा व प्रीतीभोजन",
      eventDate: "रविवार, १४ फेब्रुवारी २०२७",
      eventTime: "दुपारी १:०० वा. पासून",
      isoStart: "2027-02-14T13:00:00+05:30",
      isoEnd: "2027-02-14T16:00:00+05:30",
      detail:
        "शुभविवाहानंतर नवदाम्पत्यास शुभाशीर्वाद, स्नेहभोजन व छायाचित्रण समारंभ — मंगलम हॉल, प्रभात रोड, पुणे."
    }
  },

  // परिवार, स्नेहांकित, नातेवाईक व निमंत्रक
  extendedFamily: {
    snehaankit: [
      "श्री. राजेश प्रभाकर देशमुख",
      "सौ. स्वाती राजेश देशमुख",
      "श्री. संदेश प्रभाकर देशमुख",
      "गं.भा. कमल प्रभाकर देशमुख (आजी)"
    ],
    snehaankitNote: "वरील विनंतीस मान देऊन अगत्य येण्याची कृपा करावी.",
    relatives: [
      "श्री./सौ. मीना सतीश जोशी (आत्या)",
      "श्री./सौ. कविता मिलिंद पाटील (आत्या)",
      "श्री./सौ. नयना प्रशांत शिंदे (मामा-मामी)",
      "श्री./सौ. पूजा अभिजित मोरे (आत्या)",
      "श्री./सौ. रेखा अमोल गायकवाड (मावशी)"
    ],
    samastParivar:
      "देशमुख, कुलकर्णी, जोशी, पाटील, शिंदे, मोरे, गायकवाड, जाधव, कदम, पवार, भोसले, सावंत, चव्हाण, निकम, जगताप परिवार आणि आप्तेष्ट.",
    nimantrak:
      "रोहन देशमुख, प्रतीक देशमुख, संकेत कुलकर्णी, आदित्य जोशी, निखिल पाटील, तन्मय शिंदे",
    vyavasthapak: [
      "स्नेही मित्रमंडळ, कोथरूड, पुणे",
      "महिला भजनी मंडळ, पुणे",
      "युवा सांस्कृतिक मंडळ, पुणे"
    ],
    balgopalTitle: "आमच्या दादाच्या, मामाच्या लग्नाला यायचं हं...!",
    balgopal:
      "अद्वैत, आरुषी, ईशान, काव्या, मिहीर, सई, विहान, आराध्या, रियान, अन्वी"
  },

  // मुख्य विवाह स्थळ व Google Map Location
  venue: {
    name: "मंगलम हॉल (Mangalam Hall)",
    addressLine1: "प्रभात रोड, डेक्कन जिमखाना जवळ,",
    addressLine2: "पुणे, महाराष्ट्र",
    landmark:
      "हळदी स्थळ: फ्लॅट नं. ४०२, मंगलमूर्ती अपार्टमेंट, कर्वे नगर, पुणे • सत्यनारायण पूजा: कोथरूड, पुणे",
    googleMapsUrl:
      "https://maps.google.com/?q=Prabhat+Road+Deccan+Gymkhana+Pune+Maharashtra",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Prabhat+Road+Pune+Maharashtra&output=embed",
    otherLocations: [
      {
        label: "हळदी समारंभ (पुणे)",
        address: "फ्लॅट नं. ४०२, मंगलमूर्ती अपार्टमेंट, कर्वे नगर रोड, पुणे",
        mapUrl:
          "https://maps.google.com/?q=Karve+Nagar+Pune+Maharashtra"
      },
      {
        label: "सत्यनारायणाची पूजा (पुणे)",
        address: "मु.पो. कोथरूड, ता. हवेली, जि. पुणे",
        mapUrl:
          "https://maps.google.com/?q=Kothrud+Pune+Maharashtra"
      }
    ]
  },

  // आभार व सस्नेह निरोप (Thank You Note & Message)
  thankYou: {
    noteTitle: "मनःपूर्वक आभार व सस्नेह विनंती",
    message:
      "सहपरिवारासह येऊन शोभा वाढवावी मंडपाची, वधू-वरांस शुभाशीर्वाद द्यावे हीच नम्र विनंती. आपल्या स्नेहपूर्ण उपस्थितीने आणि शुभाशीर्वादाने चि. आरव व चि.सौ.कां. सानवी यांचा हा मंगल सोहळा अधिकच अविस्मरणीय होईल!",
    signature: "आपले नम्र,\nसमस्त देशमुख व कुलकर्णी परिवार\nआणि आप्तेष्ट"
  },

  // छायाचित्रे व पार्श्वसंगीत (Photos & Music)
  media: {
    musicUrl: "music.mp3",
    musicTitle: "सर सुखाची ही श्रावणी",
    // लग्नाला १ दिवस उरल्यास व त्यानंतरही (<= 1 day left & after countdown)
    finalDayMusicUrl: "mangalashtaka.mp3",
    finalDayMusicTitle: "मंगलाष्टके • Mangalashtaka",
    // प्री-वेडिंग सेक्शनसाठी दुसरे गाणे (Place your second song as `prewedding-music.mp3`)
    preWeddingMusicUrl: "prewedding-music.mp3",
    preWeddingMusicTitle: "अल्फाज (Alfaaz)",
    heroPhoto: "couple-hero.png",
    heroCaption: "आरव आणि सानवी • शुभविवाह",
    galleryPhotos: [
      {
        src: "couple-hero.png",
        caption: "वर-वधू • चि. आरव आणि चि.सौ.कां. सानवी",
        isPortraitCutout: true
      },
      {
        src: "rings.jpg",
        caption: "साखरपुडा — १२ फेब्रुवारी २०२७"
      },
      {
        src: "haladi.jpg",
        caption: "हळदी समारंभ — १३ फेब्रुवारी २०२७"
      },
      {
        src: "grihapravesh.jpg",
        caption: "शुभविवाह व मंगलमय नवीन प्रवास — १४ फेब्रुवारी २०२७"
      },
      {
        src: "puja.jpg",
        caption: "सत्यनारायणाची महापूजा — १७ फेब्रुवारी २०२७"
      }
    ],
    // प्री-वेडिंग शूट छायाचित्रे — Replace the photo paths in this single list anytime
    preWeddingPhotos: [
      { src: "placeholder-prewedding-1.svg", alt: "Pre-Wedding Photo Holder 1" },
      { src: "placeholder-prewedding-2.svg", alt: "Pre-Wedding Photo Holder 2" },
      { src: "placeholder-prewedding-3.svg", alt: "Pre-Wedding Photo Holder 3" },
      { src: "placeholder-prewedding-4.svg", alt: "Pre-Wedding Photo Holder 4" },
      { src: "placeholder-prewedding-5.svg", alt: "Pre-Wedding Photo Holder 5" },
      { src: "placeholder-prewedding-6.svg", alt: "Pre-Wedding Photo Holder 6" },
      { src: "placeholder-prewedding-7.svg", alt: "Pre-Wedding Photo Holder 7" }
    ]
  }
};

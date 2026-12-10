import type { Lang } from './ui';

export const copy = {
  en: {
    home: {
      title: 'Global Sushi Academy',
      description:
        'Practical sushi chef training in Lübeck, Germany. Learn authentic Japanese sushi techniques from Ram Kaji Gosai, from your first roll to live restaurant service.',
      heroLine1: 'From Beginner to',
      heroLine2: 'Professional Sushi Chef',
      heroBody:
        'Learn authentic Japanese sushi in Lübeck, Germany under founder Ram Kaji Gosai. Build practical knife and rice skills, gain experience during live restaurant service, and graduate with an academy certificate.',
      heroImageAlt:
        'Ram Kaji Gosai, founder of Global Sushi Academy, presents a framed Professional Sushi Chef Course certificate to a graduate.',
      heroCaption: 'Certified graduates, Lübeck',
      whyHeading: 'Why Global Sushi Academy',
      benefits: [
        {
          title: 'Practical training at the cutting board',
          body: 'Every session takes place directly at the worktable with fresh fish, seasoned rice, and professional knives. You build muscle memory through daily repetition so you leave ready to prepare each dish independently.',
        },
        {
          title: 'Taught by an internationally trained chef',
          body: 'Founder Ram Kaji Gosai trained under Japanese and Nepalese sushi masters across the Netherlands, Spain, Portugal, Norway, Germany, and Los Angeles before opening the academy in Lübeck in July 2016.',
        },
        {
          title: 'Service practice in a working restaurant',
          body: 'In the eight-week Professional Sushi Chef Course, you apply your morning lessons during evening service at Manna Sushi & Grill. For teams and private groups, our Roll Together evenings bring everyone around the sushi board.',
        },
        {
          title: 'Personal certificate upon completion',
          body: 'Graduates of the Professional Sushi Chef Course receive an academy certificate awarded in person by Ram Kaji Gosai.',
        },
      ],
      coursesHeading: 'Courses',
      compareAll: 'Compare all courses →',
      pathHeading: 'Your Path After Training',
      paths: [
        { href: '/certification', label: 'Certification', body: 'Details on the Global Sushi Academy certificate and how it documents your training.' },
        { href: '/career', label: 'Career', body: 'Information on practical restaurant service and partner introductions after the eight-week course.' },
        { href: '/international-students', label: 'International Students', body: 'Guidance on registration, course schedules, accommodation, and arriving in Lübeck from abroad.' },
      ],
      galleryHeading: 'From the Academy',
      viewGallery: 'View gallery →',
      teaserAlts: [
        'Three graduates holding their framed certificates.',
        'Ram Kaji Gosai presenting a framed certificate to a graduate.',
        'A student rolls sushi under the guidance of Ram Kaji Gosai.',
        'A sushi roll topped with orange tobiko roe, sliced and plated.',
      ],
    },
    courses: {
      title: 'Courses',
      description:
        'Explore sushi courses at Global Sushi Academy in Lübeck, Germany, including our eight-week Professional Sushi Chef Course and group sushi classes.',
      heading: 'From Beginner to Professional Sushi Chef',
      compare: 'Compare courses',
      duration: 'Duration',
      level: 'Level',
      format: 'Format',
      price: 'Price',
      course: 'Course',
    },
    detail: {
      breadcrumb: 'Courses',
      certificate: 'Certificate',
      cta: 'Get in touch about this course →',
      interestHeading: 'Register your interest',
      interest: 'Call, text or email us to register your interest in this course. We will tell you about the next start date and available places.',
      phone: 'Phone',
      text: 'WhatsApp or SMS',
      email: 'Email',
      registerHeading: 'Registration',
      registerForm: 'Download the registration form (PDF) →',
      registerSteps: 'How to register ↓',
      request: 'Request your preferred date →',
      requestNote: 'Non-binding request. We check availability for your date and reply with all details.',
      mailSubject: 'Date request',
      mailFields: [
        'Name or company',
        'Contact person',
        'Email',
        'Phone',
        'Preferred date',
        'Number of participants',
        'Occasion (Christmas party, team event, private group, other)',
        'Offer',
        'Special requests or intolerances',
      ],
    },
    about: {
      title: 'About Us',
      description:
        'Learn about Global Sushi Academy in Lübeck and founder Ram Kaji Gosai, who opened the school in July 2016 after training in Nepal, Europe, and the USA.',
      role: 'Founder, Global Sushi Academy',
      portraitAlt:
        'Ram Kaji Gosai, founder of Global Sushi Academy, in chef whites holding a wooden boat-shaped sushi platter.',
      intro:
        'Global Sushi Academy is an established sushi school in Europe, based in Lübeck, Germany. Ram Kaji Gosai founded the academy to help dedicated students build professional sushi skills and to share fresh, healthy Japanese and Asian cuisine with people around the world.',
      storyHeading: "Ram's story",
      story: [
        'Ram Kaji Gosai was born in Bhaktapur, Nepal, the country where Buddha was born and home to the tallest mountain in the world, Mount Everest.',
        'At the age of 18, Ram started his culinary journey working at a small restaurant. He worked there for three years, learning both Western and Japanese cuisines.',
        'In 1999, Ram opened his own restaurant in Nepal and gained early experience running a kitchen and business. He ran the restaurant for three years before moving to Europe in 2002 to broaden his culinary career.',
        'Dedicated and determined, Ram built extensive international experience across Europe, working alongside Japanese and Nepalese sushi masters in the Netherlands, Spain, Portugal, and Norway, as well as in major hotels including Ostsee Scharbeutz in Schleswig-Holstein, Germany.',
        'In 2015, Ram completed a sushi course in Bad Schwartau, Germany, followed by a private Advanced Sushi Chef course in Los Angeles, USA, studying under renowned Japanese sushi master Andy Matsuda.',
        'After many years working in demanding restaurants and hotels, Ram returned to his entrepreneurial goal of training others in authentic sushi preparation. In July 2016, he opened Global Sushi Academy in Lübeck.',
        "Through Global Sushi Academy, Ram's mission is to train enthusiastic, dedicated students to a professional standard and to promote healthy Japanese cuisine around the globe.",
      ],
      mannaHeading: 'Manna Sushi & Grill',
      mannaBefore: 'Ram also owns and runs',
      mannaAfter: "a Japanese and Nepalese restaurant at the academy's address, Marienkirchhof 2–3 in Lübeck.",
    },
    career: {
      title: 'Career Opportunities',
      description:
        'Learn how graduates of our eight-week Professional Sushi Chef Course gain live kitchen speed and connect with partner restaurants and hotels.',
      eyebrow: 'Career',
      heading: 'After the Academy',
      p1a: 'Participants in our eight-week Professional Sushi Chef Course complete daily supervised practical training during live evening service, where technique develops into speed and consistency. At the end of each cohort, Ram Kaji Gosai selects the top-performing student or students to receive a job offer at our sister restaurant,',
      p1b: 'While a position cannot be guaranteed, other graduates may receive support in connecting with partner restaurants and hotels that are actively hiring.',
      importantLabel: 'Important.',
      important:
        'Visas, residence permits, and employment authorization are decided solely by the relevant German authorities. Global Sushi Academy does not guarantee visa approval, and enrollment in a course does not by itself confer an entitlement to employment.',
    },
    certification: {
      title: 'Certification',
      description:
        'Information about the Global Sushi Academy certificate awarded in person by Ram Kaji Gosai upon completing your training.',
      eyebrow: 'Certification',
      heading: 'Your Certificate',
      imageAlt: 'Ram Kaji Gosai presents a framed certificate to a graduate wearing academy chef whites.',
      p1: 'Completing the eight-week Professional Sushi Chef Course leads to a Global Sushi Academy certificate, an academy-issued record of your completed training awarded in person by Ram Kaji Gosai.',
      p2: 'The Professional Sushi Chef Course certificate is an academy-issued qualification. State or chamber vocational recognition does not apply to this certificate, and we always state that clearly. What the certificate confirms is concrete and practical, documenting that you trained at our academy in Lübeck, passed your practical service exam, and can present verified training to employers or for your own professional path.',
    },
    international: {
      title: 'International Students',
      description:
        'Guidance for international students joining Global Sushi Academy in Lübeck, covering registration, schedules, accommodation, and local transport.',
      eyebrow: 'International Students',
      heading: 'Welcome from Around the World',
      imageAlt:
        'A class of students in academy chef whites stands together with Ram Kaji Gosai in a classroom, each holding a plate of sushi they made.',
      p1: 'Global Sushi Academy welcomes students from around the world. Alongside your practical kitchen training, we provide general guidance on registration, course schedules, local accommodation, public transport in Lübeck, and practical training arrangements.',
      importantLabel: 'Important.',
      important:
        'Visas, residence permits, and employment authorization are decided solely by the relevant German authorities. The academy cannot guarantee visa approval, and enrollment in a course does not by itself confer an entitlement to employment.',
    },
    contact: {
      title: 'Contact',
      description:
        'Contact Global Sushi Academy in Lübeck, Germany by phone, WhatsApp, or email for course inquiries, start dates, and private group bookings.',
      eyebrow: 'Contact',
      heading: 'Get in Touch',
      country: 'Germany',
      inquire: 'To inquire about a course, an upcoming start date, or a private group event, please contact us directly.',
      phone: 'Phone',
      email: 'Email',
      maps: 'View on Google Maps →',
    },
    gallery: {
      title: 'Gallery',
      description:
        'Photographs from Global Sushi Academy in Lübeck, featuring classroom training, sushi preparation, and graduation ceremonies.',
      heading: 'From the Academy',
      intro:
        'Photographs from daily knife and rice training, group classes, plated sushi rolls, and graduation moments in Lübeck.',
      enlarge: 'Enlarge photo',
      close: 'Close',
      alts: [
        'Three graduates of the Professional Sushi Chef Course stand together, each holding their own framed certificate.',
        'Ram Kaji Gosai presents a framed certificate to a graduate against a dark backdrop.',
        'Ram Kaji Gosai presents a framed certificate to a graduate wearing academy chef whites.',
        'A group of students in academy chef whites gathers around a kitchen island while an instructor demonstrates fish preparation.',
        'Ram Kaji Gosai presents a framed certificate to a graduate in a hijab and academy chef whites.',
        'A student rolls sushi under instructor guidance at a shared classroom table while other students prepare their own plates alongside.',
        'A group of graduates in academy chef whites poses together in a classroom, each holding a plate of sushi they made.',
        'A sushi roll crusted in green tobiko roe, sliced and plated on a white dish.',
        'A sushi roll topped with orange tobiko roe, sliced and arranged on a leaf-shaped plate.',
        'A salmon nigiri-style roll arranged on a leaf-shaped white plate.',
        'A sesame-crusted sushi roll, sliced and plated.',
        'The exterior of a brick gothic-revival building in Lübeck.',
      ],
    },
  },
  de: {
    home: {
      title: 'Global Sushi Academy',
      description:
        'Praxisnahe Sushiausbildung in Lübeck. Lernen Sie authentisches japanisches Sushihandwerk bei Ram Kaji Gosai, von der ersten Rolle bis zum Restaurantservice.',
      heroLine1: 'Vom Anfänger zum',
      heroLine2: 'professionellen Sushikoch',
      heroBody:
        'Lernen Sie authentisches japanisches Sushi in Lübeck unter Gründer Ram Kaji Gosai. Entwickeln Sie sichere Messer- und Reistechniken, sammeln Sie Praxis im laufenden Restaurantbetrieb und schließen Sie mit einem Zertifikat der Akademie ab.',
      heroImageAlt:
        'Ram Kaji Gosai, Gründer der Global Sushi Academy, überreicht einer Absolventin das gerahmte Zertifikat des Professional Sushi Chef Course.',
      heroCaption: 'Zertifizierte Absolventen, Lübeck',
      whyHeading: 'Warum die Global Sushi Academy',
      benefits: [
        {
          title: 'Praxis direkt am Schneidebrett',
          body: 'Jede Unterrichtseinheit findet unmittelbar am Arbeitsplatz mit frischem Fisch, gewürztem Reis und professionellen Messern statt. Durch tägliche Wiederholung gewinnen Sie sichere Routine für die eigenständige Zubereitung.',
        },
        {
          title: 'Ausbildung bei einem international geschulten Koch',
          body: 'Gründer Ram Kaji Gosai lernte bei japanischen und nepalesischen Sushimeistern in den Niederlanden, Spanien, Portugal, Norwegen, Deutschland und Los Angeles, bevor er im Juli 2016 die Akademie in Lübeck eröffnete.',
        },
        {
          title: 'Praxis im laufenden Restaurantbetrieb',
          body: 'Im achtwöchigen Professional Sushi Chef Course wenden Sie das Gelernte vom Vormittag im Abendservice des Manna Sushi & Grill an. Für Teams und private Gruppen bieten unsere Roll-Together-Abende gemeinsames Arbeiten am Brett.',
        },
        {
          title: 'Persönliches Zertifikat zum Abschluss',
          body: 'Absolventinnen und Absolventen des Professional Sushi Chef Course erhalten ein von Ram Kaji Gosai persönlich überreichtes Zertifikat der Akademie.',
        },
      ],
      coursesHeading: 'Kurse',
      compareAll: 'Alle Kurse vergleichen →',
      pathHeading: 'Ihr Weg nach der Ausbildung',
      paths: [
        { href: '/certification', label: 'Zertifikat', body: 'Informationen über das Zertifikat der Global Sushi Academy und seinen Nachweiswert.' },
        { href: '/career', label: 'Karriere', body: 'Informationen zu Praxiseinsätzen und Partnerkontakten nach dem achtwöchigen Kurs.' },
        { href: '/international-students', label: 'Internationale Studierende', body: 'Hinweise zu Anmeldung, Kursablauf, Unterkunft und dem Ankommen in Lübeck.' },
      ],
      galleryHeading: 'Aus der Akademie',
      viewGallery: 'Galerie ansehen →',
      teaserAlts: [
        'Drei Absolventen halten ihre gerahmten Zertifikate.',
        'Ram Kaji Gosai überreicht einem Absolventen ein gerahmtes Zertifikat.',
        'Eine Schülerin rollt Sushi unter Anleitung von Ram Kaji Gosai.',
        'Eine Sushirolle mit orangefarbenem Tobiko-Rogen, aufgeschnitten und angerichtet.',
      ],
    },
    courses: {
      title: 'Kurse',
      description:
        'Entdecken Sie unsere Sushikurse an der Global Sushi Academy in Lübeck, vom achtwöchigen Professional Sushi Chef Course bis zu Gruppenabenden.',
      heading: 'Vom Anfänger zum professionellen Sushikoch',
      compare: 'Kurse im Vergleich',
      duration: 'Dauer',
      level: 'Niveau',
      format: 'Format',
      price: 'Preis',
      course: 'Kurs',
    },
    detail: {
      breadcrumb: 'Kurse',
      certificate: 'Zertifikat',
      cta: 'Anfrage zu diesem Kurs →',
      interestHeading: 'Interesse anmelden',
      interest: 'Rufen Sie uns an, schreiben Sie uns oder senden Sie uns eine Mail, um Ihr Interesse an diesem Kurs anzumelden. Wir informieren Sie über den nächsten Starttermin und freie Plätze.',
      phone: 'Telefon',
      text: 'WhatsApp oder SMS',
      email: 'Mail',
      registerHeading: 'Anmeldung',
      registerForm: 'Anmeldeformular herunterladen (PDF) →',
      registerSteps: 'So melden Sie sich an ↓',
      request: 'Wunschtermin anfragen →',
      requestNote: 'Unverbindliche Anfrage. Wir prüfen euren Wunschtermin und melden uns mit den Details.',
      mailSubject: 'Terminanfrage',
      mailFields: [
        'Name oder Firma',
        'Ansprechpartner oder Ansprechpartnerin',
        'Mailadresse',
        'Telefon',
        'Wunschtermin',
        'Teilnehmerzahl',
        'Anlass (Weihnachtsfeier, Teamevent, Privatgruppe, Sonstiges)',
        'Gewünschtes Angebot',
        'Besondere Wünsche oder Unverträglichkeiten',
      ],
    },
    about: {
      title: 'Über uns',
      description:
        'Erfahren Sie mehr über die Global Sushi Academy in Lübeck und Gründer Ram Kaji Gosai, der die Schule im Juli 2016 nach Stationen in Nepal, Europa und den USA eröffnete.',
      role: 'Gründer der Global Sushi Academy',
      portraitAlt:
        'Ram Kaji Gosai, Gründer der Global Sushi Academy, in Kochkleidung mit einer hölzernen, bootsförmigen Sushiplatte.',
      intro:
        'Die Global Sushi Academy ist eine etablierte Sushischule in Europa mit Sitz in Lübeck. Ram Kaji Gosai gründete die Akademie, um engagierten Schülerinnen und Schülern fundiertes Sushihandwerk zu vermitteln und frische, gesunde japanische sowie asiatische Küche weltweit bekannt zu machen.',
      storyHeading: 'Rams Geschichte',
      story: [
        'Ram Kaji Gosai wurde in Bhaktapur in Nepal geboren, dem Land, in dem Buddha zur Welt kam und in dem der höchste Berg der Erde liegt, der Mount Everest.',
        'Mit 18 Jahren begann Ram seinen kulinarischen Weg in einem kleinen Restaurant. Drei Jahre lang arbeitete er dort und lernte sowohl westliche als auch japanische Küche kennen.',
        '1999 eröffnete Ram sein eigenes Restaurant in Nepal und sammelte frühe Erfahrung als Gastronom. Er führte es drei Jahre lang, bevor er 2002 nach Europa ging, um seine kulinarische Laufbahn international auszubauen.',
        'Fleißig und zielstrebig sammelte Ram in ganz Europa umfangreiche Praxiserfahrung. Er arbeitete mit japanischen und nepalesischen Sushimeistern in den Niederlanden, Spanien, Portugal und Norwegen sowie in großen Hotels, darunter Ostsee Scharbeutz in Schleswig-Holstein.',
        '2015 besuchte Ram einen Sushikurs in Bad Schwartau und absolvierte in Los Angeles, USA, einen privaten Advanced-Sushi-Chef-Kurs bei dem renommierten japanischen Sushimeister Andy Matsuda.',
        'Nach vielen Jahren in anspruchsvollen Restaurants und Hotels kehrte Ram zu seinem unternehmerischen Ziel zurück, anderen die Kunst der Sushizubereitung zu vermitteln. Im Juli 2016 eröffnete er die Global Sushi Academy in Lübeck.',
        'Mit der Global Sushi Academy verfolgt Ram das Ziel, begeisterte und engagierte Schülerinnen und Schüler auf professionelles Niveau auszubilden und die gesunde japanische Küche weltweit bekannt zu machen.',
      ],
      mannaHeading: 'Manna Sushi & Grill',
      mannaBefore: 'Ram ist außerdem Inhaber und Betreiber von',
      mannaAfter: 'einem japanischen und nepalesischen Restaurant an der Adresse der Akademie, Marienkirchhof 2–3 in Lübeck.',
    },
    career: {
      title: 'Karriere',
      description:
        'Erfahren Sie, wie Absolventinnen und Absolventen unseres achtwöchigen Professional Sushi Chef Course Praxiserfahrung sammeln und Kontakte zu Partnerbetrieben knüpfen.',
      eyebrow: 'Karriere',
      heading: 'Nach der Akademie',
      p1a: 'Teilnehmende unseres achtwöchigen Professional Sushi Chef Course absolvieren eine tägliche Phase des betreuten praktischen Trainings im laufenden Abendservice, in der aus Technik Tempo und Beständigkeit wird. Die beste Schülerin oder der beste Schüler jeder Gruppe, ausgewählt durch Ram Kaji Gosai, bekommt ein Jobangebot in unserem Schwesterrestaurant',
      p1b: 'Eine Garantie auf eine Stelle gibt es nicht. Weitere Absolventinnen und Absolventen können Unterstützung bei der Kontaktaufnahme zu Partnerrestaurants und Hotels erhalten, die Personal suchen.',
      importantLabel: 'Wichtig.',
      important:
        'Über Visa, Aufenthaltstitel und Arbeitserlaubnis entscheiden ausschließlich die zuständigen deutschen Behörden. Die Global Sushi Academy garantiert keine Visumerteilung, und die Teilnahme an einem Kurs begründet für sich genommen keinen Anspruch auf eine Beschäftigung.',
    },
    certification: {
      title: 'Zertifikat',
      description:
        'Informationen zum Zertifikat der Global Sushi Academy, das nach erfolgreichem Abschluss persönlich von Ram Kaji Gosai überreicht wird.',
      eyebrow: 'Zertifikat',
      heading: 'Ihr Zertifikat',
      imageAlt: 'Ram Kaji Gosai überreicht einem Absolventen in der Kochkleidung der Akademie ein gerahmtes Zertifikat.',
      p1: 'Der erfolgreiche Abschluss des achtwöchigen Professional Sushi Chef Course wird mit einem Zertifikat der Global Sushi Academy bestätigt, das persönlich von Ram Kaji Gosai überreicht wird.',
      p2: 'Das Zertifikat des Professional Sushi Chef Course ist ein institutseigener Qualifikationsnachweis über eine abgeschlossene Ausbildung. Eine staatliche oder kammerrechtliche Anerkennung als Berufsabschluss besteht hierfür nicht, und wir kommunizieren dies offen. Das Zertifikat belegt konkret, dass Sie an unserer Akademie in Lübeck trainiert, die praktische Abschlussprüfung bestanden haben und Ihre Ausbildung gegenüber Arbeitgebern oder für Ihren eigenen Weg nachweisen können.',
    },
    international: {
      title: 'Internationale Studierende',
      description:
        'Hinweise für internationale Studierende der Global Sushi Academy in Lübeck zu Anmeldung, Ablauf, Unterkunft und öffentlichen Verkehrsmitteln.',
      eyebrow: 'Internationale Studierende',
      heading: 'Willkommen aus aller Welt',
      imageAlt:
        'Eine Kursgruppe in Kochkleidung der Akademie steht mit Ram Kaji Gosai in einem Klassenraum, alle mit einem Teller selbst zubereiteten Sushi.',
      p1: 'Die Global Sushi Academy heißt Studierende aus aller Welt willkommen. Neben der praktischen Ausbildung geben wir Ihnen allgemeine Hinweise zu Anmeldung, Terminplanung, Unterkunft, öffentlichen Verkehrsmitteln in Lübeck und zur praktischen Organisation des Trainings.',
      importantLabel: 'Wichtig.',
      important:
        'Über Visa, Aufenthaltstitel und Arbeitserlaubnis entscheiden ausschließlich die zuständigen deutschen Behörden. Die Akademie garantiert keine Visumerteilung, und die Teilnahme an einem Kurs begründet für sich genommen keinen Anspruch auf eine Beschäftigung.',
    },
    contact: {
      title: 'Kontakt',
      description:
        'Kontaktieren Sie die Global Sushi Academy in Lübeck per Telefon, WhatsApp oder Mail für Kursanfragen, Starttermine und Gruppenbuchungen.',
      eyebrow: 'Kontakt',
      heading: 'Kontakt aufnehmen',
      country: 'Deutschland',
      inquire: 'Für Fragen zu einem Kurs, einem Starttermin oder einer privaten Veranstaltung erreichen Sie uns direkt über folgende Wege.',
      phone: 'Telefon',
      email: 'Mail',
      maps: 'Auf Google Maps ansehen →',
    },
    gallery: {
      title: 'Galerie',
      description:
        'Fotos aus der Global Sushi Academy in Lübeck mit Einblicken in das Training am Schneidebrett, die Zubereitung und die Zertifikatsübergabe.',
      heading: 'Aus der Akademie',
      intro:
        'Aufnahmen vom täglichen Messer- und Reistraining, aus den Gruppenkursen, von angerichteten Sushirollen und von der Zertifikatsübergabe in Lübeck.',
      enlarge: 'Foto vergrößern',
      close: 'Schließen',
      alts: [
        'Drei Absolventen des Professional Sushi Chef Course stehen zusammen und halten jeweils ihr gerahmtes Zertifikat.',
        'Ram Kaji Gosai überreicht einer Absolventin vor dunklem Hintergrund ein gerahmtes Zertifikat.',
        'Ram Kaji Gosai überreicht einem Absolventen in der Kochkleidung der Akademie ein gerahmtes Zertifikat.',
        'Eine Gruppe von Schülerinnen und Schülern in Kochkleidung der Akademie steht um eine Kücheninsel, während der Ausbilder die Fischzubereitung zeigt.',
        'Ram Kaji Gosai überreicht einer Absolventin mit Kopftuch und Kochkleidung der Akademie ein gerahmtes Zertifikat.',
        'Ein Schüler rollt unter Anleitung des Ausbilders Sushi an einem gemeinsamen Tisch, daneben bereiten weitere Teilnehmende ihre eigenen Teller zu.',
        'Eine Gruppe von Absolventen in Kochkleidung der Akademie posiert in einem Klassenraum, jeweils mit einem selbst zubereiteten Teller Sushi.',
        'Eine Sushirolle mit grünem Tobiko-Rogen, aufgeschnitten und auf einem weißen Teller angerichtet.',
        'Eine Sushirolle mit orangefarbenem Tobiko-Rogen, aufgeschnitten und auf einem blattförmigen Teller angerichtet.',
        'Eine Lachs-Nigiri-Rolle auf einem blattförmigen weißen Teller.',
        'Eine Sushirolle mit Sesamkruste, aufgeschnitten und angerichtet.',
        'Die Außenansicht eines Backsteingebäudes im neugotischen Stil in Lübeck.',
      ],
    },
  },
} as const satisfies Record<Lang, unknown>;

export type Copy = (typeof copy)['en'];

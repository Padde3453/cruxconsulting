export interface CustomerReference {
  id: string;
  name: string;
  company?: string;
  quote: { de: string; en: string };
}

// German statements are transcribed from Patrick's approved Refferals.xlsx.
// English statements are translations. Missing attribution details stay absent.
export const customerReferences: CustomerReference[] = [
  {
    id: 'knape',
    name: 'Stephan',
    company: 'Knape Gruppe Holding',
    quote: {
      de: 'Für mich hat es super gepasst, schnelle und professionelle Kommunikation, Unstimmigkeiten wurden sofort behoben und auch das Angebot war gut kalkuliert und eingehalten.',
      en: 'It was a great fit for me: fast, professional communication, any issues were resolved immediately, and the quote was well calculated and honoured.',
    },
  },
  {
    id: 'europool',
    name: 'Stephan',
    company: 'Europool',
    quote: {
      de: 'Ich kann Crux Consulting nur empfehlen. Es ist eine gute, dynamische und erfolgsorientierte Zusammenarbeit',
      en: 'I can wholeheartedly recommend Crux Consulting. It is a positive, dynamic and results-oriented collaboration.',
    },
  },
  {
    id: 'elamirror',
    name: 'Daniel',
    company: 'elamirror',
    quote: {
      de: 'Eine sehr coole KI-Automatisierung, die uns durch die Zusammenarbeit mit Crux Consulting viel Zeit bei Recherche und Umsetzung gespart hat. Sie hat nicht nur zu erfolgreichen Sales geführt, sondern ist mittlerweile auch als dauerhafter Marketingkanal bei uns etabliert – und Crux Consulting als langfristiger Partner.',
      en: 'A really impressive AI automation that, through our collaboration with Crux Consulting, saved us a lot of time on research and implementation. It has not only led to successful sales, but has now become an established, ongoing marketing channel for us—with Crux Consulting as a long-term partner.',
    },
  },
  {
    id: 'dioloi',
    name: 'Karsten',
    company: 'Dioloi',
    quote: {
      de: 'Immer sehr freundlich und zuverlässig mit schneller zeilgerichteter Umsetzung. Es macht riesigen Spaß',
      en: 'Always very friendly and reliable, with fast, focused implementation. It is a real pleasure working together.',
    },
  },
  {
    id: 'ows',
    name: 'Marco',
    company: 'OWS',
    quote: {
      de: 'Super schnelle und effiziente Arbeit und wir haben dank des neuen Lösungsansatzes sehr viel zeit und Geld gespart',
      en: 'Fast and efficient work. Thanks to the new approach, we saved a great deal of time and money.',
    },
  },
  {
    id: 'lh',
    name: 'Carsten',
    company: 'L&H',
    quote: {
      de: 'Wir hatten den Piloten in nur einer Woche, super schnell und tolle Kommunikation. Vielen Dank',
      en: 'We had the pilot in just one week—extremely fast, with excellent communication. Thank you!',
    },
  },
  {
    id: 'petra',
    name: 'Petra',
    quote: {
      de: 'Die Standardlösung am Markt häte uns 50T€ jedes Jahr gekostet, Dank Crux Consulting zahlen wir nur 6.000',
      en: 'The standard solution on the market would have cost us €50,000 each year. Thanks to Crux Consulting, we pay only 6,000.',
    },
  },
  {
    id: 'seemann',
    name: 'M. Seemann',
    quote: {
      de: 'Mit CRUX haben wir neben einem klassischen Dienstleister einen echten Berater an der Hand. Komplexe Themen werden zielgerichtet und schlank angegangen, so dass erste Ergebnisse schnell sichtbar sind. Darüber hinaus denkt CRUX über den Tellerrand hinaus, so dass ein echter Mehrwert für uns als Kunde entsteht.',
      en: 'With Crux we have a genuine advisor at our side, not just a conventional service provider. Complex topics are tackled in a focused, lean way, so first results become visible quickly. Crux also looks beyond the obvious, which creates real added value for us as a customer.',
    },
  },
];
/**
 * Shared trace data for Haiyantang zodiac heads (fountain-demo + all-heads-map).
 * Loaded before other page scripts; defines globals.
 */
(function () {
  'use strict';

  /** Shared origin for all twelve heads: Haiyantang water-clock at Yuanmingyuan (Old Summer Palace). */
  window.YMY = { lat: 40.0083, lon: 116.2936, label: 'Yuanmingyuan (圆明园) — Haiyantang zodiac fountain' };
  window.PARIS = { lat: 48.8566, lon: 2.3522, label: 'Paris (auction / collections)' };
  window.HK = { lat: 22.3193, lon: 114.1694, label: 'Hong Kong (auctions)' };
  window.NYC = { lat: 40.7128, lon: -74.0060, label: 'New York area (reported provenance)' };
  window.TAIPEI = { lat: 25.0330, lon: 121.5654, label: 'Taiwan (reported private holdings)' };
  window.MACAU = { lat: 22.1987, lon: 113.5439, label: 'Macau (Ho / exhibition)' };
  window.NMC = { lat: 39.9042, lon: 116.3914, label: 'National Museum of China' };
  window.POLY = { lat: 39.9208, lon: 116.4336, label: 'Poly Art Museum' };
  window.FRONT_ROYAL = { lat: 38.9187, lon: -78.1947, label: 'Virginia (unverified dog-head claim)' };
  window.YMY_HORSE_RETURN = { lat: 40.00935, lon: 116.2955, label: 'Zhengjue Temple, Yuanmingyuan (returned horse)' };

  const YMY = window.YMY;
  const PARIS = window.PARIS;
  const HK = window.HK;
  const NYC = window.NYC;
  const TAIPEI = window.TAIPEI;
  const MACAU = window.MACAU;
  const NMC = window.NMC;
  const POLY = window.POLY;
  const FRONT_ROYAL = window.FRONT_ROYAL;
  const YMY_HORSE_RETURN = window.YMY_HORSE_RETURN;

  function st(lat, lon, label, periodLabel, durationLabel, certainty, detail) {
    return { lat, lon, label, periodLabel, durationLabel, certainty, detail };
  }
  window.st = st;

  window.STOP_CERT_LABEL = {
    confirmed: 'Confirmed site / custody',
    high: 'High confidence',
    reported: 'Reported / press interview',
    disputed: 'Disputed authenticity or place',
    unknown: 'Unknown after 1860',
  };

  window.LEG_CERT_LABEL = {
    documented: 'Documented transfer',
    reported: 'Reported / partial paper trail',
    inferred: 'Inferred gap',
    disputed: 'Disputed or speculative',
  };

  window.ZODIAC_ORDER = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];

  window.LEG_POLY = [
    { certainty: 'inferred', periodLabel: 'Oct 1860 – ~1980s', durationLabel: '~120 yr (opaque)', note: 'Private circulation in Europe / Asia; few verified checkpoints.' },
    { certainty: 'reported', periodLabel: '1980s – Oct 2000', durationLabel: 'variable', note: 'Taiwan-linked provenance frequently repeated in secondary accounts.' },
    { certainty: 'documented', periodLabel: 'Oct 2000 onward', durationLabel: 'days–months', note: 'Hong Kong auctions → Beijing Poly custody.' },
  ];

  window.STOPS_POLY = [
    st(YMY.lat, YMY.lon, YMY.label, 'c. 1750 – Oct 1860', '~110 yr in situ (est.)', 'confirmed', 'Part of the Jesuit-engineered water clock; looted during the Second Opium War.'),
    st(TAIPEI.lat, TAIPEI.lon, 'Taiwan (reported private collection)', '1980s – Oct 2000', 'years (uncertain)', 'reported', 'Often cited in reporting on the Poly sale cluster; not a continuous public record.'),
    st(HK.lat, HK.lon, 'Hong Kong (Poly sale cluster)', 'Oct 2000', 'auction cycle', 'high', 'Sotheby’s / Poly Group acquisitions for ox, tiger, and monkey are widely reported.'),
    st(POLY.lat, POLY.lon, POLY.label, '2000 – present', 'ongoing', 'confirmed', 'Public display at Poly Art Museum, Beijing.'),
  ];

  const STOPS_POLY = window.STOPS_POLY;
  const LEG_POLY = window.LEG_POLY;

  window.HEAD_META = {
    Rat: {
      status: 'located',
      notes: 'Saint Laurent–Bergé; contested 2009 Paris sale; Pinault donation 2013.',
      stops: [
        st(YMY.lat, YMY.lon, YMY.label, 'c. 1750 – Oct 1860', '~110 yr in situ (est.)', 'confirmed', 'Looted in 1860; later European private holdings.'),
        st(PARIS.lat, PARIS.lon, 'Paris (Saint Laurent–Bergé; Pinault)', '2009 – Jun 2013', '~4 yr', 'high', 'Feb 2009 Christie\u2019s sale drew state protest; winning bid unpaid; 2013 donation to China.'),
        st(NMC.lat, NMC.lon, NMC.label, 'Jun 2013 – present', 'ongoing', 'confirmed', 'Entered the National Museum of China after the Pinault ceremony.'),
      ],
      legs: [
        { certainty: 'inferred', periodLabel: 'Oct 1860 – 2009', durationLabel: '~149 yr (opaque)', note: 'European and private holdings without a continuous public inventory.' },
        { certainty: 'documented', periodLabel: '2013', durationLabel: 'weeks–months', note: 'Handover, customs, and museum allocation.' },
      ],
    },
    Ox: {
      status: 'located',
      notes: 'Poly Group, Hong Kong 2000; earlier circulation often linked to Taiwan.',
      stops: STOPS_POLY.slice(),
      legs: LEG_POLY.slice(),
    },
    Tiger: {
      status: 'located',
      notes: 'Same Poly Hong Kong 2000 cluster as ox & monkey.',
      stops: STOPS_POLY.slice(),
      legs: LEG_POLY.slice(),
    },
    Rabbit: {
      status: 'located',
      notes: 'Same arc as rat; now National Museum of China.',
      stops: [
        st(YMY.lat, YMY.lon, YMY.label, 'c. 1750 – Oct 1860', '~110 yr in situ (est.)', 'confirmed', 'Looted in 1860; later European private holdings.'),
        st(PARIS.lat, PARIS.lon, 'Paris (Saint Laurent–Bergé; Pinault)', '2009 – Jun 2013', '~4 yr', 'high', 'Rabbit paired with rat in the same collection arc and donation.'),
        st(NMC.lat, NMC.lon, NMC.label, 'Jun 2013 – present', 'ongoing', 'confirmed', 'National Museum of China custody.'),
      ],
      legs: [
        { certainty: 'inferred', periodLabel: 'Oct 1860 – 2009', durationLabel: '~149 yr (opaque)', note: 'Private circulation; sparse checkpoints.' },
        { certainty: 'documented', periodLabel: '2013', durationLabel: 'weeks–months', note: 'Donation and museum allocation.' },
      ],
    },
    Dragon: {
      status: 'disputed',
      notes: 'Taiwan interview claim; 2018 Paris small-auction reports—authenticity debated.',
      stops: [
        st(YMY.lat, YMY.lon, YMY.label, 'c. 1750 – Oct 1860', '~110 yr in situ (est.)', 'confirmed', 'Looted in 1860; dragon head remains contested if seen again.'),
        st(TAIPEI.lat, TAIPEI.lon, TAIPEI.label, '2009 (press interview)', 'uncertain span', 'reported', 'Collector claim to Taiwanese media—not universally accepted.'),
        st(PARIS.lat, PARIS.lon, 'Paris (2018 small-auction reports)', '2018', 'brief window', 'disputed', 'Bronze head offered in a minor sale; identification as the Yuanmingyuan dragon debated.'),
      ],
      legs: [
        { certainty: 'inferred', periodLabel: 'Oct 1860 – 2009', durationLabel: '~149 yr (opaque)', note: 'No verified public trace for most of this span.' },
        { certainty: 'reported', periodLabel: '2009 – 2018', durationLabel: 'uncertain', note: 'Relies on interview and dealer reporting.' },
        { certainty: 'disputed', periodLabel: '2018', durationLabel: 'days', note: 'Auction episode; authenticity and identity contested.' },
      ],
    },
    Snake: {
      status: 'unknown',
      notes: 'No confirmed public trace after 1860.',
      stops: [
        st(YMY.lat, YMY.lon, YMY.label, 'c. 1750 – Oct 1860', '~110 yr last documented on site', 'confirmed', 'No verified public sighting of the original after looting; map shows last certain locale only.'),
      ],
      legs: [],
    },
    Horse: {
      status: 'located',
      notes: 'Stanley Ho purchase 2007; Macau display; donated to heritage agency; Yuanmingyuan from 2020.',
      stops: [
        st(YMY.lat, YMY.lon, YMY.label, 'c. 1750 – Oct 1860', '~110 yr in situ (est.)', 'confirmed', 'Looted in 1860; later reappeared in dealer / private hands.'),
        st(TAIPEI.lat, TAIPEI.lon, 'Taiwan (reported private seller)', 'pre-2007', 'years (uncertain)', 'reported', 'Often named in reporting prior to Stanley Ho’s purchase—treat as high-level provenance, not a full chain of title.'),
        st(MACAU.lat, MACAU.lon, 'Macau — Grand Lisboa exhibition', '2007 – 2019 (est.)', '~12 yr on display', 'high', 'Ho purchased the head for exhibition before pledging repatriation.'),
        st(YMY_HORSE_RETURN.lat, YMY_HORSE_RETURN.lon, YMY_HORSE_RETURN.label, 'Nov 2019 – 2020', 'return + install', 'confirmed', 'Handed to the national heritage agency; later installed at Zhengjue Temple in Yuanmingyuan.'),
      ],
      legs: [
        { certainty: 'inferred', periodLabel: 'Oct 1860 – ~2007', durationLabel: '~147 yr (opaque)', note: 'Private circulation; Macau purchase is the next documented public milestone.' },
        { certainty: 'documented', periodLabel: '2007', durationLabel: 'transaction', note: 'Stanley Ho acquisition widely reported in Hong Kong / Macau press.' },
        { certainty: 'documented', periodLabel: '2019 – 2020', durationLabel: 'months', note: 'Formal donation and reinstallation in Beijing—distinct from the Haiyantang fountain coordinates.' },
      ],
    },
    Goat: {
      status: 'unknown',
      notes: 'Still missing; only origin plotted.',
      stops: [
        st(YMY.lat, YMY.lon, YMY.label, 'c. 1750 – Oct 1860', '~110 yr last documented on site', 'confirmed', 'Sheep/goat head not publicly recovered; illustrative photos may show replicas.'),
      ],
      legs: [],
    },
    Monkey: {
      status: 'located',
      notes: 'Poly Group, Hong Kong 2000.',
      stops: STOPS_POLY.slice(),
      legs: LEG_POLY.slice(),
    },
    Rooster: {
      status: 'unknown',
      notes: 'Still missing.',
      stops: [
        st(YMY.lat, YMY.lon, YMY.label, 'c. 1750 – Oct 1860', '~110 yr last documented on site', 'confirmed', 'Rooster head not publicly recovered; last certain locale only.'),
      ],
      legs: [],
    },
    Dog: {
      status: 'disputed',
      notes: '2003 Hong Kong sale cancelled; 2009 Virginia thrift-store story unverified.',
      stops: [
        st(YMY.lat, YMY.lon, YMY.label, 'c. 1750 – Oct 1860', '~110 yr in situ (est.)', 'confirmed', 'Looted in 1860; later claims are contested.'),
        st(HK.lat, HK.lon, 'Hong Kong (Sotheby’s listing, 2003)', '2003', 'cancelled sale', 'disputed', 'Auction halted after state objection; object identity and current custody unclear.'),
        st(FRONT_ROYAL.lat, FRONT_ROYAL.lon, FRONT_ROYAL.label, '2009 (tabloid claim)', 'unverified', 'disputed', '“Thrift store” story—no museum authentication on record in this demo’s sources.'),
      ],
      legs: [
        { certainty: 'inferred', periodLabel: 'Oct 1860 – 2003', durationLabel: '~143 yr (opaque)', note: 'No continuous public custody record.' },
        { certainty: 'disputed', periodLabel: '2003 – 2009', durationLabel: 'uncertain', note: 'Links Hong Kong episode to a U.S. tabloid narrative; chain of movement not verified.' },
      ],
    },
    Pig: {
      status: 'located',
      notes: 'U.S. owner to repatriation fund; Ho funded; Poly Art Museum.',
      stops: [
        st(YMY.lat, YMY.lon, YMY.label, 'c. 1750 – Oct 1860', '~110 yr in situ (est.)', 'confirmed', 'Looted in 1860; later held privately in the United States.'),
        st(NYC.lat, NYC.lon, NYC.label, '~1987 – 2003', '~16 yr (reported)', 'high', 'Private American ownership prior to the repatriation fund purchase—dates vary slightly by account.'),
        st(POLY.lat, POLY.lon, POLY.label, '2003 – present', 'ongoing', 'confirmed', 'Acquired via repatriation fund backed by Stanley Ho; Beijing display.'),
      ],
      legs: [
        { certainty: 'inferred', periodLabel: 'Oct 1860 – ~1987', durationLabel: '~127 yr (opaque)', note: 'Private circulation after looting.' },
        { certainty: 'documented', periodLabel: '2003', durationLabel: 'months', note: 'Fund purchase and transfer to Poly—widely reported repatriation pathway.' },
      ],
    },
  };
})();

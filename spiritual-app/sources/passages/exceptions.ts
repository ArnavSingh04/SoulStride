// Revision 1 is tied to SSA2 via the occurrence digest in build.ts. Every
// exception must match the stated source group(s), in order, or compilation fails.
export const revision=1;

// Standalone introductory rubrics. Join to the following body, retaining
// both original parent IDs. KJ2 is the opposite: stanza 4 closes 2DH.
export const joins:[string,string,string][]=[
  ['FRC','YGD','sg.434.QKH1'], // Patti, Mahalla 3
  ['FF5','18L','sg.870.MRU2'], // Gond, Kabir
  ['D89','7NK','sg.926.4B1H'], // Ramkali, chhant with opening salok
  ['5YB','JVC','sg.990.8H18'], // Maru, Mahalla 1
  ['2DH','KJ2','sg.1179.LV8T'],
  ['4WH','7B1','sg.1193.T7NB'] // Basant, Kabir
];

// Move a single opening to the *next* reading, without moving the occurrence.
// At H2Q the first line of savaiya 2 follows the close of 1. The other four
// are Mahalla 5 headings immediately after a cumulative shabad counter.
export const forward:[string,string,string][]=[
  ['BBH','7ZA','sg.829.NEKY'],['LSM','B0U','sg.1230.5AWP'],
  ['B0U','K84','sg.1230.E1D5'],['K84','R0Z','sg.1230.GJXW'],
  ['H2Q','RFJ','sg.1401.2MYC']
];

// A cumulative closing number is followed by a fresh heading, refrain cycle
// or numbering reset. LT5 instead ends with a second rahao and stays whole.
export const separate:Record<string,string[]>={
  '6RA':['sg.345.PE7P'], '0HB':['sg.374.4ZQX'],
  EQ4:['sg.431.4T5B','sg.432.L1PN'], '9N9':['sg.487.8SPE'],
  BLU:['sg.718.EDMT'], E5C:['sg.1321.12TV']
};

// Japji 8–11 share the listening refrain. In 12 the voice introduces what
// cannot be described, then 13–15 unfold it. All four close with the same
// two-line Naam refrain. These are two distinct cycles, never one 48-line unit.
export const cycles:Record<string,string[]>={
  'japji.8':['jp.061','jp.067','jp.073','jp.079'],
  'japji.12':['jp.085','jp.091','jp.097','jp.103']
};

// Special divisions. Ordinary numbered endings would break the six musical
// families of Raagmala and separate the Vanjara stanzas from their refrains.
export const divisions:Record<string,string[]>={
  FD3:['sg.1429.J9XT','sg.1430.3VHH','sg.1430.UC77'], // two complete families each
  VWL:['sg.81.CNCG','sg.82.S98A'] // three stanzas with their three refrains each
};

// The group attribution is retained verbatim for audit. A header can name
// another voice or heading author. Withhold an unqualified byline in these
// cases. FD3 has no attribution. 5FC is the independent one-line Surdas group.
export const qualify=['9XN','6X4','FHM'];


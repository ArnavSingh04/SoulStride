import type {Topic} from '../shared/v2';

// One primary way into a story. This belongs to the edition, so a phone
// needn't infer meaning from the spelling or order of future lesson IDs.
const groups: Record<Topic, string> = {
  listen: 'japji.8 japji.9 japji.10 japji.11 siree.7 siree.10 siree.27.bee siree.37 siree.29.voice siree.47 siree.69',
  trust: 'japji.2 japji.12 japji.13 japji.14 japji.15 japji.28.signs japji.37.grace japji.37 sodar.2 sopurakh.2.river siree.9 siree.16 siree.22 siree.43 siree.45 siree.29 siree.49 siree.31 siree.65 siree.89',
  belong: 'japji.28 japji.salok sodar.4 sopurakh.1 sohila.2 siree.3.beside siree.15.light siree.18 siree.30 siree.46 siree.76 siree.31.prayer siree.59 siree.79 siree.82 siree.62 siree.68.water',
  praise: 'japji.3.voices japji.5.sing japji.26 japji.27.song japji.27 japji.28.salute sodar.1.opening sodar.1.song sodar.1 sopurakh.1.praise sohila.1 siree.71 siree.75 siree.58 siree.77 siree.67',
  wonder: 'japji.time japji.16.honour japji.16.support japji.16 japji.17 japji.18 japji.19.words japji.19 japji.21 japji.22 japji.23 japji.24 japji.26.trade japji.29 japji.30 japji.34.earth japji.35 japji.36 sohila.3 sohila.3.light siree.2 siree.25 siree.41 siree.52 siree.88 siree.69.green',
  practice: 'japji.1.limits japji.6 japji.20 japji.32 japji.38 sodar.3 sopurakh.3 siree.1 siree.6 siree.7.home siree.12 siree.13 siree.13.adorn siree.16.each siree.20 siree.26 siree.35 siree.36 siree.30.deeds siree.33 siree.84 siree.64 siree.87 siree.67.boat siree.91',
  courage: 'japji.mool sodar.3.opening sodar.5 sopurakh.1.fear siree.11 siree.40 siree.80',
  humble: 'japji.5.giver japji.7 japji.33 sohila.4 siree.1.power siree.8 siree.14 siree.18.unstruck siree.19 siree.38 siree.51 siree.72 siree.57 siree.61 siree.78 siree.65.dye siree.81 siree.63 siree.85 siree.68',
  giving: 'japji.3.giving japji.4 japji.25 japji.31 sodar.2.opening sopurakh.1.service sopurakh.2 siree.34 siree.39 siree.48 siree.50 siree.32 siree.60 siree.66 siree.83 siree.90',
  time: 'sopurakh.4 sohila.1.call sohila.5 siree.3 siree.17 siree.24 siree.28 siree.54 siree.55 siree.73 siree.74 siree.32.fruit siree.70',
  truth: 'japji.1.walk japji.34 siree.4 siree.5 siree.11.trade siree.15 siree.21 siree.23 siree.27 siree.42 siree.44 siree.53 siree.56 siree.86'
};
const index = new Map<string, Topic>();
for (const topic of Object.keys(groups) as Topic[]) {
  for (const id of groups[topic].trim().split(/\s+/)) {
    if (index.has(id)) throw Error('Ambiguous primary theme for ' + id);
    index.set(id, topic);
  }
}
export function topicFor(id: string) {
  const selected = index.get(id);
  if (!selected) throw Error('Choose an editorial theme for ' + id);
  return selected;
}

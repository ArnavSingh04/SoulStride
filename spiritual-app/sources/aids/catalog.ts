import food from './food.json';
import raagMaala from './raagmaala.json';
import anand from './anand.json';
import ardas from './ardas.json';
import shabadHazare from './shabad-hazare.json';
import savaiye from './savaiye.json';
import japji from './japji.json';
import soDar from './so-dar.json';
import soPurakh from './so-purakh.json';
import sohila from './sohila.json';
import siri1 from './siri-1.json';
import siri2 from './siri-2.json';
import siri3 from './siri-3.json';
import siri4 from './siri-4.json';
import siri5 from './siri-5.json';
import siri6 from './siri-6.json';
import siri7 from './siri-7.json';
import siri8 from './siri-8.json';
import siri9 from './siri-9.json';
import siri10 from './siri-10.json';
import siri11 from './siri-11.json';
import rehras from './rehras.json';
import jaap from './jaap.json';
import sukhmani1 from './sukhmani-1.json';
import sukhmani2 from './sukhmani-2.json';
import sukhmani3 from './sukhmani-3.json';
import sukhmani4 from './sukhmani-4.json';
import sukhmani5 from './sukhmani-5.json';
import sukhmani6 from './sukhmani-6.json';

// Keep by-occurrence dictionaries small and independently auditable. Their
// source and editorial hashes are pinned by verify.ts, outside the app graph.
export const catalog:Record<string,Record<string,string[]>>={
  japji,soDar,soPurakh,sohila,siri1,rehras,jaap,sukhmani1,sukhmani2,sukhmani3,sukhmani4,sukhmani5,sukhmani6,
  siri2,siri3,siri4,siri5,siri6,siri7,siri8,siri9,siri10,siri11,food,raagMaala,anand,ardas,shabadHazare,savaiye
};
export const notes:Record<string,string[]>=Object.assign(Object.create(null),...Object.values(catalog));

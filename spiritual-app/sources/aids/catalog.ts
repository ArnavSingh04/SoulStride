import japji from './japji.json';
import soDar from './so-dar.json';
import soPurakh from './so-purakh.json';
import sohila from './sohila.json';
import siri1 from './siri-1.json';
import rehras from './rehras.json';
import jaap from './jaap.json';

// Keep by-occurrence dictionaries small and independently auditable. Their
// source and editorial hashes are pinned by verify.ts, outside the app graph.
export const catalog:Record<string,Record<string,string[]>>={
  japji,soDar,soPurakh,sohila,siri1,rehras,jaap
};
export const notes:Record<string,string[]>=Object.assign(Object.create(null),...Object.values(catalog));

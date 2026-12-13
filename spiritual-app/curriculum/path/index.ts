import type { Objective } from '../../shared/v1';
import { depth } from './depth';
import { ease } from './ease';
import { giver } from './giver';
import { giving } from './giving';
import { hukam } from './hukam';
import { jewels } from './jewels';
import { limits } from './limits';
import { offer } from './offer';
import { praise } from './praise';
import { sing } from './sing';
import { sky } from './sky';
import { speech } from './speech';
import { voices } from './voices';
import { walk } from './walk';

export const path:Objective[] = [limits, walk, hukam, voices, giving, offer, sing, giver, jewels, praise, sky, speech, ease, depth];

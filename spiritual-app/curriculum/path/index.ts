import type { Objective } from '../../shared/v1';
import { hukam } from './hukam';
import { limits } from './limits';
import { walk } from './walk';

export const path:Objective[] = [limits, walk, hukam];

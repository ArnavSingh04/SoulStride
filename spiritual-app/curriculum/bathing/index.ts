import type { Objective } from '../../shared/v1';
import { rivers } from './rivers';
import { counting } from './counting';
import { inward } from './inward';
import { washing } from './washing';

export const bathing:Objective[] = [washing, inward, counting, rivers];

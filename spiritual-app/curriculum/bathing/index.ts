import type { Objective } from '../../shared/v1';
import { inward } from './inward';
import { washing } from './washing';

export const bathing:Objective[] = [washing, inward];

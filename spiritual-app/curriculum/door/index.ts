import type { Objective } from '../../shared/v1';
import { opening } from './opening';
import { song } from './song';
import { will } from './will';

export const door:Objective[] = [opening, song, will];

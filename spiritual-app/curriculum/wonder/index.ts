import type { Objective } from '../../shared/v1';
import { beyond } from './beyond';
import { receive } from './receive';
import { song } from './song';
import { speaking } from './speaking';
import { trade } from './trade';
import { will } from './will';

export const wonder:Objective[] = [beyond, receive, trade, speaking, song, will];

import type { Objective } from '../../shared/v1';
import { crossing } from './crossing';
import { direction } from './direction';
import { awareness } from './awareness';
import { description } from './description';

export const assent:Objective[] = [description, awareness, direction, crossing];

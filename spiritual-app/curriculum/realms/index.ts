import type { Objective } from '../../shared/v1';
import { court } from './court';
import { earth } from './earth';
import { power } from './power';
import { steps } from './steps';
import { wisdom } from './wisdom';

export const realms:Objective[] = [steps, power, earth, court, wisdom];

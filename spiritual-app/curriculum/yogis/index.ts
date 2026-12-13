import type { Objective } from '../../shared/v1';
import { win } from '../win';
import { meal } from './meal';
import { salute } from './salute';
import { signs } from './signs';
import { stores } from './stores';
import { three } from './three';

// Preserve the original standalone completion identity in its scripture position.
export const yogis:Objective[] = [signs, win, salute, meal, three, stores];

import type { Objective } from '../../shared/v1';
import { shape } from './shape';
import { strength } from './strength';
import { truth } from './truth';

export const closing:Objective[] = [shape, strength, truth];

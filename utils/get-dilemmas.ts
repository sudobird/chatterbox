import { data as english } from '../data/dilemmas/english';
import type { TDilemma } from '../config/types';


export const getDilemmas = (): TDilemma[] => {
  return english
};
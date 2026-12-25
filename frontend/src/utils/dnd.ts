import { TASK_LIST_DROP_ID } from '../types/task.js';
import type { Quadrant } from '../types/task.js';

export const getDropQuadrant = (
  dropId: string | number,
): Quadrant | undefined => {
  if (dropId === TASK_LIST_DROP_ID) return null;

  const quadrants: Quadrant[] = [
    'urgent-important',
    'not-urgent-important',
    'urgent-not-important',
    'not-urgent-not-important',
  ];

  return quadrants.find((quadrant) => quadrant === dropId);
};

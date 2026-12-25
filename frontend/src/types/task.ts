export type Quadrant =
  | 'urgent-important'
  | 'not-urgent-important'
  | 'urgent-not-important'
  | 'not-urgent-not-important'
  | null;

export const TASK_LIST_DROP_ID = 'task-list';

export interface Task {
  _id: string;
  _rev: string;
  type: 'task';
  title: string;
  quadrant: Quadrant;
  createdAt: string;
}

export interface CreateTaskInput {
  title: string;
}

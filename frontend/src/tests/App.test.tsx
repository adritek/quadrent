import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render } from '@testing-library/react';
import App from '../App';
import { TaskProvider } from '../context/TaskProvider';
import * as tasksApi from '../api/tasks';
import { getDropQuadrant } from '../utils/dnd';

vi.mock('../api/tasks');

describe('App', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(tasksApi.getTasks).mockResolvedValue([]);
  });

  it('renders without crashing', () => {
    render(
      <TaskProvider>
        <App />
      </TaskProvider>,
    );
    expect(document.body).toBeInTheDocument();
  });

  it('maps the task list drop target to an unassigned task', () => {
    expect(getDropQuadrant('task-list')).toBeNull();
  });

  it('maps quadrant drop targets to their quadrant values', () => {
    expect(getDropQuadrant('urgent-important')).toBe('urgent-important');
  });
});

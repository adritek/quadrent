import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { DndContext } from '@dnd-kit/core';
import { TaskCard } from '../components/TaskCard';
import { useTaskContext } from '../context/TaskContext';
import { TaskProvider } from '../context/TaskProvider';
import type { Task } from '../types/task.js';
import * as tasksApi from '../api/tasks';

vi.mock('../api/tasks');

const mockTask: Task = {
  _id: 'abc123',
  _rev: '1-xyz',
  type: 'task',
  title: 'Buy groceries',
  quadrant: null,
  createdAt: '2026-01-01T00:00:00.000Z',
};

const RefreshTasks = () => {
  const { refetch } = useTaskContext();
  return <button onClick={refetch}>Refresh</button>;
};

describe('TaskCard', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(tasksApi.getTasks).mockResolvedValue([mockTask]);
    vi.mocked(tasksApi.deleteTask).mockResolvedValue(undefined);
  });

  it('should render the task title', async () => {
    render(
      <TaskProvider>
        <DndContext>
          <TaskCard taskId={mockTask._id} />
        </DndContext>
      </TaskProvider>,
    );
    expect(await screen.findByText('Buy groceries')).toBeInTheDocument();
  });

  it('should have a draggable role for acessibility', async () => {
    render(
      <TaskProvider>
        <DndContext>
          <TaskCard taskId={mockTask._id} />
        </DndContext>
      </TaskProvider>,
    );
    const card = await screen.findByRole('button', { name: /Buy groceries/ });
    expect(card).toBeInTheDocument();
    expect(card).toHaveAttribute('aria-roledescription', 'draggable');
    // expect(screen.getByRole('button', { name: /draggable/i })).toBeInTheDocument();
  });

  it('calls removeTask with the latest revision after a refresh', async () => {
    const user = userEvent.setup();
    render(
      <TaskProvider>
        <DndContext>
          <RefreshTasks />
          <TaskCard taskId={mockTask._id} />
        </DndContext>
      </TaskProvider>,
    );

    expect(await screen.findByText(mockTask.title)).toBeInTheDocument();
    const updated = { ...mockTask, title: 'Buy milk', _rev: '2-xyz' };
    vi.mocked(tasksApi.getTasks).mockResolvedValue([updated]);
    await user.click(screen.getByRole('button', { name: 'Refresh' }));
    expect(await screen.findByText(updated.title)).toBeInTheDocument();
    await user.click(await screen.findByRole('button', { name: 'Delete task' }));

    await waitFor(() =>
      expect(tasksApi.deleteTask).toHaveBeenCalledWith(
        mockTask._id,
        updated._rev,
      ),
    );
  });
});

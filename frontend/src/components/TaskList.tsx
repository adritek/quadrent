import { TaskCard } from './TaskCard.js';
import { useTaskContext } from '../context/TaskContext.js';
import { useDroppable } from '@dnd-kit/core';
import { TASK_LIST_DROP_ID } from '../types/task.js';

export const TaskList = () => {
  const { tasks, isLoading, error } = useTaskContext();
  const unassigned = tasks.filter((t) => t.quadrant === null);
  const { setNodeRef, isOver } = useDroppable({
    id: TASK_LIST_DROP_ID,
  });

  if (isLoading) return <p className="p-4 text-sm text-gray-500">Loading...</p>;
  if (error) return <p className="p-4 text-sm text-gray-500">{error}</p>;

  return (
    <ul
      ref={setNodeRef}
      className={`flex flex-col gap-2 p-2 min-h-16 transition-colors ${isOver ? 'bg-gray-100' : ''}`}
    >
      {unassigned.length === 0 && (
        <p className="text-sm text-gray-400 p-2">No tasks yet</p>
      )}
      {unassigned.map((task) => (
        <TaskCard key={task._id} taskId={task._id} />
      ))}
    </ul>
  );
};

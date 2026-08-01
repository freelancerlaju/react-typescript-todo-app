import type { Todo } from '../types';
import { getActiveCount, getCompletedCount } from '../utils';

interface TodoStatsProps {
  todos: Todo[];
}

const TodoStats = ({ todos }: TodoStatsProps) => {
  const active = getActiveCount(todos);
  const completed = getCompletedCount(todos);
  const total = todos.length;
  const highPriority = todos.filter((t) => t.priority === 'high' && !t.completed).length;

  if (total === 0) return null;

  return (
    <div className="todo-stats">
      <div className="todo-stat">
        <span className="todo-stat-value">{total}</span>
        <span className="todo-stat-label">Total</span>
      </div>
      <div className="todo-stat">
        <span className="todo-stat-value">{active}</span>
        <span className="todo-stat-label">Active</span>
      </div>
      <div className="todo-stat">
        <span className="todo-stat-value">{completed}</span>
        <span className="todo-stat-label">Done</span>
      </div>
      {highPriority > 0 && (
        <div className="todo-stat todo-stat-alert">
          <span className="todo-stat-value">{highPriority}</span>
          <span className="todo-stat-label">Urgent</span>
        </div>
      )}
    </div>
  );
};

export default TodoStats;
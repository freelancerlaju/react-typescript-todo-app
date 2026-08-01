import type { FilterPriority, FilterState } from '../types';

interface TodoFilterProps {
  filter: FilterState;
  onFilterChange: (filter: FilterState) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeCount: number;
  completedCount: number;
  totalCount: number;
  onClearCompleted: () => void;
  onClearAll: () => void;
}

const TodoFilter = ({
  filter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  activeCount,
  completedCount,
  totalCount,
  onClearCompleted,
  onClearAll,
}: TodoFilterProps) => {
  return (
    <div className="todo-filter">
      <div className="todo-filter-row">
        <div className="todo-filter-tabs">
          <button
            className={`todo-filter-tab ${filter.status === 'all' ? 'todo-filter-tab-active' : ''}`}
            onClick={() => onFilterChange({ ...filter, status: 'all' })}
          >
            All
          </button>
          <button
            className={`todo-filter-tab ${filter.status === 'active' ? 'todo-filter-tab-active' : ''}`}
            onClick={() => onFilterChange({ ...filter, status: 'active' })}
          >
            Active
          </button>
          <button
            className={`todo-filter-tab ${filter.status === 'completed' ? 'todo-filter-tab-active' : ''}`}
            onClick={() => onFilterChange({ ...filter, status: 'completed' })}
          >
            Completed
          </button>
        </div>
        <div className="todo-filter-selects">
          <div className="todo-search-wrapper">
            <svg className="todo-search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              className="todo-search-input"
              type="text"
              placeholder="Search todos..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
          <select
            className="todo-select"
            value={filter.priority}
            onChange={(e) =>
              onFilterChange({ ...filter, priority: e.target.value as FilterPriority })
            }
          >
            <option value="all">All Priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <button
            className="todo-clear-btn"
            onClick={onClearCompleted}
            disabled={completedCount === 0}
          >
            Clear Done ({completedCount})
          </button>
          <button
            className="todo-clear-all-btn"
            onClick={onClearAll}
            disabled={totalCount === 0}
          >
            Clear All
          </button>
        </div>
      </div>
      <div className="todo-filter-count">
        <span>{activeCount} item{activeCount !== 1 ? 's' : ''} left</span>
      </div>
    </div>
  );
};

export default TodoFilter;
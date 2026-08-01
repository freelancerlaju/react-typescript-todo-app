import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Todo, FilterState } from '../types';
import { loadTodos, saveTodos, getActiveCount, getCompletedCount } from '../utils';
import TodoForm from './TodoForm';
import TodoItem from './TodoItem';
import TodoFilter from './TodoFilter';
import TodoStats from './TodoStats';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

const TOAST_ICONS: Record<Toast['type'], string> = {
  success: '✓',
  error: '✕',
  info: 'ℹ',
  warning: '⚠',
};

const TOAST_COLORS: Record<Toast['type'], string> = {
  success: '#10b981',
  error: '#ef4444',
  info: '#3b82f6',
  warning: '#f59e0b',
};

const MAX_TOASTS = 3;

const TodoApp = () => {
  const [todos, setTodos] = useState<Todo[]>(() => loadTodos());
  const [filter, setFilter] = useState<FilterState>({ status: 'all', priority: 'all' });
  const [searchQuery, setSearchQuery] = useState('');
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addToast = useCallback((message: string, type: Toast['type'] = 'info') => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev.slice(-(MAX_TOASTS - 1)), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  const addTodo = useCallback(
    (data: Omit<Todo, 'id' | 'completed' | 'createdAt'>) => {
      const newTodo: Todo = {
        id: crypto.randomUUID(),
        text: data.text,
        completed: false,
        priority: data.priority,
        createdAt: Date.now(),
        category: data.category,
      };
      setTodos((prev) => [newTodo, ...prev]);
      addToast(`"${data.text}" added`, 'success');
    },
    [addToast]
  );

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const deleteTodo = useCallback(
    (id: string) => {
      const todo = todos.find((t) => t.id === id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
      if (todo) {
        addToast(`"${todo.text}" deleted`, 'error');
      }
    },
    [todos, addToast]
  );

  const editTodo = useCallback(
    (id: string, newText: string) => {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, text: newText } : t))
      );
      addToast('Todo updated', 'success');
    },
    [addToast]
  );

  const clearCompleted = useCallback(() => {
    const count = getCompletedCount(todos);
    setTodos((prev) => prev.filter((t) => !t.completed));
    if (count > 0) {
      addToast(`Cleared ${count} completed item${count !== 1 ? 's' : ''}`, 'info');
    }
  }, [todos, addToast]);

  const clearAll = useCallback(() => {
    setTodos([]);
    addToast('All todos cleared', 'warning');
  }, [addToast]);

  const filteredTodos = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return todos.filter((t) => {
      const statusMatch =
        filter.status === 'all' ||
        (filter.status === 'active' && !t.completed) ||
        (filter.status === 'completed' && t.completed);
      const priorityMatch = filter.priority === 'all' || t.priority === filter.priority;
      const searchMatch =
        !query || t.text.toLowerCase().includes(query) || t.category.toLowerCase().includes(query);
      return statusMatch && priorityMatch && searchMatch;
    });
  }, [todos, filter, searchQuery]);

  return (
    <div className="todo-app">
      <header className="todo-header">
        <div className="todo-title-wrapper">
          <h1 className="todo-title">
            <span className="todo-title-icon">✓</span>
            Todo
          </h1>
          <p className="todo-subtitle">Stay organized. Get things done.</p>
        </div>
      </header>

      <TodoStats todos={todos} />
      <TodoForm onAdd={addTodo} />
      <TodoFilter
        filter={filter}
        onFilterChange={setFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeCount={getActiveCount(todos)}
        completedCount={getCompletedCount(todos)}
        totalCount={todos.length}
        onClearCompleted={clearCompleted}
        onClearAll={clearAll}
      />

      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <div className="todo-empty">
            <p>{todos.length === 0 ? 'No todos yet. Add one above!' : 'No todos match your filters.'}</p>
          </div>
        ) : (
          filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          ))
        )}
      </div>

      <div className="todo-toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`todo-toast todo-toast-${toast.type}`}>
            <span className="todo-toast-icon" style={{ color: TOAST_COLORS[toast.type] }}>
              {TOAST_ICONS[toast.type]}
            </span>
            <span className="todo-toast-message">{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoApp;
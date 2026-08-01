import { useState } from 'react';
import type { Todo } from '../types';
import { formatDate } from '../utils';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

const PRIORITY_COLORS: Record<Todo['priority'], string> = {
  low: '#6ee7b7',
  medium: '#fbbf24',
  high: '#f87171',
};

const TodoItem = ({ todo, onToggle, onDelete, onEdit }: TodoItemProps) => {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleEditSubmit = () => {
    const trimmed = editText.trim();
    if (trimmed && trimmed !== todo.text) {
      onEdit(todo.id, trimmed);
    } else {
      setEditText(todo.text);
    }
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEditSubmit();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setEditing(false);
    }
  };

  const handleDeleteClick = () => {
    if (confirmDelete) {
      onDelete(todo.id);
      setConfirmDelete(false);
    } else {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 3000);
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? 'todo-item-completed' : ''}`}>
      <div className="todo-item-left">
        <button
          className={`todo-checkbox ${todo.completed ? 'todo-checkbox-checked' : ''}`}
          onClick={() => onToggle(todo.id)}
          aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
        >
          {todo.completed && (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </button>
        {editing ? (
          <input
            className="todo-edit-input"
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleEditSubmit}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        ) : (
          <span
            className="todo-text"
            onDoubleClick={() => setEditing(true)}
            title="Double-click to edit"
          >
            {todo.text}
          </span>
        )}
      </div>
      <div className="todo-item-right">
        <span
          className="todo-priority-dot"
          style={{ backgroundColor: PRIORITY_COLORS[todo.priority] }}
          title={`Priority: ${todo.priority}`}
        />
        <span className="todo-category">{todo.category}</span>
        <span className="todo-date">{formatDate(todo.createdAt)}</span>
        <button
          className="todo-edit-btn"
          onClick={() => {
            setEditText(todo.text);
            setEditing(true);
          }}
          aria-label="Edit todo"
          title="Edit"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
        </button>
        {confirmDelete ? (
          <div className="todo-delete-confirm">
            <span className="todo-confirm-text">Delete?</span>
            <button className="todo-confirm-yes" onClick={() => onDelete(todo.id)} aria-label="Confirm delete">
              Yes
            </button>
            <button className="todo-confirm-no" onClick={() => setConfirmDelete(false)} aria-label="Cancel delete">
              No
            </button>
          </div>
        ) : (
          <button className="todo-delete-btn" onClick={handleDeleteClick} aria-label="Delete todo">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default TodoItem;
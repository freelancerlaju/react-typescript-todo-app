import { useState } from 'react';
import type { Todo } from '../types';

interface TodoFormProps {
  onAdd: (todo: Omit<Todo, 'id' | 'completed' | 'createdAt'>) => void;
}

const CATEGORIES = ['Work', 'Personal', 'Health', 'Finance', 'Learning', 'Shopping'];

const TodoForm = ({ onAdd }: TodoFormProps) => {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Todo['priority']>('medium');
  const [category, setCategory] = useState(CATEGORIES[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd({
      text: trimmed,
      priority,
      category,
    });
    setText('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="todo-form-row">
        <input
          className="todo-input"
          type="text"
          placeholder="What needs to be done?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={200}
        />
        <select
          className="todo-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value as Todo['priority'])}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <select
          className="todo-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <button className="todo-add-btn" type="submit">
          Add
        </button>
      </div>
    </form>
  );
};

export default TodoForm;
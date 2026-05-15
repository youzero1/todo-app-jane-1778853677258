import { useState } from 'react';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import clsx from 'clsx';
import { Todo } from '@/types';
import styles from './TodoItem.module.css';

type TodoItemProps = {
  todo: Todo;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  editTodo: (id: string, text: string) => void;
};

const PRIORITY_LABELS: Record<string, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

export default function TodoItem({ todo, toggleTodo, deleteTodo, editTodo }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  function handleEditSubmit(): void {
    if (editText.trim()) {
      editTodo(todo.id, editText);
    } else {
      setEditText(todo.text);
    }
    setIsEditing(false);
  }

  function handleEditKeyDown(e: React.KeyboardEvent<HTMLInputElement>): void {
    if (e.key === 'Enter') handleEditSubmit();
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  }

  return (
    <li className={clsx(styles.item, todo.completed && styles.completed)}>
      <button
        className={clsx(styles.checkbox, todo.completed && styles.checkboxChecked)}
        onClick={() => toggleTodo(todo.id)}
        aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {todo.completed && <Check size={14} strokeWidth={3} />}
      </button>

      <div className={styles.content}>
        {isEditing ? (
          <input
            className={styles.editInput}
            value={editText}
            autoFocus
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
            onKeyDown={handleEditKeyDown}
            onBlur={handleEditSubmit}
          />
        ) : (
          <span className={styles.text}>{todo.text}</span>
        )}
        <span className={clsx(styles.badge, styles[`priority-${todo.priority}`])}>
          {PRIORITY_LABELS[todo.priority]}
        </span>
      </div>

      <div className={styles.actions}>
        {!todo.completed && (
          <button
            className={clsx(styles.actionBtn, styles.editBtn)}
            onClick={() => {
              setEditText(todo.text);
              setIsEditing(true);
            }}
            aria-label="Edit task"
          >
            {isEditing ? <X size={16} /> : <Pencil size={16} />}
          </button>
        )}
        {isEditing && (
          <button
            className={clsx(styles.actionBtn, styles.saveBtn)}
            onClick={handleEditSubmit}
            aria-label="Save edit"
          >
            <Check size={16} />
          </button>
        )}
        <button
          className={clsx(styles.actionBtn, styles.deleteBtn)}
          onClick={() => deleteTodo(todo.id)}
          aria-label="Delete task"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </li>
  );
}

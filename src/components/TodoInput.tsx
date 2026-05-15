import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Priority } from '@/types';
import styles from './TodoInput.module.css';

type TodoInputProps = {
  addTodo: (text: string, priority: Priority) => void;
};

export default function TodoInput({ addTodo }: TodoInputProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    addTodo(text, priority);
    setText('');
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        placeholder="Add a new task..."
        value={text}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
      />
      <select
        className={styles.select}
        value={priority}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setPriority(e.target.value as Priority)}
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button className={styles.button} type="submit" disabled={!text.trim()}>
        <Plus size={20} />
        <span>Add</span>
      </button>
    </form>
  );
}

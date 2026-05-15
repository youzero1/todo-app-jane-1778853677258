import { CheckSquare } from 'lucide-react';
import styles from './TodoHeader.module.css';

export default function TodoHeader() {
  return (
    <header className={styles.header}>
      <CheckSquare size={32} className={styles.icon} />
      <h1 className={styles.title}>My Todos</h1>
    </header>
  );
}

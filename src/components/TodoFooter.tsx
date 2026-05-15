import styles from './TodoFooter.module.css';

type TodoFooterProps = {
  activeCount: number;
  completedCount: number;
  clearCompleted: () => void;
};

export default function TodoFooter({ activeCount, completedCount, clearCompleted }: TodoFooterProps) {
  return (
    <div className={styles.footer}>
      <span className={styles.count}>
        {activeCount} {activeCount === 1 ? 'task' : 'tasks'} remaining
      </span>
      {completedCount > 0 && (
        <button className={styles.clearBtn} onClick={clearCompleted}>
          Clear completed ({completedCount})
        </button>
      )}
    </div>
  );
}

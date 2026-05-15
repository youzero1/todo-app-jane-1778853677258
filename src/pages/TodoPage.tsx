import TodoHeader from '@/components/TodoHeader';
import TodoInput from '@/components/TodoInput';
import TodoFilters from '@/components/TodoFilters';
import TodoList from '@/components/TodoList';
import TodoFooter from '@/components/TodoFooter';
import { useTodos } from '@/hooks/useTodos';
import styles from './TodoPage.module.css';

export default function TodoPage() {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    activeCount,
    completedCount,
  } = useTodos();

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <TodoHeader />
        <TodoInput addTodo={addTodo} />
        <div className={styles.card}>
          <TodoFilters filter={filter} setFilter={setFilter} />
          <TodoList
            todos={todos}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
            editTodo={editTodo}
          />
          <TodoFooter
            activeCount={activeCount}
            completedCount={completedCount}
            clearCompleted={clearCompleted}
          />
        </div>
      </div>
    </div>
  );
}

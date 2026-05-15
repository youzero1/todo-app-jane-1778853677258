import { ListTodo } from 'lucide-react';
import { Todo } from '@/types';
import TodoItem from '@/components/TodoItem';
import styles from './TodoList.module.css';

type TodoListProps = {
  todos: Todo[];
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  editTodo: (id: string, text: string) => void;
};

export default function TodoList({ todos, toggleTodo, deleteTodo, editTodo }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className={styles.empty}>
        <ListTodo size={48} className={styles.emptyIcon} />
        <p className={styles.emptyText}>No tasks here!</p>
        <p className={styles.emptySubText}>Add a task above to get started.</p>
      </div>
    );
  }

  return (
    <ul className={styles.list}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />
      ))}
    </ul>
  );
}

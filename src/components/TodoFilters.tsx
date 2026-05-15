import clsx from 'clsx';
import { FilterType } from '@/types';
import styles from './TodoFilters.module.css';

type TodoFiltersProps = {
  filter: FilterType;
  setFilter: (f: FilterType) => void;
};

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export default function TodoFilters({ filter, setFilter }: TodoFiltersProps) {
  return (
    <div className={styles.filters}>
      {FILTERS.map((f) => (
        <button
          key={f.value}
          className={clsx(styles.btn, filter === f.value && styles.active)}
          onClick={() => setFilter(f.value)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

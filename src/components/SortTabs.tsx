import { useDispatch, useSelector } from 'react-redux';
import { setSortType } from '../features/tickets/ticketsSlice';
import type { RootState, AppDispatch } from '../app/store';

const SortTabs = () => {
  const dispatch = useDispatch<AppDispatch>();
  const sortType = useSelector((state: RootState) => state.tickets.sortType);

  return (
    <div className="sort-tabs">
      <button
        onClick={() => dispatch(setSortType('cheap'))}
        className={sortType === 'cheap' ? 'active' : ''}
      >
        Самый дешевый
      </button>

      <button
        onClick={() => dispatch(setSortType('fast'))}
        className={sortType === 'fast' ? 'active' : ''}
      >
        Самый быстрый
      </button>

      <button
        onClick={() => dispatch(setSortType('optimal'))}
        className={sortType === 'optimal' ? 'active' : ''}
      >
        Самый оптимальный
      </button>
    </div>
  );
};

export default SortTabs;

import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../app/store';
import { loadMore } from '../features/tickets/ticketsSlice';

const LoadMoreButton = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { tickets, visibleCount } = useSelector(
    (state: RootState) => state.tickets
  );

  // если билетов меньше либо равно чем уже показано — кнопку не показываем
  if (visibleCount >= tickets.length) {
    return null;
  }

  return (
    <button className='load-more-btn' onClick={() => dispatch(loadMore())}>
      Загрузить ещё билеты
    </button>
  );
};

export default LoadMoreButton;

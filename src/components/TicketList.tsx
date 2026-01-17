import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTickets } from '../features/tickets/ticketsThunks';
import type { RootState, AppDispatch } from '../app/store';
import TicketCard from './TicketCard';

const TicketList = () => {
  const dispatch = useDispatch<AppDispatch>();

  const {
    tickets,
    status,
    sortType,
    visibleCount,
    filters,
  } = useSelector((state: RootState) => state.tickets);

  useEffect(() => {
    dispatch(fetchTickets());
  }, [dispatch]);

  if (status === 'loading') return <p>Загрузка билетов...</p>;
  if (status === 'error') return <p>Ошибка загрузки</p>;

  // Фильтруем билеты по выбранным фильтрам
  const filteredTickets = tickets.filter((ticket) => {
    const byConnections =
      filters.connections.length === 0 ||
      filters.connections.includes(ticket.connectionAmount ?? 0);

    const byCompany =
      filters.companies.length === 0 ||
      filters.companies.includes(ticket.company);

    return byConnections && byCompany;
  });

  // Сортируем билеты по выбранному типу
  const sortedTickets = [...filteredTickets].sort((a, b) => {
    if (sortType === 'cheap') return a.price - b.price;
    if (sortType === 'fast') return a.duration - b.duration;
    return a.price + a.duration - (b.price + b.duration);
  });

  // Берем только видимые билеты
  const visibleTickets = sortedTickets.slice(0, visibleCount);

  // Если билетов нет после фильтров
  if (visibleTickets.length === 0) {
    return <p>Билеты не найдены по выбранным фильтрам</p>;
  }

  return (
    <div>
      {visibleTickets.map((ticket) => (
        <TicketCard key={ticket.id} ticket={ticket} />
      ))}
    </div>
  );
};

export default TicketList;

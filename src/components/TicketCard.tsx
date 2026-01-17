import type { Ticket } from '../features/tickets/types';

interface Props {
  ticket: Ticket;
}

const TicketCard = ({ ticket }: Props) => {
  const hours = Math.floor(ticket.duration / 60);
  const minutes = ticket.duration % 60;

  const getConnectionsText = (connections: number | null) => {
    if (connections === 0 || connections === null) return 'Без пересадок';
    if (connections === 1) return '1 пересадка';
    return `${connections} пересадки`;
  };

  return (
    <div className="ticket-card">
      {/* Верхняя часть */}
      <div className="ticket-header">
        <div className="ticket-price">
          {ticket.price.toLocaleString()} {ticket.currency}
        </div>

        {/* Логотип компании из API */}
        {ticket.logo && (
          <img
            src={ticket.logo}
            alt={ticket.company}
            className="ticket-company-logo"
          />
        )}
      </div>

      {/* Нижняя часть */}
      <div className="ticket-info">
        {/* Маршрут */}
        <div className="ticket-column">
          <div className="ticket-label">{ticket.from} – {ticket.to}</div>
          <div className="ticket-value">{ticket.time.startTime} – {ticket.time.endTime}</div>
        </div>

        {/* В пути */}
        <div className="ticket-column">
          <div className="ticket-label">В пути</div>
          <div className="ticket-value">{hours} ч {minutes} мин</div>
        </div>

        {/* Пересадки */}
        <div className="ticket-column">
          <div className="ticket-label">Пересадки</div>
          <div className="ticket-value">{getConnectionsText(ticket.connectionAmount)}</div>
        </div>
      </div>
    </div>
  );
};

export default TicketCard;

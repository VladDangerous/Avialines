import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../app/store';
import { toggleConnection, toggleCompany } from '../features/tickets/ticketsSlice';
import './styles/MobileFilters.css';

const MobileFilters = () => {
  const dispatch = useDispatch();
  const { connections, companies } = useSelector(
    (state: RootState) => state.tickets.filters
  );
  const [open, setOpen] = useState(false);

  const getFiltersText = () => {
    const companyText = companies.length ? companies.join(', ') : 'Любая авиакомпания';
    const connectionsText =
      connections.length === 0
        ? 'любое кол-во пересадок'
        : connections
            .sort((a, b) => a - b)
            .map(c => (c === 0 ? 'Без пересадок' : `${c} пересадка${c > 1 ? 'и' : ''}`))
            .join(', ');
    return `${companyText}, ${connectionsText}`;
  };

  return (
    <div className="mobile-filters">
      <div className="mobile-filters-header" onClick={() => setOpen(!open)}>
        <span className="filters-text">{getFiltersText()}</span>
        <span className="toggle-btn">{open ? '▲ Скрыть настройки' : '▼ Открыть настройки'}</span>
      </div>

      {open && (
        <div className="mobile-filters-content">
          {/* Компании */}
          <div className="filters-column">
            <div className="filters-title">Компании</div>
            {['Победа', 'Red Wings', 'S7 Airlines'].map(company => (
              <label key={company}>
                <input
                  type="checkbox"
                  checked={companies.includes(company)}
                  onChange={() => dispatch(toggleCompany(company))}
                />
                {company}
              </label>
            ))}
          </div>

          {/* Пересадки */}
          <div className="filters-column">
            <div className="filters-title">Количество пересадок</div>
            {[0, 1, 2, 3].map(c => (
              <label key={c}>
                <input
                  type="checkbox"
                  checked={connections.includes(c)}
                  onChange={() => dispatch(toggleConnection(c))}
                />
                {c === 0 ? 'Без пересадок' : c === 1 ? '1 пересадка' : `${c} пересадки`}
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileFilters;

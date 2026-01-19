import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../app/store';
import { toggleConnection, toggleCompany } from '../features/tickets/ticketsSlice';
import arrow from '../assets/icons/arrow-down.svg';
import './styles/MobileFilters.css';

const MobileFilters = () => {
  const dispatch = useDispatch();
  const { connections, companies } = useSelector(
    (state: RootState) => state.tickets.filters
  );

  const [open, setOpen] = useState(false);

  const getFiltersText = () => {
    const companyText = companies.length
      ? companies.join(', ')
      : 'Любая авиакомпания';

    const connectionsText =
      connections.length === 0
        ? 'любое кол-во пересадок'
        : [...connections]
            .sort((a, b) => a - b)
            .map(c =>
              c === 0
                ? 'Без пересадок'
                : c === 1
                ? '1 пересадка'
                : `${c} пересадки`
            )
            .join(', ');

    return `${companyText}, ${connectionsText}`;
  };

  return (
    <div className="mobile-filters">
      {/* ===== Верхняя панель ===== */}
      <div
        className="mobile-filters-header"
        onClick={() => setOpen(prev => !prev)}
      >
        <span className="filters-text">{getFiltersText()}</span>

        <span className="toggle-btn">
          {open ? 'Скрыть настройки' : 'Открыть настройки'}
          <img
            src={arrow}
            alt="arrow"
            className={`toggle-arrow ${open ? 'open' : ''}`}
          />
        </span>
      </div>

      {/* ===== Выпадающий блок ===== */}
      {open && (
        <div className="mobile-filters-content">
          {/* ===== Пересадки ===== */}
          <div className="mf-column">
            <div className="mf-title">Количество пересадок</div>

            {[0, 1, 2, 3].map(c => (
              <label key={c} className="mf-filter-item">
                <input
                  type="checkbox"
                  checked={connections.includes(c)}
                  onChange={() => dispatch(toggleConnection(c))}
                />
                <span className="mf-checkbox mf-checkbox-square" />
                {c === 0
                  ? 'Без пересадок'
                  : c === 1
                  ? '1 пересадка'
                  : `${c} пересадки`}
              </label>
            ))}
          </div>

          {/* ===== Компании ===== */}
          <div className="mf-column">
            <div className="mf-title">Компании</div>

            {['Победа', 'Red Wings', 'S7 Airlines'].map(company => (
              <label key={company} className="mf-filter-item">
                <input
                  type="checkbox"
                  checked={companies.includes(company)}
                  onChange={() => dispatch(toggleCompany(company))}
                />
                <span className="mf-checkbox mf-checkbox-round" />
                {company}
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileFilters;

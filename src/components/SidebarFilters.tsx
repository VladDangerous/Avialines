import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../app/store';
import { toggleConnection, toggleCompany } from '../features/tickets/ticketsSlice';
import './styles/SidebarFilters.css';

const SidebarFilters = () => {
  const dispatch = useDispatch();
  const { connections, companies } = useSelector(
    (state: RootState) => state.tickets.filters
  );

  return (
    <div className="filters">
      {/* ===== Блок пересадок ===== */}
      <div className="filter-block">
        <h4 className="filter-title">Количество пересадок</h4>
        {[0, 1, 2, 3].map(c => (
          <label key={c} className="filter-item">
            <input
              className="filter-checkbox"
              type="checkbox"
              checked={connections.includes(c)}
              onChange={() => dispatch(toggleConnection(c))}
            />
            <span className="custom-checkbox checkbox-square" />
            {c === 0 ? 'Без пересадок' : c === 1 ? '1 пересадка' : `${c} пересадки`}
          </label>
        ))}
      </div>

      {/* ===== Блок компаний ===== */}
      <div className="filter-block">
        <h4 className="filter-title">Компании</h4>
        {['Победа', 'Red Wings', 'S7 Airlines'].map(company => (
          <label key={company} className="filter-item">
            <input
              className="filter-checkbox"
              type="checkbox"
              checked={companies.includes(company)}
              onChange={() => dispatch(toggleCompany(company))}
            />
            <span className="custom-checkbox checkbox-round" />
            {company}
          </label>
        ))}
      </div>
    </div>
  );
};

export default SidebarFilters;

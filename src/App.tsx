import Header from './components/Header';
import SidebarFilters from './components/SidebarFilters';
import SortTabs from './components/SortTabs';
import TicketList from './components/TicketList';
import LoadMoreButton from './components/LoadMoreButton';
import MobileFilters from './components/MobileFilters';

import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';

function App() {
  return (
    <div className="container">
      <Header />

      <div className="layout">
        {/* Сайдбар — только для ПК */}
        <aside className="sidebar desktop-only">
          <SidebarFilters />
        </aside>

        <main className="content">
          <SortTabs />

          {/* Мобильные фильтры только на мобильных */}
          <div className="mobile-only">
            <MobileFilters />
          </div>

          <TicketList />
          <LoadMoreButton />
        </main>
      </div>
    </div>
  );
}

export default App;

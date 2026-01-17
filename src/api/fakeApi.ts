import type { Ticket } from '../features/tickets/types';

// Логотипы
import PobedaLogo from '../assets/airlines/pobeda.svg';
import S7Logo from '../assets/airlines/s7.svg';
import RedWingsLogo from '../assets/airlines/red-wings.svg';

export const fetchTicketsApi = (): Promise<Ticket[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          from: 'MOW',
          to: 'LED',
          company: 'Победа',
          logo: PobedaLogo,
          price: 3500,
          currency: 'RUB',
          time: { startTime: '08:00', endTime: '09:30' },
          duration: 90,
          date: '2026-01-12',
          connectionAmount: null,
        },
        {
          id: 2,
          from: 'MOW',
          to: 'KZN',
          company: 'S7 Airlines',
          logo: S7Logo,
          price: 7200,
          currency: 'RUB',
          time: { startTime: '12:00', endTime: '15:30' },
          duration: 210,
          date: '2026-01-12',
          connectionAmount: 1,
        },
        {
          id: 3,
          from: 'MOW',
          to: 'AER',
          company: 'Red Wings',
          logo: RedWingsLogo,
          price: 9800,
          currency: 'RUB',
          time: { startTime: '06:30', endTime: '10:00' },
          duration: 210,
          date: '2026-01-12',
          connectionAmount: 2,
        },
        {
          id: 4,
          from: 'MOW',
          to: 'SVX',
          company: 'S7 Airlines',
          logo: S7Logo,
          price: 5400,
          currency: 'RUB',
          time: { startTime: '14:00', endTime: '16:00' },
          duration: 120,
          date: '2026-01-13',
          connectionAmount: 0,
        },
        {
          id: 5,
          from: 'MOW',
          to: 'EGO',
          company: 'Победа',
          logo: PobedaLogo,
          price: 2500,
          currency: 'RUB',
          time: { startTime: '09:00', endTime: '11:00' },
          duration: 120,
          date: '2026-01-14',
          connectionAmount: null,
        },
        {
          id: 6,
          from: 'MOW',
          to: 'LED',
          company: 'Red Wings',
          logo: RedWingsLogo,
          price: 4100,
          currency: 'RUB',
          time: { startTime: '18:00', endTime: '19:30' },
          duration: 90,
          date: '2026-01-15',
          connectionAmount: null,
        },
      ]);
    }, 1000);
  });
};

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Ticket } from './types';
import { fetchTickets } from './ticketsThunks';

interface FiltersState {
  connections: number[]; 
  companies: string[];  
}

interface TicketsState {
  tickets: Ticket[];
  status: 'idle' | 'loading' | 'success' | 'error';
  sortType: 'cheap' | 'fast' | 'optimal';
  visibleCount: number;
  filters: FiltersState;
}

const initialState: TicketsState = {
  tickets: [],
  status: 'idle',
  sortType: 'cheap',
  visibleCount: 3,
  filters: {
    connections: [],
    companies: [],
  },
};

const ticketsSlice = createSlice({
  name: 'tickets',
  initialState,
  reducers: {
    setSortType(state, action: PayloadAction<TicketsState['sortType']>) {
      state.sortType = action.payload;
      state.visibleCount = 3;
    },

    loadMore(state) {
      state.visibleCount += 3;
    },

    toggleConnection(state, action: PayloadAction<number>) {
      const value = action.payload;

      if (state.filters.connections.includes(value)) {
        state.filters.connections = state.filters.connections.filter(
          (item) => item !== value
        );
      } else {
        state.filters.connections.push(value);
      }

      state.visibleCount = 3;
    },

    toggleCompany(state, action: PayloadAction<string>) {
      const value = action.payload;

      if (state.filters.companies.includes(value)) {
        state.filters.companies = state.filters.companies.filter(
          (item) => item !== value
        );
      } else {
        state.filters.companies.push(value);
      }

      state.visibleCount = 3;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchTickets.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTickets.fulfilled, (state, action: PayloadAction<Ticket[]>) => {
        state.status = 'success';
        state.tickets = action.payload;
        state.visibleCount = 3;
      })
      .addCase(fetchTickets.rejected, (state) => {
        state.status = 'error';
      });
  },
});

export const {
  setSortType,
  loadMore,
  toggleConnection,
  toggleCompany,
} = ticketsSlice.actions;

export default ticketsSlice.reducer;

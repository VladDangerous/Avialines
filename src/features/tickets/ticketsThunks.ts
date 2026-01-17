import { createAsyncThunk } from '@reduxjs/toolkit';
import { fetchTicketsApi } from '../../api/fakeApi';
import type { Ticket } from './types';

export const fetchTickets = createAsyncThunk<Ticket[]>(
  'tickets/fetchTickets',
  async () => {
    const tickets = await fetchTicketsApi();
    return tickets;
  }
);

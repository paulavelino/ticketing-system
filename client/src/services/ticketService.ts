import api from './api';
import type { Ticket, CreateTicketDto, UpdateTicketDto  } from '../types/ticket';

export const getTickets = async (): Promise<Ticket[]> => {
    const response = await api.get<Ticket[]>('/tickets');
    return response.data;
};

export const getTicket = async (id: number): Promise<Ticket> => {
    const response = await api.get<Ticket>(`/tickets/${id}`);
    return response.data;
};

export const createTicket = async (data: CreateTicketDto): Promise<Ticket> => {
    const response = await api.post<Ticket>('/tickets', data);
    return response.data;
};

export const updateTicket = async (id: number, data: UpdateTicketDto): Promise<void> => {
    await api.put(`/tickets/${id}`, data);
};

export const deleteTicket = async (id: number): Promise<void> => {
    await api.delete(`/tickets/${id}`);
};

export const getSearchedTickets = async (name: string): Promise<Ticket[]> => {
    const response = await api.get<Ticket[]>(`/tickets/search`,{
        params: {
            name: name
        }
    });
    return response.data;
};
import { useEffect, useState } from 'react';
import type { Ticket } from '../types/ticket';
import { getTickets, deleteTicket } from '../services/ticketService';
import TicketModal from '../components/TicketModal';

function Tickets() {
    const [tickets, setTickets] = useState<Ticket[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
    const [deletingTicketId, setDeletingTicketId] = useState<number | null>(null);

    const fetchTickets = async () => {
        try {
            const data = await getTickets();
            setTickets(data);
        } catch (error) {
            console.error('Error fetching tickets:', error);
            setError('Failed to load tickets.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this ticket?'
        );

        if (!confirmed) {
            return;
        }

        try {
            setDeletingTicketId(id);
            await deleteTicket(id);
            await fetchTickets();
        } catch (error) {
            console.error('Error deleting ticket:', error);
            setError('Failed to delete ticket.');
        } finally {
            setDeletingTicketId(null);
        }
    };

    useEffect(() => {
        let isMounted = true;

        getTickets()
        .then((data) => {
            if (isMounted) {
                setTickets(data);
            }
        })
        .catch((error) => {
            console.error('Error fetching tickets:', error);

            if (isMounted) {
                setError('Failed to load tickets.');
            }
        })
        .finally(() => {
            if (isMounted) {
                setLoading(false);
            }
        });

        return () => {
            isMounted = false;
        };
    }, []);

    if (loading) {
        return <p>Loading tickets...</p>;
    }

    return (
        <div>
            {/* Page Heading */}
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Tickets
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        View and manage all support tickets.
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-blue-50 px-4 py-2">
                        <span className="text-sm font-medium text-blue-700">
                            Total Tickets: {tickets.length}
                        </span>
                    </div>

                    <button
                        onClick={() => setShowModal(true)}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        + Create Ticket
                    </button>
                </div>

            </div>

            {/* Tickets Table */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                {loading ? (
                    <p className="p-6 text-gray-500">
                        Loading tickets...
                    </p>
                ) : error ? (
                    <p className="p-6 text-red-600">
                        {error}
                    </p>
                ) : tickets.length === 0 ? (
                    <p className="p-6 text-gray-500">
                        No tickets found.
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                                <tr>
                                    <th className="px-6 py-4">ID</th>
                                    <th className="px-6 py-4">Title</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Priority</th>
                                    <th className="px-6 py-4">Created At</th>
                                    <th className="px-6 py-3 text-left">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">
                                {tickets.map((ticket) => (
                                    <tr
                                        key={ticket.id}
                                        className="hover:bg-gray-50"
                                    >
                                        <td className="px-6 py-4 font-medium text-gray-700">
                                            #{ticket.id}
                                        </td>

                                        <td className="px-6 py-4 font-medium text-gray-800">
                                            {ticket.title}
                                        </td>

                                        <td className="px-6 py-4">
                                            <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                                                ticket.status === 'Open'
                                                    ? 'bg-green-100 text-green-700'
                                                    : ticket.status === 'In Progress'
                                                        ? 'bg-yellow-100 text-yellow-700'
                                                        : 'bg-gray-100 text-gray-700'
                                            }`}>
                                                {ticket.status}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4">
                                            <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                                                ticket.priority === 'High'
                                                    ? 'bg-red-100 text-red-700'
                                                    : ticket.priority === 'Medium'
                                                        ? 'bg-orange-100 text-orange-700'
                                                        : 'bg-blue-100 text-blue-700'
                                            }`}>
                                                {ticket.priority}
                                            </span>
                                        </td>

                                        <td className="px-6 py-4 text-gray-500">
                                            {new Date(ticket.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <button
                                                    onClick={() => setSelectedTicket(ticket)}
                                                    className="text-blue-600 hover:text-blue-800"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(ticket.id)}
                                                    disabled={deletingTicketId === ticket.id}
                                                    className="text-red-600 hover:text-red-800 disabled:opacity-50"
                                                >
                                                    {deletingTicketId === ticket.id ? 'Deleting...' : 'Delete'}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Create Ticket Modal */}
            {showModal && (
                <TicketModal
                    mode="create"
                    onClose={() => setShowModal(false)}
                    onSaved={fetchTickets}
                />
            )}

            {/* Edit Ticket Modal */}
            {selectedTicket && (
                <TicketModal
                    key={selectedTicket.id}
                    mode="edit"
                    ticket={selectedTicket}
                    onClose={() => setSelectedTicket(null)}
                    onSaved={fetchTickets}
                />
            )}

        </div>
    );
}

export default Tickets;
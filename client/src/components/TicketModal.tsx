
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import type {Ticket, CreateTicketDto, UpdateTicketDto } from '../types/ticket';
import { createTicket, updateTicket } from '../services/ticketService';

interface TicketFormData {
    title: string;
    description: string;
    status: string;
    priority: string;
}

type TicketModalProps =
    | {
        mode: 'create';
        onClose: () => void;
        onSaved: () => void;
    }
    | {
        mode: 'edit';
        ticket: Ticket;
        onClose: () => void;
        onSaved: () => void;
    };

function TicketModal(props: TicketModalProps) {
    const isEditing = props.mode === 'edit';

    const [formData, setFormData] = useState<TicketFormData>(() => ({
        title: isEditing ? props.ticket.title : '',
        description: isEditing ? props.ticket.description : '',
        status: isEditing ? props.ticket.status : 'Open',
        priority: isEditing ? props.ticket.priority : 'Medium',
    }));

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError('');

            if (props.mode === 'create') {
                const data: CreateTicketDto = {
                    title: formData.title,
                    description: formData.description,
                    priority: formData.priority,
                };

                await createTicket(data);
            } else {
                const data: UpdateTicketDto = {
                    title: formData.title,
                    description: formData.description,
                    status: formData.status,
                    priority: formData.priority,
                };

                await updateTicket(props.ticket.id, data);
            }

            props.onSaved();
            props.onClose();
        } catch (error) {
            console.error('Error saving ticket:', error);

            setError(
                `Failed to ${isEditing ? 'update' : 'create'} ticket. Please try again.`
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">

                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-800">
                        {isEditing
                            ? `Edit Ticket #${props.ticket.id}`
                            : 'Create Ticket'}
                    </h2>

                    <button
                        type="button"
                        onClick={props.onClose}
                        className="text-2xl text-gray-400 hover:text-gray-600"
                    >
                        &times;
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Title */}
                    <div className="mb-4">
                        <label
                            htmlFor="title"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            Title
                        </label>

                        <input
                            id="title"
                            name="title"
                            type="text"
                            required
                            value={formData.title}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                            placeholder="Enter ticket title"
                        />
                    </div>

                    {/* Description */}
                    <div className="mb-4">
                        <label
                            htmlFor="description"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            Description
                        </label>

                        <textarea
                            id="description"
                            name="description"
                            required
                            rows={4}
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                            placeholder="Describe the issue..."
                        />
                    </div>

                    {/* Status - Edit only */}
                    {isEditing && (
                        <div className="mb-4">
                            <label
                                htmlFor="status"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Status
                            </label>

                            <select
                                id="status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                            >
                                <option value="Open">Open</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Closed">Closed</option>
                            </select>
                        </div>
                    )}

                    {/* Priority */}
                    <div className="mb-6">
                        <label
                            htmlFor="priority"
                            className="mb-2 block text-sm font-medium text-gray-700"
                        >
                            Priority
                        </label>

                        <select
                            id="priority"
                            name="priority"
                            value={formData.priority}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                        >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                    </div>

                    {error && (
                        <p className="mb-4 text-sm text-red-600" role="alert">
                            {error}
                        </p>
                    )}

                    {/* Buttons */}
                    <div className="flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={props.onClose}
                            disabled={saving}
                            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={saving}
                            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {saving
                                ? 'Saving...'
                                : isEditing
                                    ? 'Save Changes'
                                    : 'Create Ticket'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default TicketModal;

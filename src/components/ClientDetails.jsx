import { useState, useEffect } from 'react';
import { fetchClients, addClient, updateClient, deleteClient } from '../utils/clientStorage';
import './ClientDetails.css';

export default function ClientDetails({ client, setClient }) {
    const [activeTab, setActiveTab] = useState('existing'); // 'existing' or 'new'
    const [savedClients, setSavedClients] = useState([]);
    const [selectedClientId, setSelectedClientId] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    // Load clients on mount
    useEffect(() => {
        loadClients();
    }, []);

    const loadClients = async () => {
        setIsLoading(true);
        const clients = await fetchClients();
        setSavedClients(clients);
        setIsLoading(false);

        // If no saved clients, switch to "new" tab
        if (clients.length === 0) {
            setActiveTab('new');
        }
    };

    const handleChange = (field, value) => {
        setClient(prev => ({ ...prev, [field]: value }));
    };

    const handleSelectClient = (clientId) => {
        setSelectedClientId(clientId);
        const selected = savedClients.find(c => c.id === clientId);
        if (selected) {
            setClient({
                name: selected.name || '',
                address: selected.address || '',
                gst: selected.gst || '',
                phone: selected.phone || ''
            });
            setIsEditing(false);
        }
    };

    const handleSaveNewClient = async () => {
        if (!client.name.trim()) {
            alert('Please enter a client name');
            return;
        }

        setIsSaving(true);
        const newClient = await addClient({
            name: client.name,
            address: client.address,
            gst: client.gst,
            phone: client.phone
        });

        if (newClient) {
            setSavedClients(prev => [...prev, newClient]);
            setSelectedClientId(newClient.id);
            setActiveTab('existing');
            alert('Client saved successfully!');
        } else {
            alert('Failed to save client. Please try again.');
        }
        setIsSaving(false);
    };

    const handleUpdateClient = async () => {
        if (!selectedClientId) return;

        setIsSaving(true);
        const success = await updateClient(selectedClientId, {
            name: client.name,
            address: client.address,
            gst: client.gst,
            phone: client.phone
        });

        if (success) {
            setSavedClients(prev =>
                prev.map(c => c.id === selectedClientId
                    ? { ...c, name: client.name, address: client.address, gst: client.gst, phone: client.phone }
                    : c
                )
            );
            setIsEditing(false);
            alert('Client updated successfully!');
        } else {
            alert('Failed to update client. Please try again.');
        }
        setIsSaving(false);
    };

    const handleDeleteClient = async () => {
        if (!selectedClientId) return;

        const clientName = savedClients.find(c => c.id === selectedClientId)?.name;
        if (!confirm(`Are you sure you want to delete "${clientName}"?`)) {
            return;
        }

        setIsSaving(true);
        const success = await deleteClient(selectedClientId);

        if (success) {
            setSavedClients(prev => prev.filter(c => c.id !== selectedClientId));
            setSelectedClientId('');
            setClient({ name: '', address: '', gst: '', phone: '' });

            // Switch to new tab if no clients left
            if (savedClients.length <= 1) {
                setActiveTab('new');
            }
        } else {
            alert('Failed to delete client. Please try again.');
        }
        setIsSaving(false);
    };

    const handleClearForm = () => {
        setClient({ name: '', address: '', gst: '', phone: '' });
        setSelectedClientId('');
        setIsEditing(false);
    };

    return (
        <section className="client-details card no-print">
            <div className="card-header">
                <h2 className="section-title">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                    Client Details
                </h2>
            </div>

            {/* Tabs */}
            <div className="client-tabs">
                <button
                    className={`client-tab ${activeTab === 'existing' ? 'active' : ''}`}
                    onClick={() => setActiveTab('existing')}
                    disabled={savedClients.length === 0}
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
                    </svg>
                    Select Existing
                    {savedClients.length > 0 && <span className="client-count">{savedClients.length}</span>}
                </button>
                <button
                    className={`client-tab ${activeTab === 'new' ? 'active' : ''}`}
                    onClick={() => { setActiveTab('new'); handleClearForm(); }}
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                        <circle cx="8.5" cy="7" r="4" />
                        <line x1="20" y1="8" x2="20" y2="14" />
                        <line x1="23" y1="11" x2="17" y2="11" />
                    </svg>
                    Add New
                </button>
            </div>

            <div className="card-body">
                {isLoading ? (
                    <div className="loading-state">
                        <span className="spinner"></span>
                        Loading clients...
                    </div>
                ) : (
                    <>
                        {/* Select Existing Tab */}
                        {activeTab === 'existing' && savedClients.length > 0 && (
                            <div className="existing-client-section">
                                <div className="form-group">
                                    <label className="form-label">Select Client</label>
                                    <select
                                        value={selectedClientId}
                                        onChange={(e) => handleSelectClient(e.target.value)}
                                        className="client-select"
                                    >
                                        <option value="">-- Choose a client --</option>
                                        {savedClients.map(c => (
                                            <option key={c.id} value={c.id}>{c.name}</option>
                                        ))}
                                    </select>
                                </div>

                                {selectedClientId && (
                                    <div className="client-actions">
                                        {!isEditing ? (
                                            <>
                                                <button
                                                    className="btn btn-secondary btn-sm"
                                                    onClick={() => setIsEditing(true)}
                                                >
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                                                        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                                                    </svg>
                                                    Edit
                                                </button>
                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={handleDeleteClient}
                                                    disabled={isSaving}
                                                >
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                                                    </svg>
                                                    Delete
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <button
                                                    className="btn btn-success btn-sm"
                                                    onClick={handleUpdateClient}
                                                    disabled={isSaving}
                                                >
                                                    {isSaving ? 'Saving...' : 'Save Changes'}
                                                </button>
                                                <button
                                                    className="btn btn-secondary btn-sm"
                                                    onClick={() => {
                                                        handleSelectClient(selectedClientId);
                                                        setIsEditing(false);
                                                    }}
                                                >
                                                    Cancel
                                                </button>
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Client Form (shown in both tabs) */}
                        {(activeTab === 'new' || (activeTab === 'existing' && selectedClientId)) && (
                            <div className={`client-form ${activeTab === 'existing' && !isEditing ? 'readonly' : ''}`}>
                                <div className="form-group">
                                    <label className="form-label">Client / Company Name *</label>
                                    <input
                                        type="text"
                                        value={client.name}
                                        onChange={(e) => handleChange('name', e.target.value)}
                                        placeholder="Enter client or company name"
                                        required
                                        readOnly={activeTab === 'existing' && !isEditing}
                                    />
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Address</label>
                                    <textarea
                                        value={client.address}
                                        onChange={(e) => handleChange('address', e.target.value)}
                                        placeholder="Full address"
                                        rows={2}
                                        readOnly={activeTab === 'existing' && !isEditing}
                                    />
                                </div>

                                <div className="form-row form-row-2">
                                    <div className="form-group">
                                        <label className="form-label">GST Number</label>
                                        <input
                                            type="text"
                                            value={client.gst}
                                            onChange={(e) => handleChange('gst', e.target.value)}
                                            placeholder="Client GST (optional)"
                                            readOnly={activeTab === 'existing' && !isEditing}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Contact Number</label>
                                        <input
                                            type="tel"
                                            value={client.phone}
                                            onChange={(e) => handleChange('phone', e.target.value)}
                                            placeholder="Phone (optional)"
                                            readOnly={activeTab === 'existing' && !isEditing}
                                        />
                                    </div>
                                </div>

                                {/* Save New Client Button */}
                                {activeTab === 'new' && (
                                    <button
                                        className="btn btn-primary save-client-btn"
                                        onClick={handleSaveNewClient}
                                        disabled={isSaving || !client.name.trim()}
                                    >
                                        {isSaving ? (
                                            <>
                                                <span className="spinner"></span>
                                                Saving...
                                            </>
                                        ) : (
                                            <>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
                                                    <polyline points="17,21 17,13 7,13 7,21" />
                                                    <polyline points="7,3 7,8 15,8" />
                                                </svg>
                                                Save Client
                                            </>
                                        )}
                                    </button>
                                )}
                            </div>
                        )}

                        {/* Empty state for existing tab */}
                        {activeTab === 'existing' && savedClients.length === 0 && (
                            <div className="empty-state">
                                <p>No saved clients yet.</p>
                                <button
                                    className="btn btn-primary"
                                    onClick={() => setActiveTab('new')}
                                >
                                    Add Your First Client
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </section>
    );
}

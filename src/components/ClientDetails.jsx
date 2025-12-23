import './ClientDetails.css';

export default function ClientDetails({ client, setClient }) {
    const handleChange = (field, value) => {
        setClient(prev => ({ ...prev, [field]: value }));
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
            <div className="card-body">
                <div className="form-group">
                    <label className="form-label">Client / Company Name *</label>
                    <input
                        type="text"
                        value={client.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Enter client or company name"
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Address</label>
                    <textarea
                        value={client.address}
                        onChange={(e) => handleChange('address', e.target.value)}
                        placeholder="Full address"
                        rows={2}
                    />
                </div>

                <div className="form-row form-row-2">
                    <div className="form-group">
                        <label className="form-label">State</label>
                        <input
                            type="text"
                            value={client.state}
                            onChange={(e) => handleChange('state', e.target.value)}
                            placeholder="e.g., Maharashtra"
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">State Code</label>
                        <input
                            type="text"
                            value={client.stateCode}
                            onChange={(e) => handleChange('stateCode', e.target.value)}
                            placeholder="e.g., 27"
                        />
                    </div>
                </div>

                <div className="form-row form-row-2">
                    <div className="form-group">
                        <label className="form-label">GST Number</label>
                        <input
                            type="text"
                            value={client.gst}
                            onChange={(e) => handleChange('gst', e.target.value)}
                            placeholder="Client GST (optional)"
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Contact Number</label>
                        <input
                            type="tel"
                            value={client.phone}
                            onChange={(e) => handleChange('phone', e.target.value)}
                            placeholder="Phone (optional)"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

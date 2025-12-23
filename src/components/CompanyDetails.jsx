import { companyDefaults } from '../data/defaults';
import './CompanyDetails.css';

export default function CompanyDetails({ company, setCompany }) {
    const handleChange = (field, value) => {
        setCompany(prev => ({ ...prev, [field]: value }));
    };

    return (
        <section className="company-details card no-print">
            <div className="card-header">
                <h2 className="section-title">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                        <path d="M9 22V12h6v10" />
                    </svg>
                    Company Details
                </h2>
            </div>
            <div className="card-body">
                <div className="company-logo-section">
                    <img src={companyDefaults.logo} alt="Company Logo" className="company-logo" />
                    <div className="company-name-gst">
                        <input
                            type="text"
                            value={company.name}
                            onChange={(e) => handleChange('name', e.target.value)}
                            className="company-name-input"
                            placeholder="Company Name"
                        />
                        <div className="gst-badge">
                            <span className="gst-label">GST:</span>
                            <input
                                type="text"
                                value={company.gst}
                                onChange={(e) => handleChange('gst', e.target.value)}
                                className="gst-input"
                                placeholder="GST Number"
                            />
                        </div>
                    </div>
                </div>

                <div className="form-group">
                    <label className="form-label">Address</label>
                    <textarea
                        value={company.address}
                        onChange={(e) => handleChange('address', e.target.value)}
                        placeholder="Company Address"
                        rows={2}
                    />
                </div>

                <div className="form-row form-row-2">
                    <div className="form-group">
                        <label className="form-label">Phone</label>
                        <input
                            type="tel"
                            value={company.phone}
                            onChange={(e) => handleChange('phone', e.target.value)}
                            placeholder="Phone Number(s)"
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            value={company.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                            placeholder="Email Address"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

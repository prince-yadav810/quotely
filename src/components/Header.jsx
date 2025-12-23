import { downloadPDF, setPDFTitle } from '../utils/export';
import './Header.css';

const HEADER_COLORS = {
    vikas: '#A6B1E1',
    rudvik: '#A1E3F9'
};

export default function Header({
    companies,
    selectedCompanyId,
    setSelectedCompanyId,
    quotationNumber,
    setQuotationNumber,
    date,
    setDate,
    clientName,
    workSummary,
    companyShortName
}) {
    const selectedCompany = companies.find(c => c.id === selectedCompanyId) || companies[0];
    const headerColor = HEADER_COLORS[selectedCompanyId] || HEADER_COLORS.vikas;

    const handleDownloadPDF = () => {
        // Set document title for PDF filename with company short name
        setPDFTitle(clientName, workSummary, companyShortName);
        // Small delay to ensure title is set before print dialog
        setTimeout(() => {
            downloadPDF();
        }, 100);
    };

    return (
        <header
            className="header no-print"
            style={{ backgroundColor: headerColor }}
        >
            <div className="header-container">
                {/* Branding Removed per user request */}

                {/* Controls Section */}
                <div className="header-controls-wrapper">
                    {/* Company Group: Logo + Selector */}
                    <div className="company-group">
                        <img
                            src={selectedCompany.logo}
                            alt={selectedCompany.name}
                            className="company-logo-small"
                        />
                        <div className="company-selector">
                            <select
                                value={selectedCompanyId}
                                onChange={(e) => setSelectedCompanyId(e.target.value)}
                                className="company-dropdown"
                            >
                                {companies.map(company => (
                                    <option key={company.id} value={company.id}>
                                        {company.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="header-inputs">
                        <div className="meta-field">
                            <label>Quotation #</label>
                            <input
                                type="text"
                                value={quotationNumber}
                                onChange={(e) => setQuotationNumber(e.target.value)}
                                placeholder="QT-20231223-001"
                            />
                        </div>
                        <div className="meta-field">
                            <label>Date</label>
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="header-actions">
                        <button
                            className="btn btn-secondary"
                            onClick={() => window.location.reload()}
                            title="Refresh page"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M23 4v6h-6" />
                                <path d="M1 20v-6h6" />
                                <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
                            </svg>
                            <span>Refresh</span>
                        </button>

                        <button className="btn btn-primary" onClick={handleDownloadPDF}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                                <path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3" />
                            </svg>
                            <span>Download PDF</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}

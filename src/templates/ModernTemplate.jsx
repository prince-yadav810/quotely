import { calculateRowTotal, calculateGrandTotal, calculateGST, formatCurrency } from '../utils/calculations';
import { formatDate } from '../utils/export';
import './ModernTemplate.css';

export default function ModernTemplate({ data }) {
    const { company, client, workItems, notes, terms, quotationNumber, date, gstOption, gstPercentage, showGrandTotal } = data;

    const subtotal = calculateGrandTotal(workItems);
    const gstAmount = gstOption === 'calculate' ? calculateGST(subtotal, gstPercentage) : 0;
    const grandTotal = subtotal + gstAmount;

    // Format amount - return '-' if null (no quantity)
    const formatAmount = (rate, quantity) => {
        const amount = calculateRowTotal(rate, quantity);
        if (amount === null) return '-';
        return formatCurrency(amount);
    };

    return (
        <div className="modern-template">
            {/* Header */}
            <header className="modern-header">
                <div className="modern-header-content">
                    <div className="modern-company">
                        <img src={company.logo || '/logo.jpg'} alt="Logo" className="modern-logo" />
                        <div className="modern-company-info">
                            <h1 className="modern-company-name">{company.name}</h1>
                            <p className="modern-company-address">{company.address}</p>
                            <div className="modern-company-contact-stack">
                                <p>📞 {company.phone}</p>
                                <p>✉️ {company.email}</p>
                            </div>
                        </div>
                    </div>
                    <div className="modern-gst-badge">
                        <span className="gst-label">GSTIN</span>
                        <span className="gst-value">{company.gst}</span>
                    </div>
                </div>
            </header>

            {/* Title Bar - Mega Style */}
            <div className="modern-title-bar">
                <h2 className="title-text">QUOTATION</h2>
                <div className="modern-meta-pills">
                    <div className="meta-pill">
                        <span className="meta-label">QUOTE NO.</span>
                        <span className="meta-value">{quotationNumber}</span>
                    </div>
                    <div className="meta-pill">
                        <span className="meta-label">DATE</span>
                        <span className="meta-value">{formatDate(date)}</span>
                    </div>
                </div>
            </div>

            {/* Client Details - Mega Style */}
            <section className="modern-client">
                <h3 className="client-label">BILL TO:</h3>
                <div className="client-info-row">
                    <div className="client-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" fill="#1877F2" />
                            <path d="M12.0002 14.5C6.99016 14.5 2.91016 17.86 2.91016 22C2.91016 22.28 3.13016 22.5 3.41016 22.5H20.5902C20.8702 22.5 21.0902 22.28 21.0902 22C21.0902 17.86 17.0102 14.5 12.0002 14.5Z" fill="#1877F2" />
                        </svg>
                    </div>
                    <div className="client-details-block">
                        <p className="client-name">{client.name || 'Client Name'}</p>
                        {client.address && <p className="client-address">{client.address}</p>}
                        {client.gst && <p className="client-gst">GSTIN: {client.gst}</p>}
                        {client.phone && <p className="client-phone">Phone: {client.phone}</p>}
                    </div>
                </div>
            </section>

            {/* Work Items Table */}
            <section className="modern-items">
                <table>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Description</th>
                            <th>Rate</th>
                            <th>Unit</th>
                            <th>Qty</th>
                            <th className="text-right">Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {workItems.map((item, index) => (
                            <tr key={item.id}>
                                <td>{index + 1}</td>
                                <td>{item.description || '-'}</td>
                                <td>{item.rate ? formatCurrency(item.rate) : '-'}</td>
                                <td>{item.unit}</td>
                                <td>{item.quantity || '-'}</td>
                                <td className="text-right">{formatAmount(item.rate, item.quantity)}</td>
                            </tr>
                        ))}
                    </tbody>
                    {showGrandTotal && (
                        <tfoot>
                            {gstOption === 'calculate' ? (
                                <>
                                    <tr>
                                        <td colSpan="5" className="text-right">Subtotal:</td>
                                        <td className="text-right">{formatCurrency(subtotal)}</td>
                                    </tr>
                                    <tr>
                                        <td colSpan="5" className="text-right">GST ({gstPercentage}%):</td>
                                        <td className="text-right">{formatCurrency(gstAmount)}</td>
                                    </tr>
                                    <tr className="grand-total-row">
                                        <td colSpan="5" className="text-right">Grand Total:</td>
                                        <td className="text-right">{formatCurrency(grandTotal)}</td>
                                    </tr>
                                </>
                            ) : (
                                <tr className="grand-total-row">
                                    <td colSpan="5" className="text-right">Total:</td>
                                    <td className="text-right">{formatCurrency(subtotal)}</td>
                                </tr>
                            )}
                        </tfoot>
                    )}
                </table>
            </section>



            {/* Notes & Terms */}
            {(notes.length > 0 || terms.length > 0) && (
                <section className="modern-footer-sections">
                    {/* Terms First (Left) */}
                    {terms.length > 0 && (
                        <div className="modern-terms">
                            <h4>Terms & Conditions:</h4>
                            <ul>
                                {terms.map((term, i) => <li key={i}>{term}</li>)}
                            </ul>
                        </div>
                    )}
                    {/* Notes Second (Right) */}
                    {notes.length > 0 && (
                        <div className="modern-notes">
                            <h4>Notes:</h4>
                            <ul>
                                {notes.map((note, i) => <li key={i}>{note}</li>)}
                            </ul>
                        </div>
                    )}
                </section>
            )}

            {/* Signature */}
            <section className="modern-signature">
                <div className="signature-box">
                    <p className="signature-message">Thank you for the opportunity to quote. We look forward to working with you.</p>
                    <div className="signature-separator"></div>
                    <p className="signature-notice">This is a computer generated quotation.</p>
                </div>
            </section>
        </div>
    );
}

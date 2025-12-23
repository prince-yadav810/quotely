import { calculateRowTotal, calculateGrandTotal, calculateGST, formatCurrency } from '../utils/calculations';
import { formatDate } from '../utils/export';
import './ModernTemplate.css';

export default function ModernTemplate({ data }) {
    const { company, client, workItems, notes, terms, quotationNumber, date, gstOption, gstPercentage } = data;

    const subtotal = calculateGrandTotal(workItems);
    const gstAmount = gstOption === 'calculate' ? calculateGST(subtotal, gstPercentage) : 0;
    const grandTotal = subtotal + gstAmount;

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
                            <p className="modern-company-contact">
                                📞 {company.phone} | ✉️ {company.email}
                            </p>
                        </div>
                    </div>
                    <div className="modern-gst-badge">
                        <span className="gst-label">GSTIN</span>
                        <span className="gst-value">{company.gst}</span>
                    </div>
                </div>
            </header>

            {/* Title Bar */}
            <div className="modern-title-bar">
                <h2>QUOTATION</h2>
                <div className="modern-meta">
                    <div className="meta-item">
                        <span className="meta-label">Quote No.</span>
                        <span className="meta-value">{quotationNumber}</span>
                    </div>
                    <div className="meta-item">
                        <span className="meta-label">Date</span>
                        <span className="meta-value">{formatDate(date)}</span>
                    </div>
                </div>
            </div>

            {/* Client Details */}
            <section className="modern-client">
                <h3>Bill To:</h3>
                <div className="client-info">
                    <p className="client-name">{client.name || 'Client Name'}</p>
                    {client.address && <p className="client-address">{client.address}</p>}
                    {client.state && <p className="client-state">{client.state} {client.stateCode && `(${client.stateCode})`}</p>}
                    {client.gst && <p className="client-gst">GSTIN: {client.gst}</p>}
                    {client.phone && <p className="client-phone">Phone: {client.phone}</p>}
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
                                <td className="text-right">{formatCurrency(calculateRowTotal(item.rate, item.quantity))}</td>
                            </tr>
                        ))}
                    </tbody>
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
                </table>
            </section>

            {/* Notes & Terms */}
            {(notes.length > 0 || terms.length > 0) && (
                <section className="modern-footer-sections">
                    {notes.length > 0 && (
                        <div className="modern-notes">
                            <h4>Notes:</h4>
                            <ul>
                                {notes.map((note, i) => <li key={i}>{note}</li>)}
                            </ul>
                        </div>
                    )}
                    {terms.length > 0 && (
                        <div className="modern-terms">
                            <h4>Terms & Conditions:</h4>
                            <ul>
                                {terms.map((term, i) => <li key={i}>{term}</li>)}
                            </ul>
                        </div>
                    )}
                </section>
            )}

            {/* Signature */}
            <section className="modern-signature">
                <div className="signature-box">
                    <p className="signature-for">For {company.name}</p>
                    <div className="signature-line"></div>
                    <p className="signature-label">Authorized Signatory</p>
                </div>
            </section>
        </div>
    );
}

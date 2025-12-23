import { calculateRowTotal, calculateGrandTotal, calculateGST, formatCurrency } from '../utils/calculations';
import { formatDate } from '../utils/export';
import './CorporateTemplate.css';

export default function CorporateTemplate({ data }) {
    const { company, client, workItems, notes, terms, quotationNumber, date, gstOption, gstPercentage } = data;

    const subtotal = calculateGrandTotal(workItems);
    const gstAmount = gstOption === 'calculate' ? calculateGST(subtotal, gstPercentage) : 0;
    const grandTotal = subtotal + gstAmount;

    return (
        <div className="corporate-template">
            {/* Header */}
            <header className="corporate-header">
                <div className="corporate-logo-section">
                    <img src={company.logo || '/logo.jpg'} alt="Logo" className="corporate-logo" />
                </div>
                <div className="corporate-company-section">
                    <h1 className="corporate-company-name">{company.name}</h1>
                    <p className="corporate-company-address">{company.address}</p>
                    <p className="corporate-company-contact">
                        Tel: {company.phone} | Email: {company.email}
                    </p>
                    <p className="corporate-gst">GSTIN: {company.gst}</p>
                </div>
            </header>

            <div className="corporate-divider"></div>

            {/* Title */}
            <div className="corporate-title">
                <h2>QUOTATION</h2>
            </div>

            {/* Meta & Client Row */}
            <div className="corporate-info-row">
                <div className="corporate-client">
                    <h3>To:</h3>
                    <p className="client-name">{client.name || 'Client Name'}</p>
                    {client.address && <p>{client.address}</p>}
                    {client.state && <p>{client.state} {client.stateCode && `(Code: ${client.stateCode})`}</p>}
                    {client.gst && <p>GSTIN: {client.gst}</p>}
                    {client.phone && <p>Tel: {client.phone}</p>}
                </div>
                <div className="corporate-meta">
                    <table className="meta-table">
                        <tbody>
                            <tr>
                                <td>Quotation No.:</td>
                                <td><strong>{quotationNumber}</strong></td>
                            </tr>
                            <tr>
                                <td>Date:</td>
                                <td><strong>{formatDate(date)}</strong></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Work Items Table */}
            <section className="corporate-items">
                <table>
                    <thead>
                        <tr>
                            <th style={{ width: '50px' }}>S.No.</th>
                            <th>Description of Work</th>
                            <th style={{ width: '100px' }}>Rate (₹)</th>
                            <th style={{ width: '100px' }}>Unit</th>
                            <th style={{ width: '80px' }}>Qty</th>
                            <th style={{ width: '120px' }} className="text-right">Amount (₹)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {workItems.map((item, index) => (
                            <tr key={item.id}>
                                <td className="text-center">{index + 1}</td>
                                <td>{item.description || '-'}</td>
                                <td className="text-right">{item.rate ? formatCurrency(item.rate).replace('₹', '') : '-'}</td>
                                <td className="text-center">{item.unit}</td>
                                <td className="text-center">{item.quantity || '-'}</td>
                                <td className="text-right">{formatCurrency(calculateRowTotal(item.rate, item.quantity)).replace('₹', '')}</td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot>
                        {gstOption === 'calculate' ? (
                            <>
                                <tr>
                                    <td colSpan="5" className="text-right"><strong>Subtotal:</strong></td>
                                    <td className="text-right">{formatCurrency(subtotal)}</td>
                                </tr>
                                <tr>
                                    <td colSpan="5" className="text-right"><strong>GST @ {gstPercentage}%:</strong></td>
                                    <td className="text-right">{formatCurrency(gstAmount)}</td>
                                </tr>
                                <tr className="grand-total-row">
                                    <td colSpan="5" className="text-right"><strong>GRAND TOTAL:</strong></td>
                                    <td className="text-right"><strong>{formatCurrency(grandTotal)}</strong></td>
                                </tr>
                            </>
                        ) : (
                            <tr className="grand-total-row">
                                <td colSpan="5" className="text-right"><strong>TOTAL:</strong></td>
                                <td className="text-right"><strong>{formatCurrency(subtotal)}</strong></td>
                            </tr>
                        )}
                    </tfoot>
                </table>
            </section>

            {/* Notes & Terms */}
            {(notes.length > 0 || terms.length > 0) && (
                <section className="corporate-footer-sections">
                    {notes.length > 0 && (
                        <div className="corporate-notes">
                            <h4>Notes:</h4>
                            <ol>
                                {notes.map((note, i) => <li key={i}>{note}</li>)}
                            </ol>
                        </div>
                    )}
                    {terms.length > 0 && (
                        <div className="corporate-terms">
                            <h4>Terms & Conditions:</h4>
                            <ol>
                                {terms.map((term, i) => <li key={i}>{term}</li>)}
                            </ol>
                        </div>
                    )}
                </section>
            )}

            {/* Signature */}
            <section className="corporate-signature">
                <div className="signature-left">
                    <p>We trust the above is in order and look forward to your valued order.</p>
                </div>
                <div className="signature-right">
                    <p className="signature-for">For <strong>{company.name}</strong></p>
                    <div className="signature-space"></div>
                    <p className="signature-label">Authorized Signatory</p>
                </div>
            </section>
        </div>
    );
}

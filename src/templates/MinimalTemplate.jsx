import { calculateRowTotal, calculateGrandTotal, calculateGST, formatCurrency } from '../utils/calculations';
import { formatDate } from '../utils/export';
import './MinimalTemplate.css';

export default function MinimalTemplate({ data }) {
    const { company, client, workItems, notes, terms, quotationNumber, date, gstOption, gstPercentage } = data;

    const subtotal = calculateGrandTotal(workItems);
    const gstAmount = gstOption === 'calculate' ? calculateGST(subtotal, gstPercentage) : 0;
    const grandTotal = subtotal + gstAmount;

    return (
        <div className="minimal-template">
            {/* Header */}
            <header className="minimal-header">
                <div className="minimal-brand">
                    <img src={company.logo || '/logo.jpg'} alt="Logo" className="minimal-logo" />
                    <h1 className="minimal-company-name">{company.name}</h1>
                </div>
                <div className="minimal-doc-info">
                    <span className="doc-type">Quotation</span>
                    <span className="doc-number">{quotationNumber}</span>
                    <span className="doc-date">{formatDate(date)}</span>
                </div>
            </header>

            {/* Two Column Info */}
            <div className="minimal-info-grid">
                <div className="info-block">
                    <span className="info-label">From</span>
                    <p className="info-name">{company.name}</p>
                    <p className="info-detail">{company.address}</p>
                    <p className="info-detail">{company.phone}</p>
                    <p className="info-detail">{company.email}</p>
                    <p className="info-detail">GSTIN: {company.gst}</p>
                </div>
                <div className="info-block">
                    <span className="info-label">To</span>
                    <p className="info-name">{client.name || 'Client Name'}</p>
                    {client.address && <p className="info-detail">{client.address}</p>}
                    {client.state && <p className="info-detail">{client.state} {client.stateCode && `(${client.stateCode})`}</p>}
                    {client.gst && <p className="info-detail">GSTIN: {client.gst}</p>}
                    {client.phone && <p className="info-detail">{client.phone}</p>}
                </div>
            </div>

            {/* Work Items */}
            <section className="minimal-items">
                <table>
                    <thead>
                        <tr>
                            <th>Description</th>
                            <th>Rate</th>
                            <th>Unit</th>
                            <th>Qty</th>
                            <th className="text-right">Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {workItems.map((item) => (
                            <tr key={item.id}>
                                <td>{item.description || '-'}</td>
                                <td>{item.rate ? formatCurrency(item.rate) : '-'}</td>
                                <td>{item.unit}</td>
                                <td>{item.quantity || '-'}</td>
                                <td className="text-right">{formatCurrency(calculateRowTotal(item.rate, item.quantity))}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Totals */}
                <div className="minimal-totals">
                    {gstOption === 'calculate' ? (
                        <>
                            <div className="total-row">
                                <span>Subtotal</span>
                                <span>{formatCurrency(subtotal)}</span>
                            </div>
                            <div className="total-row">
                                <span>GST ({gstPercentage}%)</span>
                                <span>{formatCurrency(gstAmount)}</span>
                            </div>
                            <div className="total-row grand-total">
                                <span>Total</span>
                                <span>{formatCurrency(grandTotal)}</span>
                            </div>
                        </>
                    ) : (
                        <div className="total-row grand-total">
                            <span>Total</span>
                            <span>{formatCurrency(subtotal)}</span>
                        </div>
                    )}
                </div>
            </section>

            {/* Notes & Terms */}
            {(notes.length > 0 || terms.length > 0) && (
                <section className="minimal-footer">
                    {notes.length > 0 && (
                        <div className="minimal-notes">
                            <h4>Notes</h4>
                            <ul>
                                {notes.map((note, i) => <li key={i}>{note}</li>)}
                            </ul>
                        </div>
                    )}
                    {terms.length > 0 && (
                        <div className="minimal-terms">
                            <h4>Terms</h4>
                            <ul>
                                {terms.map((term, i) => <li key={i}>{term}</li>)}
                            </ul>
                        </div>
                    )}
                </section>
            )}

            {/* Signature */}
            <section className="minimal-signature">
                <div className="signature-block">
                    <div className="signature-line"></div>
                    <p>Authorized Signature</p>
                </div>
            </section>
        </div>
    );
}

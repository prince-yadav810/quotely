import { units } from '../data/defaults';
import { calculateRowTotal, formatCurrency } from '../utils/calculations';
import './WorkItems.css';

export default function WorkItems({ items, setItems }) {
    const addItem = () => {
        setItems(prev => [...prev, {
            id: Date.now(),
            description: '',
            rate: '',
            unit: 'sq.ft',
            quantity: ''
        }]);
    };

    const removeItem = (id) => {
        if (items.length === 1) {
            alert('At least one work item is required.');
            return;
        }
        setItems(prev => prev.filter(item => item.id !== id));
    };

    const updateItem = (id, field, value) => {
        setItems(prev => prev.map(item =>
            item.id === id ? { ...item, [field]: value } : item
        ));
    };

    const grandTotal = items.reduce((sum, item) =>
        sum + calculateRowTotal(item.rate, item.quantity), 0
    );

    return (
        <section className="work-items card no-print">
            <div className="card-header">
                <h2 className="section-title">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
                    </svg>
                    Work Items
                </h2>
                <button className="btn btn-primary btn-sm" onClick={addItem}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12h14" />
                    </svg>
                    Add Item
                </button>
            </div>
            <div className="card-body work-items-body">
                {/* Mobile Card View */}
                <div className="work-items-mobile">
                    {items.map((item, index) => (
                        <div key={item.id} className="work-item-card">
                            <div className="work-item-header">
                                <span className="work-item-number">#{index + 1}</span>
                                <button
                                    className="btn btn-icon btn-danger btn-sm"
                                    onClick={() => removeItem(item.id)}
                                    title="Remove item"
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                                    </svg>
                                </button>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Description</label>
                                <textarea
                                    value={item.description}
                                    onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                                    placeholder="Work description..."
                                    rows={2}
                                />
                            </div>

                            <div className="work-item-row">
                                <div className="form-group">
                                    <label className="form-label">Rate (₹)</label>
                                    <input
                                        type="number"
                                        value={item.rate}
                                        onChange={(e) => updateItem(item.id, 'rate', e.target.value)}
                                        placeholder="0.00"
                                        min="0"
                                        step="0.01"
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Unit</label>
                                    <select
                                        value={item.unit}
                                        onChange={(e) => updateItem(item.id, 'unit', e.target.value)}
                                    >
                                        {units.map(u => (
                                            <option key={u} value={u}>{u}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="work-item-row">
                                <div className="form-group">
                                    <label className="form-label">Quantity</label>
                                    <input
                                        type="number"
                                        value={item.quantity}
                                        onChange={(e) => updateItem(item.id, 'quantity', e.target.value)}
                                        placeholder="Optional"
                                        min="0"
                                        step="0.01"
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Amount</label>
                                    <div className="amount-display">
                                        {formatCurrency(calculateRowTotal(item.rate, item.quantity))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Desktop Table View */}
                <div className="work-items-desktop table-container">
                    <table>
                        <thead>
                            <tr>
                                <th style={{ width: '40px' }}>#</th>
                                <th>Description</th>
                                <th style={{ width: '100px' }}>Rate (₹)</th>
                                <th style={{ width: '120px' }}>Unit</th>
                                <th style={{ width: '90px' }}>Qty</th>
                                <th style={{ width: '120px' }} className="text-right">Amount</th>
                                <th style={{ width: '50px' }}></th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item, index) => (
                                <tr key={item.id}>
                                    <td className="text-center text-secondary">{index + 1}</td>
                                    <td>
                                        <input
                                            type="text"
                                            value={item.description}
                                            onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                                            placeholder="Work description..."
                                        />
                                    </td>
                                    <td>
                                        <input
                                            type="number"
                                            value={item.rate}
                                            onChange={(e) => updateItem(item.id, 'rate', e.target.value)}
                                            placeholder="0.00"
                                            min="0"
                                            step="0.01"
                                        />
                                    </td>
                                    <td>
                                        <select
                                            value={item.unit}
                                            onChange={(e) => updateItem(item.id, 'unit', e.target.value)}
                                        >
                                            {units.map(u => (
                                                <option key={u} value={u}>{u}</option>
                                            ))}
                                        </select>
                                    </td>
                                    <td>
                                        <input
                                            type="number"
                                            value={item.quantity}
                                            onChange={(e) => updateItem(item.id, 'quantity', e.target.value)}
                                            placeholder="Opt"
                                            min="0"
                                            step="0.01"
                                        />
                                    </td>
                                    <td className="text-right amount-cell">
                                        {formatCurrency(calculateRowTotal(item.rate, item.quantity))}
                                    </td>
                                    <td>
                                        <button
                                            className="btn btn-icon btn-danger btn-sm"
                                            onClick={() => removeItem(item.id)}
                                            title="Remove"
                                        >
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M18 6L6 18M6 6l12 12" />
                                            </svg>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colSpan="5" className="text-right"><strong>Grand Total:</strong></td>
                                <td className="text-right grand-total">{formatCurrency(grandTotal)}</td>
                                <td></td>
                            </tr>
                        </tfoot>
                    </table>
                </div>

                {/* Mobile Grand Total */}
                <div className="mobile-grand-total">
                    <span>Grand Total:</span>
                    <span className="grand-total-amount">{formatCurrency(grandTotal)}</span>
                </div>
            </div>
        </section>
    );
}

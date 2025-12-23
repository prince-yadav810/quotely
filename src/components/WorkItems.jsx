import { useState } from 'react';
import { units } from '../data/defaults';
import { calculateRowTotal, calculateGrandTotal, formatCurrency } from '../utils/calculations';
import { enhanceText } from '../utils/textCorrection';
import './WorkItems.css';

// Get API key from environment variable
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';

export default function WorkItems({ items, setItems, showGrandTotal, setShowGrandTotal }) {
    const [isEnhancing, setIsEnhancing] = useState(false);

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

    // Enhance all descriptions using Gemini
    const handleEnhance = async () => {
        if (!GEMINI_API_KEY) {
            alert('Gemini API key not configured. Please add VITE_GEMINI_API_KEY to your .env file.');
            return;
        }

        // Check if there are any descriptions to enhance
        const hasDescriptions = items.some(item => item.description && item.description.trim().length >= 5);
        if (!hasDescriptions) {
            alert('Please add some descriptions first (at least 5 characters).');
            return;
        }

        setIsEnhancing(true);

        try {
            const enhancedItems = await Promise.all(
                items.map(async (item) => {
                    if (item.description && item.description.trim().length >= 5) {
                        const enhanced = await enhanceText(item.description, GEMINI_API_KEY);
                        return { ...item, description: enhanced };
                    }
                    return item;
                })
            );
            setItems(enhancedItems);
        } catch (error) {
            console.error('Enhancement failed:', error);
            alert('Enhancement failed. Please try again.');
        } finally {
            setIsEnhancing(false);
        }
    };

    // Calculate amount - blank if no quantity
    const getAmount = (item) => {
        if (!item.rate) return '-';
        if (!item.quantity) return '-'; // Blank if no quantity
        return formatCurrency(calculateRowTotal(item.rate, item.quantity));
    };

    const grandTotal = calculateGrandTotal(items);

    return (
        <>
            {/* Full Screen Enhancing Overlay */}
            {isEnhancing && (
                <div className="enhance-overlay">
                    <div className="enhance-content">
                        <div className="gemini-star">
                            <svg viewBox="0 0 100 100" className="star-icon">
                                <defs>
                                    <linearGradient id="starGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#4285f4" />
                                        <stop offset="25%" stopColor="#9b72cb" />
                                        <stop offset="50%" stopColor="#d96570" />
                                        <stop offset="75%" stopColor="#9b72cb" />
                                        <stop offset="100%" stopColor="#4285f4" />
                                    </linearGradient>
                                </defs>
                                <polygon
                                    points="50,5 61,40 97,40 68,62 79,97 50,75 21,97 32,62 3,40 39,40"
                                    fill="url(#starGradient)"
                                />
                            </svg>
                        </div>
                        <p className="enhance-text">Enhancing your text...</p>
                        <p className="enhance-subtext">AI is improving grammar & structure</p>
                    </div>
                </div>
            )}

            <section className="work-items card no-print">
                <div className="card-header">
                    <h2 className="section-title">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
                        </svg>
                        Work Items
                    </h2>
                    <button
                        className="btn btn-enhance"
                        onClick={handleEnhance}
                        disabled={isEnhancing}
                        title="Enhance descriptions with AI"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polygon points="12,2 15,10 24,10 17,15 20,24 12,18 4,24 7,15 0,10 9,10" />
                        </svg>
                        {isEnhancing ? 'Enhancing...' : 'Enhance'}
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
                                            {getAmount(item)}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Add Item Button - At bottom for mobile */}
                        <button className="btn btn-primary btn-add-item" onClick={addItem}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                            Add Item
                        </button>
                    </div>



                    {/* Grand Total Toggle & Display */}
                    <div className="grand-total-section">
                        <label className="toggle-checkbox">
                            <input
                                type="checkbox"
                                checked={showGrandTotal}
                                onChange={(e) => setShowGrandTotal(e.target.checked)}
                            />
                            <span>Show Grand Total</span>
                        </label>

                        {showGrandTotal && (
                            <div className="mobile-grand-total">
                                <span>Grand Total:</span>
                                <span className="grand-total-amount">{formatCurrency(grandTotal)}</span>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
}

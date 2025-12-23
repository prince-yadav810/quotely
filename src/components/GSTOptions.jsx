import './GSTOptions.css';

export default function GSTOptions({ gstOption, setGstOption, gstPercentage, setGstPercentage }) {
    return (
        <section className="gst-options card no-print">
            <div className="card-header">
                <h2 className="section-title">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
                    </svg>
                    GST Options
                </h2>
            </div>
            <div className="card-body gst-options-body">
                <div className="gst-toggle">
                    <label className="toggle-option">
                        <input
                            type="radio"
                            name="gstOption"
                            value="note"
                            checked={gstOption === 'note'}
                            onChange={() => setGstOption('note')}
                        />
                        <span className="toggle-label">
                            <span className="toggle-title">Show GST Note Only</span>
                            <span className="toggle-desc">Display "GST extra as applicable"</span>
                        </span>
                    </label>

                    <label className="toggle-option">
                        <input
                            type="radio"
                            name="gstOption"
                            value="calculate"
                            checked={gstOption === 'calculate'}
                            onChange={() => setGstOption('calculate')}
                        />
                        <span className="toggle-label">
                            <span className="toggle-title">Calculate GST Amount</span>
                            <span className="toggle-desc">Show subtotal + GST = total</span>
                        </span>
                    </label>
                </div>

                {gstOption === 'calculate' && (
                    <div className="gst-percentage">
                        <label className="form-label">GST Percentage</label>
                        <div className="percentage-input">
                            <input
                                type="number"
                                value={gstPercentage}
                                onChange={(e) => setGstPercentage(parseFloat(e.target.value) || 0)}
                                min="0"
                                max="100"
                                step="0.5"
                            />
                            <span className="percentage-symbol">%</span>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}

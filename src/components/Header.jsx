import { useState } from 'react';
import { templates } from '../data/defaults';
import { generateQuotationNumber, getTodayDate, downloadPDF, downloadHTML } from '../utils/export';
import './Header.css';

export default function Header({
    quotationNumber,
    setQuotationNumber,
    date,
    setDate,
    selectedTemplate,
    setSelectedTemplate,
    onNewQuotation,
    onGenerateQuotation,
    previewRef,
    isGenerating
}) {
    const [showSettings, setShowSettings] = useState(false);

    const handleNewQuotation = () => {
        if (confirm('Start a new quotation? Current data will be cleared.')) {
            onNewQuotation();
            setQuotationNumber(generateQuotationNumber());
            setDate(getTodayDate());
        }
    };

    const handleDownloadPDF = () => {
        downloadPDF();
    };

    const handleDownloadHTML = () => {
        if (previewRef?.current) {
            downloadHTML(previewRef.current, quotationNumber);
        }
    };

    return (
        <header className="header no-print">
            <div className="header-container">
                <div className="header-brand">
                    <img src="/logo.jpg" alt="Vikas Fabrication Works" className="header-logo" />
                    <span className="header-title">Quotation Generator</span>
                </div>

                <div className="header-controls">
                    {/* Quotation Number & Date */}
                    <div className="header-meta">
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

                    {/* Template Selector */}
                    <div className="template-selector">
                        <label>Template</label>
                        <select
                            value={selectedTemplate}
                            onChange={(e) => setSelectedTemplate(e.target.value)}
                        >
                            {templates.map(t => (
                                <option key={t.id} value={t.id}>{t.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="header-actions">
                    <button className="btn btn-secondary btn-sm" onClick={handleNewQuotation}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                        <span className="btn-text">New</span>
                    </button>

                    <button
                        className="btn btn-success btn-sm"
                        onClick={onGenerateQuotation}
                        disabled={isGenerating}
                    >
                        {isGenerating ? (
                            <>
                                <span className="spinner"></span>
                                <span className="btn-text">Generating...</span>
                            </>
                        ) : (
                            <>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M9 12l2 2 4-4" />
                                    <circle cx="12" cy="12" r="10" />
                                </svg>
                                <span className="btn-text">Generate</span>
                            </>
                        )}
                    </button>

                    <button className="btn btn-primary btn-sm" onClick={handleDownloadPDF}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                            <path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3" />
                        </svg>
                        <span className="btn-text">PDF</span>
                    </button>

                    <button className="btn btn-secondary btn-sm" onClick={handleDownloadHTML}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                            <path d="M14 2v6h6M10 12l-2 2 2 2M14 12l2 2-2 2" />
                        </svg>
                        <span className="btn-text">HTML</span>
                    </button>

                    <button
                        className="btn btn-icon btn-secondary"
                        onClick={() => setShowSettings(!showSettings)}
                        title="Settings"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="3" />
                            <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Settings Panel */}
            {showSettings && (
                <SettingsPanel onClose={() => setShowSettings(false)} />
            )}
        </header>
    );
}

function SettingsPanel({ onClose }) {
    const [apiKey, setApiKey] = useState(localStorage.getItem('gemini_api_key') || '');

    const handleSave = () => {
        localStorage.setItem('gemini_api_key', apiKey);
        alert('API key saved!');
        onClose();
    };

    return (
        <div className="settings-panel">
            <div className="settings-header">
                <h3>Settings</h3>
                <button className="btn btn-icon" onClick={onClose}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                </button>
            </div>
            <div className="settings-body">
                <div className="form-group">
                    <label className="form-label">Gemini API Key (for text improvement)</label>
                    <input
                        type="password"
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        placeholder="Enter your Gemini API key"
                    />
                    <p className="text-xs text-secondary mt-sm">
                        Get a free API key from <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer">Google AI Studio</a>
                    </p>
                </div>
                <button className="btn btn-primary" onClick={handleSave}>
                    Save Settings
                </button>
            </div>
        </div>
    );
}

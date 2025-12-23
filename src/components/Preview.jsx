import { forwardRef } from 'react';
import ModernTemplate from '../templates/ModernTemplate';
import './Preview.css';

const Preview = forwardRef(function Preview({ data, showPreview, onClose }, ref) {
    return (
        <div className={`preview-container ${showPreview ? 'preview-fullscreen' : ''}`}>
            {showPreview && (
                <div className="preview-toolbar no-print">
                    <h3>Preview</h3>
                    <button className="btn btn-secondary" onClick={onClose}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                        Close
                    </button>
                </div>
            )}
            <div className="preview-content" ref={ref}>
                <ModernTemplate data={data} />
            </div>
        </div>
    );
});

export default Preview;

import { forwardRef } from 'react';
import ModernTemplate from '../templates/ModernTemplate';
import CorporateTemplate from '../templates/CorporateTemplate';
import MinimalTemplate from '../templates/MinimalTemplate';
import './Preview.css';

const Preview = forwardRef(function Preview({ data, selectedTemplate, showPreview, onClose }, ref) {
    const templates = {
        modern: ModernTemplate,
        corporate: CorporateTemplate,
        minimal: MinimalTemplate
    };

    const TemplateComponent = templates[selectedTemplate] || ModernTemplate;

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
                <TemplateComponent data={data} />
            </div>
        </div>
    );
});

export default Preview;

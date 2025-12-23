import { useState, useRef } from 'react';
import Header from './components/Header';
import ClientDetails from './components/ClientDetails';
import WorkItems from './components/WorkItems';
import NotesTerms from './components/NotesTerms';
import GSTOptions from './components/GSTOptions';
import Preview from './components/Preview';
import { companies, defaultCompanyId, defaultNotes, defaultTerms } from './data/defaults';
import { generateQuotationNumber, getTodayDate } from './utils/export';
import { enhanceAllText, generateWorkSummary } from './utils/textCorrection';
import './App.css';

// Get API key from environment variable
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';

function App() {
    // Quotation metadata
    const [quotationNumber, setQuotationNumber] = useState(generateQuotationNumber());
    const [date, setDate] = useState(getTodayDate());

    // Company selection
    const [selectedCompanyId, setSelectedCompanyId] = useState(defaultCompanyId);
    const company = companies.find(c => c.id === selectedCompanyId) || companies[0];

    // Client details
    const [client, setClient] = useState({
        name: '',
        address: '',
        gst: '',
        phone: ''
    });

    // Show grand total toggle
    const [showGrandTotal, setShowGrandTotal] = useState(true);

    // Work items
    const [workItems, setWorkItems] = useState([{
        id: Date.now(),
        description: '',
        rate: '',
        unit: 'sq.ft',
        quantity: ''
    }]);

    // Notes & Terms
    const [notes, setNotes] = useState([...defaultNotes]);
    const [terms, setTerms] = useState([...defaultTerms]);

    // GST options
    const [gstOption, setGstOption] = useState('note');
    const [gstPercentage, setGstPercentage] = useState(18);

    // UI state
    const [showPreview, setShowPreview] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);

    // Store work summary for PDF filename
    const [workSummary, setWorkSummary] = useState('');

    // Preview ref for PDF download
    const previewRef = useRef(null);

    // Generate quotation with text enhancement
    const handleGenerateQuotation = async () => {
        setIsGenerating(true);

        try {
            if (GEMINI_API_KEY) {
                // Enhance text with Gemini API
                const dataToEnhance = {
                    workItems,
                    notes,
                    terms
                };

                const enhanced = await enhanceAllText(dataToEnhance, GEMINI_API_KEY);

                setWorkItems(enhanced.workItems);
                setNotes(enhanced.notes);
                setTerms(enhanced.terms);

                // Generate work summary for PDF filename
                const descriptions = workItems.map(item => item.description).filter(d => d).join(', ');
                if (descriptions) {
                    const summary = await generateWorkSummary(descriptions, GEMINI_API_KEY);
                    setWorkSummary(summary);
                }
            }

            // Show preview on mobile
            setShowPreview(true);
        } catch (error) {
            console.error('Error generating quotation:', error);
            // Still show preview even if enhancement fails
            setShowPreview(true);
        } finally {
            setIsGenerating(false);
        }
    };

    // Data object for template
    const quotationData = {
        company,
        client,
        workItems,
        notes,
        terms,
        quotationNumber,
        date,
        gstOption,
        gstPercentage,
        showGrandTotal,
        workSummary
    };

    return (
        <div className="app">
            <Header
                companies={companies}
                selectedCompanyId={selectedCompanyId}
                setSelectedCompanyId={setSelectedCompanyId}
                quotationNumber={quotationNumber}
                setQuotationNumber={setQuotationNumber}
                date={date}
                setDate={setDate}
                onGenerateQuotation={handleGenerateQuotation}
                isGenerating={isGenerating}
                clientName={client.name}
                workSummary={workSummary}
                companyShortName={company.shortName}
            />

            <main className="main-content">
                {/* Form Section */}
                <div className="form-section no-print">
                    <ClientDetails client={client} setClient={setClient} />
                    <WorkItems
                        items={workItems}
                        setItems={setWorkItems}
                        showGrandTotal={showGrandTotal}
                        setShowGrandTotal={setShowGrandTotal}
                    />
                    <NotesTerms
                        notes={notes}
                        setNotes={setNotes}
                        terms={terms}
                        setTerms={setTerms}
                    />
                    <GSTOptions
                        gstOption={gstOption}
                        setGstOption={setGstOption}
                        gstPercentage={gstPercentage}
                        setGstPercentage={setGstPercentage}
                    />

                    {/* Mobile Actions removed - moved to Header */}
                </div>

                {/* Preview Section */}
                <div className="preview-section">
                    <Preview
                        ref={previewRef}
                        data={quotationData}
                        showPreview={showPreview}
                        onClose={() => setShowPreview(false)}
                    />
                </div>
            </main>
        </div>
    );
}

export default App;

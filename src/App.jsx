import { useState, useRef } from 'react';
import Header from './components/Header';
import CompanyDetails from './components/CompanyDetails';
import ClientDetails from './components/ClientDetails';
import WorkItems from './components/WorkItems';
import NotesTerms from './components/NotesTerms';
import GSTOptions from './components/GSTOptions';
import Preview from './components/Preview';
import { companyDefaults, defaultNotes, defaultTerms } from './data/defaults';
import { generateQuotationNumber, getTodayDate } from './utils/export';
import { enhanceAllText, getApiKey } from './utils/textCorrection';
import './App.css';

function App() {
  // Quotation metadata
  const [quotationNumber, setQuotationNumber] = useState(generateQuotationNumber());
  const [date, setDate] = useState(getTodayDate());
  const [selectedTemplate, setSelectedTemplate] = useState('modern');

  // Company details (pre-filled)
  const [company, setCompany] = useState({ ...companyDefaults });

  // Client details
  const [client, setClient] = useState({
    name: '',
    address: '',
    state: '',
    stateCode: '',
    gst: '',
    phone: ''
  });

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

  // Preview ref for PDF/HTML download
  const previewRef = useRef(null);

  // Reset form for new quotation
  const handleNewQuotation = () => {
    setCompany({ ...companyDefaults });
    setClient({
      name: '',
      address: '',
      state: '',
      stateCode: '',
      gst: '',
      phone: ''
    });
    setWorkItems([{
      id: Date.now(),
      description: '',
      rate: '',
      unit: 'sq.ft',
      quantity: ''
    }]);
    setNotes([...defaultNotes]);
    setTerms([...defaultTerms]);
    setGstOption('note');
    setGstPercentage(18);
  };

  // Generate quotation with text enhancement
  const handleGenerateQuotation = async () => {
    setIsGenerating(true);

    try {
      const apiKey = getApiKey();

      if (apiKey) {
        // Enhance text with Gemini API
        const dataToEnhance = {
          workItems,
          notes,
          terms
        };

        const enhanced = await enhanceAllText(dataToEnhance, apiKey);

        setWorkItems(enhanced.workItems);
        setNotes(enhanced.notes);
        setTerms(enhanced.terms);
      }

      // Show preview on mobile
      setShowPreview(true);
    } catch (error) {
      console.error('Error generating quotation:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  // Data object for templates
  const quotationData = {
    company,
    client,
    workItems,
    notes,
    terms,
    quotationNumber,
    date,
    gstOption,
    gstPercentage
  };

  return (
    <div className="app">
      <Header
        quotationNumber={quotationNumber}
        setQuotationNumber={setQuotationNumber}
        date={date}
        setDate={setDate}
        selectedTemplate={selectedTemplate}
        setSelectedTemplate={setSelectedTemplate}
        onNewQuotation={handleNewQuotation}
        onGenerateQuotation={handleGenerateQuotation}
        previewRef={previewRef}
        isGenerating={isGenerating}
      />

      <main className="main-content">
        {/* Form Section */}
        <div className="form-section no-print">
          <CompanyDetails company={company} setCompany={setCompany} />
          <ClientDetails client={client} setClient={setClient} />
          <WorkItems items={workItems} setItems={setWorkItems} />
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

          {/* Mobile Preview Button */}
          <div className="mobile-actions">
            <button
              className="btn btn-success btn-lg"
              onClick={handleGenerateQuotation}
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <span className="spinner"></span>
                  Generating...
                </>
              ) : (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  Generate & Preview
                </>
              )}
            </button>
          </div>
        </div>

        {/* Preview Section */}
        <div className="preview-section">
          <Preview
            ref={previewRef}
            data={quotationData}
            selectedTemplate={selectedTemplate}
            showPreview={showPreview}
            onClose={() => setShowPreview(false)}
          />
        </div>
      </main>
    </div>
  );
}

export default App;

// Generate quotation number
export function generateQuotationNumber() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');

    return `QT-${year}${month}${day}-${random}`;
}

// Get today's date in YYYY-MM-DD format
export function getTodayDate() {
    const date = new Date();
    return date.toISOString().split('T')[0];
}

// Format date for display
export function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });
}

// Generate PDF filename in format: ClientName-WorkSummary-Quotation-{CompanyShortName}.pdf
export function generatePDFFilename(clientName, workSummary, companyShortName = 'VFW') {
    const parts = [];

    // Add client name (clean it up)
    if (clientName && clientName.trim()) {
        const cleanName = clientName
            .trim()
            .replace(/[^a-zA-Z0-9\s]/g, '')
            .replace(/\s+/g, '-')
            .substring(0, 30);
        parts.push(cleanName);
    } else {
        parts.push('Client');
    }

    // Add work summary (if available)
    if (workSummary && workSummary.trim()) {
        parts.push(workSummary);
    }

    // Add fixed suffix with company short name
    parts.push(`Quotation-${companyShortName}`);

    return parts.join('-') + '.pdf';
}

// Download as PDF (using browser print)
// Note: Browser will use the document title for the filename
export function downloadPDF() {
    window.print();
}

// Set document title for PDF filename (call before printing)
export function setPDFTitle(clientName, workSummary, companyShortName) {
    const filename = generatePDFFilename(clientName, workSummary, companyShortName).replace('.pdf', '');
    document.title = filename;
}

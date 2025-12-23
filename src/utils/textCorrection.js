// LanguageTool API for real-time spelling check
export async function checkSpelling(text) {
    if (!text || text.trim().length < 3) return { matches: [] };

    try {
        const response = await fetch('https://api.languagetool.org/v2/check', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `text=${encodeURIComponent(text)}&language=en-US`
        });

        if (!response.ok) throw new Error('LanguageTool API failed');
        return response.json();
    } catch (error) {
        console.warn('Spelling check failed:', error);
        return { matches: [] };
    }
}

// Apply spelling corrections
export function applyCorrections(text, matches) {
    if (!matches || matches.length === 0) return text;

    let corrected = text;
    let offset = 0;

    matches.forEach(match => {
        if (match.replacements && match.replacements.length > 0) {
            const replacement = match.replacements[0].value;
            const start = match.offset + offset;
            const end = start + match.length;

            corrected = corrected.substring(0, start) + replacement + corrected.substring(end);
            offset += replacement.length - match.length;
        }
    });

    return corrected;
}

// Gemini API for text enhancement
// Helper function to sleep for a given duration
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export async function enhanceText(text, apiKey, retryCount = 0) {
    const MAX_RETRIES = 3;
    const BASE_DELAY = 2000; // 2 seconds

    if (!text || text.trim().length < 5) return text;
    if (!apiKey) return text; // Fallback to raw text if no API key

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent?key=${apiKey}`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `You are a professional text editor. Fix any grammar, spelling, and improve sentence structure in the following text. Keep it concise and professional. Return ONLY the corrected text, nothing else. Do not add quotes or explanations.

Text to fix: "${text}"`
                        }]
                    }],
                    generationConfig: {
                        temperature: 0.1,
                        maxOutputTokens: 500
                    }
                })
            }
        );

        // Handle rate limiting with retry
        if (response.status === 429 && retryCount < MAX_RETRIES) {
            const delay = BASE_DELAY * Math.pow(2, retryCount); // Exponential backoff: 2s, 4s, 8s
            console.log(`Rate limited. Retrying in ${delay / 1000}s... (attempt ${retryCount + 1}/${MAX_RETRIES})`);
            await sleep(delay);
            return enhanceText(text, apiKey, retryCount + 1);
        }

        if (!response.ok) throw new Error(`Gemini API request failed with status ${response.status}`);

        const data = await response.json();
        const enhanced = data?.candidates?.[0]?.content?.parts?.[0]?.text;

        if (enhanced) {
            // Remove any quotes that might be wrapped around the response
            return enhanced.replace(/^["']|["']$/g, '').trim();
        }

        return text;
    } catch (error) {
        console.warn('Gemini API failed, using raw text:', error);
        return text; // Fallback to original text
    }
}

// Enhance all text fields in quotation data
export async function enhanceAllText(data, apiKey) {
    if (!apiKey) return data;

    const enhanced = { ...data };

    // Enhance work item descriptions
    if (enhanced.workItems && enhanced.workItems.length > 0) {
        enhanced.workItems = await Promise.all(
            enhanced.workItems.map(async (item) => ({
                ...item,
                description: item.description ? await enhanceText(item.description, apiKey) : item.description
            }))
        );
    }

    // Enhance notes
    if (enhanced.notes && enhanced.notes.length > 0) {
        enhanced.notes = await Promise.all(
            enhanced.notes.map(async (note) => await enhanceText(note, apiKey))
        );
    }

    // Enhance terms
    if (enhanced.terms && enhanced.terms.length > 0) {
        enhanced.terms = await Promise.all(
            enhanced.terms.map(async (term) => await enhanceText(term, apiKey))
        );
    }

    return enhanced;
}

// Generate a short work summary for PDF filename using Gemini
export async function generateWorkSummary(descriptions, apiKey) {
    if (!descriptions || !apiKey) return '';

    try {
        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent?key=${apiKey}`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `Create a very short (2-4 words max) summary of this work description for a filename. Use only letters, no special characters. Return ONLY the summary, nothing else.

Work descriptions: "${descriptions}"`
                        }]
                    }],
                    generationConfig: {
                        temperature: 0.1,
                        maxOutputTokens: 20
                    }
                })
            }
        );

        if (!response.ok) return '';

        const data = await response.json();
        const summary = data?.candidates?.[0]?.content?.parts?.[0]?.text;

        if (summary) {
            // Clean up: remove special chars, trim, replace spaces with hyphens
            return summary
                .replace(/[^a-zA-Z0-9\s]/g, '')
                .trim()
                .replace(/\s+/g, '-')
                .substring(0, 30); // Max 30 chars
        }

        return '';
    } catch (error) {
        console.warn('Failed to generate work summary:', error);
        return '';
    }
}

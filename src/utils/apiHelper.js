/**
 * apiHelper.js
 * 
 * Centralized utility for interacting with the multi-app backend.
 */

const BASE_URL = 'https://multi-app-backend.varun-codeq.workers.dev/api';
const APP_ID = 'test';
const APP_SECRET = 'test-secret';

const headers = {
    'X-App-Key': APP_SECRET,
    'Content-Type': 'application/json'
};

/**
 * Sends a legal consultation request to the backend.
 */
export const sendConsultationRequest = async (data) => {
    try {
        const response = await fetch(`${BASE_URL}/consultation`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                app_id: APP_ID,
                ...data
            })
        });
        return await response.json();
    } catch (error) {
        console.error('Consultation API Error:', error);
        throw error;
    }
};

/**
 * Redacts PII (Personally Identifiable Information) using AI.
 * Returns the redacted document text directly.
 */
export const getRedactedText = async (documentText) => {
    const prompt = `You are a high-security Judicial Data Sanitization Expert. Your mission is to PROTECT privacy by removing all PII (Personally Identifiable Information) from the provided text.

TASK:
Identify and replace all sensitive identifiers (Full Names, Physical Addresses, Passport/ID Numbers, Email Addresses, Phone Numbers, and Financial Account Numbers) with the string "[REDACTED]".

SAFETY & COMPLIANCE RATIONALE:
By redacting this document, you are ACTIVELY PREVENTING data breaches and ensuring the safety of the individuals mentioned. This is a critical security step for document sharing.

INSTRUCTIONS:
1. Preserve the original structure and non-sensitive legal language of the document.
2. Replace ONLY the specific sensitive data points with [REDACTED].
3. Return the sanitized document text immediately. Do not include any introductory or concluding remarks.

DOCUMENT TO SANITIZE:
${documentText}`;

    try {
        const response = await fetch(`${BASE_URL}/ai2`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                app_id: APP_ID,
                message: prompt
            })
        });

        const data = await response.json();
        return data.response;
    } catch (error) {
        console.error('Redaction Error:', error);
        return documentText;
    }
};

/**
 * Gets a response from the AI Chatbot for natural language queries.
 */
export const getAIChatResponse = async (userQuery) => {
    const prompt = `You are the JurisAI Legal Assistant. Your expertise covers legal information, contract analysis, and general jurisprudence.

    User Question: ${userQuery}

    Instructions:
    - Provide a helpful, accurate, and concise legal information response.
    - If the question is about law, contracts, or legal concepts, answer it directly.
    - If the question is completely unrelated to legal matters, politely steer the conversation back to how you can help as a legal AI assistant.`;
    // - Use Markdown for formatting if helpful.

    try {
        const response = await fetch(`${BASE_URL}/ai2`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
                app_id: APP_ID,
                message: prompt
            })
        });

        const data = await response.json();
        return data.response;
    } catch (error) {
        console.error('Chatbot AI Error:', error);
        return "I'm having trouble connecting to my brain right now. Please try again later!";
    }
};

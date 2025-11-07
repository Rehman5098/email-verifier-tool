
import { GoogleGenAI, Type } from "@google/genai";
import type { EmailResult } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const responseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      email: {
        type: Type.STRING,
        description: 'The original email address provided.',
      },
      status: {
        type: Type.STRING,
        description: 'The verification status: "Valid", "Invalid", or "Unverifiable".',
      },
      domain: {
        type: Type.STRING,
        description: 'The domain part of the email address.',
      },
    },
    required: ["email", "status", "domain"],
  },
};

export const verifyEmailsBatch = async (emails: string[]): Promise<EmailResult[]> => {
  const prompt = `
    Act as a professional email verification service. I will provide you with a list of email addresses. 
    For each email, perform a simulated comprehensive check including:
    1.  Syntax Check: Validate the email format (e.g., user@domain.com).
    2.  Domain/MX Record Check: Simulate a check if the domain exists and has valid MX records. For common providers like gmail.com, outlook.com, yahoo.com, assume they are valid. For clearly fake domains like 'nonexistentdomain12345.com', mark as invalid.
    3.  SMTP Verification Simulation: Simulate a ping to the mail server to see if the user exists. If it's a known disposable email domain (e.g., mailinator.com), mark it as 'Unverifiable'.
    4.  Catch-all Server Detection: If a domain appears to be a catch-all, mark the email as 'Unverifiable'.

    Return the result as a JSON array. Each object in the array should contain the 'email', its 'status' ('Valid', 'Invalid', or 'Unverifiable'), and its 'domain'.

    Here is the list of emails to verify:
    ${emails.join('\n')}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedResult = JSON.parse(jsonText) as { email: string; status: string; domain: string }[];
    
    // Ensure every email gets a result, even if Gemini fails for some
    const finalResults = emails.map((email): EmailResult => {
        const found = parsedResult.find(r => r.email.toLowerCase() === email.toLowerCase());
        
        if (found && (found.status === 'Valid' || found.status === 'Invalid' || found.status === 'Unverifiable')) {
            return found as EmailResult;
        }
        
        // Fallback for any emails Gemini might have missed or with an invalid status
        return {
            email: email,
            status: 'Unverifiable',
            domain: email.split('@')[1] || '',
        };
    });

    return finalResults;

  } catch (error) {
    console.error("Error verifying emails with Gemini:", error);
    // Instead of silently failing, throw an error to be caught by the UI.
    // This makes it clear that the API call itself failed, which is often due to an API key issue.
    throw new Error('Verification service failed. This might be due to an invalid API key or network issue.');
  }
};

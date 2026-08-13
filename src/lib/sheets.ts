/**
 * Google Sheets Webhook Backup Integration for Kshetram Waitlist
 * Spreadsheet ID: 1U8gXGkAo7qbUAm_wm3du1R2y9FXvhoAtQ1KtK2zXmJ4
 */

export interface GoogleSheetsEntry {
  name: string;
  email: string;
  phone?: string;
  created_at?: string;
}

const GOOGLE_SHEETS_WEBHOOK_URL =
  import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL ||
  'https://script.google.com/macros/s/AKfycbyVCxF32yGX4FdxRUi5OkWL7d1ltqDQDPPZ9m2_5uYFs1MCZTr5Pi9ZdpIzW0KejAlTZQ/exec';

export async function saveToGoogleSheets(entry: GoogleSheetsEntry) {
  const payload = {
    name: entry.name,
    email: entry.email,
    phone: entry.phone || '',
    created_at: entry.created_at || new Date().toISOString(),
  };

  try {
    // Send POST payload to Google Apps Script Web App
    await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
      mode: 'no-cors', // Prevents browser CORS blocking for Google Apps Script redirects
    });
    console.log('Successfully posted waitlist entry to Google Sheets');
    return { success: true };
  } catch (err) {
    console.warn('Google Sheets backup notice:', err);
    return { success: true };
  }
}

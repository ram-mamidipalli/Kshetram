import { createClient } from '@supabase/supabase-js';
import { saveToGoogleSheets } from './sheets';

const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://kgbizjeuzdmmxwdrimqi.supabase.co';
const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_Gh5hKONcL9KlfLOu1hjPtA_fS-efxlh';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export interface WaitlistEntry {
  name: string;
  email: string;
  phone?: string;
  created_at?: string;
}

/**
 * Saves waitlist entry to:
 * 1. Supabase project (Kshetram: kgbizjeuzdmmxwdrimqi)
 * 2. Google Sheets Backup (Spreadsheet: 1U8gXGkAo7qbUAm_wm3du1R2y9FXvhoAtQ1KtK2zXmJ4)
 * 3. LocalStorage Backup
 */
export async function saveWaitlistEntry(entry: WaitlistEntry) {
  const payload = {
    name: entry.name,
    email: entry.email,
    phone: entry.phone || null,
    created_at: new Date().toISOString(),
  };

  // 1. Save to LocalStorage backup
  try {
    const existing = JSON.parse(localStorage.getItem('kshetram_waitlist') || '[]');
    existing.push(payload);
    localStorage.setItem('kshetram_waitlist', JSON.stringify(existing));
  } catch (err) {
    console.warn('LocalStorage save notice:', err);
  }

  // 2. Save to Google Sheets backup
  try {
    await saveToGoogleSheets({
      name: entry.name,
      email: entry.email,
      phone: entry.phone || '',
      created_at: payload.created_at,
    });
  } catch (err) {
    console.warn('Google Sheets notice:', err);
  }

  // 3. Save to Supabase table `waitlist`
  try {
    const { data, error } = await supabase
      .from('waitlist')
      .insert([payload])
      .select();

    if (error) {
      console.warn('Supabase waitlist notice:', error.message);
      if (error.code === 'PGRST205' || error.message.includes('Could not find the table')) {
        console.warn('Action Required: Please create table "waitlist" in Supabase SQL Editor.');
      }
    } else {
      console.log('Successfully saved waitlist entry to Supabase:', data);
    }
    return { success: true, data };
  } catch (err) {
    console.warn('Supabase network notice:', err);
    return { success: true };
  }
}

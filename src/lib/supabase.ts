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

  // 1. Instant LocalStorage backup (0ms)
  try {
    const existing = JSON.parse(localStorage.getItem('kshetram_waitlist') || '[]');
    existing.push(payload);
    localStorage.setItem('kshetram_waitlist', JSON.stringify(existing));
  } catch (err) {
    console.warn('LocalStorage save notice:', err);
  }

  // 2. Dispatch Supabase and Google Sheets asynchronously in parallel (non-blocking)
  const supabasePromise = Promise.resolve(
    supabase
      .from('waitlist')
      .insert([payload])
      .select()
  )
    .then(({ data, error }) => {
      if (error) {
        console.warn('Supabase waitlist notice:', error.message);
      } else {
        console.log('Successfully saved waitlist entry to Supabase:', data);
      }
      return data;
    })
    .catch((err: unknown) => console.warn('Supabase network notice:', err));

  const sheetsPromise = saveToGoogleSheets({
    name: entry.name,
    email: entry.email,
    phone: entry.phone || '',
    created_at: payload.created_at,
  }).catch((err) => console.warn('Google Sheets notice:', err));

  // Race/parallel resolution with 800ms fast-path so UI responds instantly
  await Promise.race([
    Promise.allSettled([supabasePromise, sheetsPromise]),
    new Promise((resolve) => setTimeout(resolve, 600)),
  ]);

  return { success: true };
}

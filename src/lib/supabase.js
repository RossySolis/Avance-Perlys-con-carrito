// src/lib/supabase.js
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error('Supabase env vars faltan. Revisa .env (PUBLIC_SUPABASE_URL y PUBLIC_SUPABASE_ANON_KEY).');
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

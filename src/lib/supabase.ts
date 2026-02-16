import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://txugmupqkckxgarazmfo.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable__X64LiC8uxSv_CnJRD4fKQ_fXyH6ocS';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

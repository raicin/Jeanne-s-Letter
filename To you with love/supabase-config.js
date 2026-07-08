// supabase-config.js
// Your Supabase project credentials — safe to use on the client side (anon key is public)
const SUPABASE_URL = 'https://qotvpssvqyqsjxpavbpk.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_gLmAim7DuITnHLtIlsAqFg_izbwThCS';

// Initialize Supabase client (available globally as `supabaseClient`)
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

import { createClient } from '@supabase/supabase-js'

// These come from your Supabase project settings (Project Settings > API)
// Stored in .env so they're not hardcoded in the source code
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

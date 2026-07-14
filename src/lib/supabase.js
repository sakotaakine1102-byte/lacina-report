import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://yhysuthryqxgwscpghvo.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InloeXN1dGhyeXF4Z3dzY3BnaHZvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE3MzI1MzEsImV4cCI6MjA5NzMwODUzMX0.4iCVK8d20YHi6X_sAaG4X3wXnlqjXwc6fWXLoutqmr8'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

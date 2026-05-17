import { createClient } from '@supabase/supabase-js'

export function getSupabaseServerClient() {
  const supabaseUrl = process.env.VITE_SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      'Missing Supabase server credentials. Please add VITE_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to your environment variables'
    )
  }

  return createClient(supabaseUrl, serviceRoleKey)
}

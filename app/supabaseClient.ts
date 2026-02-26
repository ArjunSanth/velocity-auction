import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://zabxsibdkxuqnycnxlhw.supabase.co"
const supabaseKey = "sb_publishable_uI0x9MwkaIBzLaT4qA0ovw_eI6v3bh1"

export const supabase = createClient(supabaseUrl, supabaseKey)

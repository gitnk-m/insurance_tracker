import {createClient} from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
// console.log('supabaseUrl', supabaseUrl)
export const supabase = createClient(supabaseUrl, supabaseKey)
console.log('supabase', supabase)
import { createClient } from '@supabase/supabase-js'

const raw = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim()
const key = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim()

let url = ''
try { if (raw) url = new URL(raw).origin } catch { /* invalid */ }
const valid = !!url && !!key

if (!valid) console.error('Check your .env file: VITE_SUPABASE_URL must be like https://abcdxyz.supabase.co and VITE_SUPABASE_ANON_KEY must be set.')

export const supabase = createClient(valid ? url : 'http://localhost', valid ? key! : 'missing')
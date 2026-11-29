import { createClient } from '@supabase/supabase-js'

const configuredUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseUrl = configuredUrl.replace(/\/rest\/v1\/?$/, '')
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || ''

export const supabase = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey)
  : null

export async function loadPublishedMedia() {
  if (!supabase) return { data: [], error: null }

  const { data, error } = await supabase
    .from('media')
    .select('id, project_id, type, storage_path, public_url, thumbnail_url, title, alt, caption, mime_type, sort_order')
    .eq('published', true)
    .order('sort_order', { ascending: true })

  if (error) return { data: [], error }

  const media = (data || []).map((item) => ({
    ...item,
    public_url: item.public_url || supabase.storage.from('portfolio-media').getPublicUrl(item.storage_path).data.publicUrl,
  }))

  return { data: media, error: null }
}


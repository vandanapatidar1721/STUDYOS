import {createClient} from '@supabase/supabase-js';
const url=import.meta.env.VITE_SUPABASE_URL; const key=import.meta.env.VITE_SUPABASE_ANON_KEY;
export const isSupabaseConfigured=Boolean(url&&key&&!url.includes('your-project-ref')&&!key.includes('your-public-anon-key'));
export const supabase=createClient(url||'https://example.supabase.co',key||'missing-key',{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce',storageKey:'studyos-auth'},realtime:{params:{eventsPerSecond:10}}});

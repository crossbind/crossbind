import type { SupabaseClient } from '@supabase/supabase-js';

export function createClient<Database = any>(options: {
    url: string;
    publishableKey: string;
}): Promise<SupabaseClient<Database>>;

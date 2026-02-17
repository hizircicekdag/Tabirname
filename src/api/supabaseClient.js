import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://yfuxftsrsdxcjyoivdqg.supabase.co'
const supabaseAnonKey = 'sb_publishable_s_weKHdw_qNuseGKlRPkag_huqaUo9p';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

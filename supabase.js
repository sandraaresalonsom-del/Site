
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://yayccluspgbxltlpfmzn.supabase.co';

const SUPABASE_KEY = 'sb_publishable_XkVfHTjGqGwLXL_SQS-isQ_FX5jSP4R';

export const supabaseClient = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

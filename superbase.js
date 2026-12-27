
import { createClient } from
  "https://esm.sh/@supabase/supabase-js@2";

// Apne Supabase Project ki details yahan bharo
const SUPABASE_URL = "https://ascqsmhfgwoyahphtdgi.supabase.co/rest/v1/";
const SUPABASE_KEY = "sb_publishable_Y2xMk9U8YABqG3yERuGCRQ_GXxqmpmR";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

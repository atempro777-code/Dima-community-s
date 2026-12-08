
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://cswcokjqxwaxunroobgz.supabase.co";

const supabasePublishableKey =
  "sb_publishable_Nc8WR2xGMD-kv8vcn8L4hA_ZqJoDAQx";

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey
);

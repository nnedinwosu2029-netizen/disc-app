import { createClient } from "@supabase/supabase-js"; /*the function from Supabase's library that sets up a connection to frontrow*/

/*export makes something usable in other files*/
export const supabse = createClient(meta.env.VITE_SUPABASE_URL, meta.env.VITE_SUPABASE_KEY); /*meta.env = React's version of process.env*/



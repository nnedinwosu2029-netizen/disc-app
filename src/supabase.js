import { createClient } from "@supabase/supabase-js"; /*the function from Supabase's library that sets up a connection to frontrow*/

/*export makes something usable in other files*/
export const supabase = createClient(
    import.meta.env.VITE_SUPABASE_URL, 
    import.meta.env.VITE_SUPABASE_KEY); /*meta.env = React's version of process.env*/



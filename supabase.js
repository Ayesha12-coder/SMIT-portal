
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://rgrpwuyyeoxbxoosuurj.supabase.co'
const supabaseKey = 'sb_publishable_bCjxVAUoyIy09zNaOwhPdQ_Nw1PD9X0';


export const supabase = createClient(supabaseUrl, supabaseKey)
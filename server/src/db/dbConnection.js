import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'

config()

async function dbConnection() {
    const database = createClient(
        process.env.DATA_BASE_URL,
        process.env.DATA_BASE_KEY
    )
    return database
}

export const supabaseClient = await dbConnection()
import { supabaseClient } from "../db/dbConnection"


const launchers = supabaseClient.from('launchers')

export async function getAllLaunchersDal(){
    const data = await 
}
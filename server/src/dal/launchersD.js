import { supabaseClient } from "../db/dbConnection.js"


const launchers = supabaseClient.from('launchers')

export async function getAllLaunchersDal() {
    const data = await launchers
        .select()
    return data.data
}

export async function getLauncherByIdDal(id) {
    const data = await launchers
        .select()
        .eq("id", id)
    if (data.data == false)
        return false
    return data.data[0]
}

export async function addLauncherDal(launcher) {
    const data = await launchers
        .insert(launcher)
    return true
}

export async function deleteLauncherByIdDal(id) {
    const result = await getLauncherByIdDal(id)
    if (result == false)
        return false
    const data = await launchers
        .delete()
        .eq("id", id)
    return true
}
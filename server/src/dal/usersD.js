import { supabaseClient } from "../db/dbConnection.js";

const supaUsers = supabaseClient.from("launchersAppUsers")

export async function doesUserTypeExist(user) {
    const users = await getAllUsers()
    for (let i = 0; i < users.length; i++) {
        const role = users[i].user_type;
        if (role.toLowerCase() == user.user_type.toLowerCase())
            return true
    }
}

export async function createUserDal(user) {
    const userTypeExists = { userTypeExists: await doesUserTypeExist(user) }
    if (userTypeExists.userTypeExists)
        return { userTypeExists }
    const data = await supaUsers
        .insert(user)
    return { userCreated: true }
}

async function getAllUsers() {
    const data = await supaUsers
        .select()
    return data.data
}

export async function checkIfUserExistsById(id) {
    const users = await getAllUsers()
    for (let i = 0; i < users.length; i++) {
        const existantId = users[i].id;
        if (Number(id) === existantId)
            return { userExists: true }
    }
    return { userExists: false }
}

export async function editUserDal(field, newValue, id) {
    const response = await supaUsers
        .update({ [field]: newValue })
        .eq("id", Number(id))
    return response
}

export async function deleteUserByIdDal(id) {
    const response = await supaUsers
        .delete()
        .eq("id", id)
    return response
}
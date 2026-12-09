'use server'

import { cookies } from "next/headers"
import { createClient } from "../utils/supabase/server"


type formData = {
    userName: string
    password: string
}


export const loginAction = async (formData: formData) => {
    const supabase = await createClient();

    const userName = formData?.userName
    const password = formData?.password

    const { data: user, error } = await supabase.from('user')
        .select('userName, role')
        .eq('userName', userName)
        .eq('password', password)
        .single();


    if (error || !user) {
        return { error: 'Username atau password salah.' }
    }

    const cookieStore = await cookies()
   cookieStore.set({
  name: 'user_session',
  value: JSON.stringify({
    userName: user.userName,
    role: user.role,
  }),
  httpOnly: true,
  path: '/',
  maxAge: 60 * 60 * 24, // Berlaku 24 jam (1 hari)
})
   

    

}




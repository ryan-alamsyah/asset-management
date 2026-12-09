'use client'

import { createContext, ReactNode, useState } from "react"


type DarkModeContextType = {
    isDarkMode: boolean
    setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>
}

const DarkModeContext = createContext<DarkModeContextType | undefined>(undefined)

const DarkModeContextProvider = ({children}: { children: ReactNode}) => {
    const [isDarkMode, setIsDarkMode] = useState(false);


    return (
        <DarkModeContext.Provider value={{isDarkMode, setIsDarkMode}}>
            {children}
        </DarkModeContext.Provider>
    )
}


export const DarkMode = DarkModeContext
export default DarkModeContextProvider
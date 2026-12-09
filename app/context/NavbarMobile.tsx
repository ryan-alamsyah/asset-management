'use client'

import { createContext, useState, ReactNode } from "react"

type NavbarMobileContextType = {
  isVisible: boolean
  setIsVisible: React.Dispatch<React.SetStateAction<boolean>>
}

const NavbarMobileContext = createContext<NavbarMobileContextType | undefined>(undefined)

const NavbarMobileContextProvider = ({ children }: { children: ReactNode }) => {
    const [isVisible, setIsVisible] = useState(false)

    return (
      <NavbarMobileContext.Provider value={{ isVisible, setIsVisible }}>
        {children}
      </NavbarMobileContext.Provider>
    )
}

export const NavbarMobile = NavbarMobileContext;
export default NavbarMobileContextProvider
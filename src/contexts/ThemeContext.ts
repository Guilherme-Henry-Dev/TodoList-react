import { createContext } from "react"

 export type ThemeName = "light" | "dark"

interface ThemeContexType{
    theme:ThemeName;
    toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContexType>({
    theme: "dark",
    toggleTheme:() => {},
})
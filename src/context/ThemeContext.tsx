import {createContext, useContext, useState} from "react";
import type {JSX} from 'react';


type Theme = "light" | "dark";

interface ThemeContextProps {
    children: React.ReactNode;
}

interface ThemeContextState {
    theme: Theme;
    toggleTheme: () => void;
}

const themeContext = createContext<ThemeContextState | undefined>(undefined)


function ThemeContext({children}: ThemeContextProps): JSX.Element {
    const [theme, setTheme] = useState<Theme>("light");

    function toggleTheme(): void {
        setTheme((pre) => (pre === "light" ? "dark" : "light"));
    }

    return (
        <themeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </themeContext.Provider>
    );
}

function useTheme() {
    const context = useContext(themeContext);
    if (!context) {
        throw new Error("useTheme must be used within ThemeContext");
    }
    return context;
}

// eslint-disable-next-line react-refresh/only-export-components
export {ThemeContext, useTheme};

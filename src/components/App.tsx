import {type JSX} from 'react';
import NavBar from "./NavBar.tsx";
import HeroSection from "./HeroSection.tsx";
import Image from "./Image.tsx";
import {useTheme} from "../context/ThemeContext.tsx";

function App(): JSX.Element {
    const {theme} = useTheme();

    return (
        <>
            <NavBar/>

            <div className={`${theme === "light" ? "bg-background" : "bg-background-dark"}`}>
                <main className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 md:px-8 lg:px-12 min-h-screen items-center">

                    <HeroSection/>

                    <Image/>

                </main>
            </div>
        </>
    );
}

export default App;
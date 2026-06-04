import {type JSX} from 'react';
import icon from "/icons8-beach-100 (1).png";
import dark from "../assets/icons8-moon-50.png";
import light from "../assets/download.png";
import searchBar from "../assets/loupe.png";
import {useTheme} from "../context/ThemeContext.tsx";

function NavBar(): JSX.Element {
    const {toggleTheme, theme} = useTheme();

    return (
        <nav
            className={`flex justify-between py-1 lg:py-3 items-center ${theme === "light" ? "bg-primary" : "bg-primary-dark"}`}>
            <div className="flex items-center gap-0.5">
                <img src={icon}
                     className="w-10 h-10 ml-1 min-[700px]:max-[1800px]:ml-3 min-[400px]:max-[700px]:w-11 min-[400px]:max-[700px]:ml-2 min-[400px]:max-[700px]:h-11 min-[700px]:max-[1800px]:w-13 min-[700px]:max-[1800px]:h-13"
                     alt="icon image"/>
                <h1 className={`${theme === "light" ? "text-text" : "text-primary"} text-[12px] font-semibold min-[400px]:max-[700px]:text-[15px] min-[700px]:max-[1800px]:text-[18px]`}>Salt
                    & Sun</h1>
            </div>
            <div
                className="flex justify-center items-center gap-2 min-[700px]:max-[1800px]:gap-4 min-[400px]:max-[700px]:gap-3">
                <div className="flex relative">
                    <input type="text"
                           className={`min-[400px]:max-[700px]:w-50 min-[700px]:max-[1800px]:w-80 min-[700px]:max-[1800px]:py-[10px] min-[400px]:max-[700px]:py-[8px] w-30 y-30 px-3 py-1 min-[400px]:max-[700px]:text-[10px] min-[700px]:max-[1800px]:text-[12px] ${theme === "light" ? "text-text" : "text-color-input"} text-[7px] shadow-sm border-2-primary ${theme === "light" ? "bg-white" : "bg-surface-dark"} rounded-3xl outline-none focus:shadow-lg ${theme === "light" ? "focus:bg-secondary" : "focus:bg-surface-dark"} focus:outline-none`}
                           placeholder="Discover interseting places.."/>
                    <img src={searchBar}
                         className="w-[10px] h-[10px] cursor-pointer absolute top-[4.5px] right-[6px] hover:w-4.5 hover:h-4.5 opacity-60 min-[400px]:max-[700px]:top-[9.5px] min-[400px]:max-[700px]:right-[10px] min-[700px]:max-[1800px]:top-[10.5px] min-[700px]:max-[1800px]:right-[12px] min-[400px]:max-[700px]:w-[12px] min-[400px]:max-[700px]:h-[12px] min-[700px]:max-[1800px]:w-[16px] min-[700px]:max-[1800px]:h-[16px]"
                         alt="search icon"/>
                </div>


                <button onClick={toggleTheme} className="cursor-pointer mr-2">
                    <img
                        src={theme === "light" ? dark : light} alt="toggle to dark"
                        className="w-5 h-5 min-[400px]:max-[700px]:w-6 min-[400px]:max-[700px]:h-6  min-[700px]:max-[1800px]:w-7 min-[700px]:max-[1800px]:h-7"/>
                </button>

            </div>

        </nav>
    );
}

export default NavBar;
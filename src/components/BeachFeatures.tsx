import type {JSX} from 'react';
import type {Feature} from "../types/feature.ts";
import type {SelectedItem} from "../types/selectedButtons.ts";
import {useTheme} from "../context/ThemeContext.tsx";

type BeachFeaturesProps = Feature & { onClick: (title: SelectedItem) => void; isActive: boolean };


function BeachFeatures({title, icon, onClick, isActive}: BeachFeaturesProps): JSX.Element {
    const {theme} = useTheme();

    return (
        <>
            <li>

                <button

                    onClick={() => onClick(title)}

                    className={`flex justify-center items-center rounded-3xl px-4 py-3 w-full shadow-lg cursor-pointer ${isActive ? theme === "dark" ? "bg-primary-dark" : "bg-primary" : "bg-white"}`}>

                  <span className={`text-[12px] md:text-[14px] ${theme === "light" ? "text-text" : "text-text-dark"}`}>

                  {icon} {title}

                  </span>

                </button>

            </li>


        </>
    );
}

export default BeachFeatures;
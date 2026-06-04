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

                    className={`flex justify-center items-center rounded-3xl px-4 py-3 w-full shadow-lg cursor-pointer ${isActive ? "bg-primary" : theme === "light" ? "bg-white" : "bg-surface-dark"}`}>
                  <span className={`text-[14px] md:text-[14px] ${theme === "light" ? "text-text" : "dark"} font-[500]`}>

                  {icon} {title}

                  </span>

                </button>

            </li>


        </>
    );
}

export default BeachFeatures;
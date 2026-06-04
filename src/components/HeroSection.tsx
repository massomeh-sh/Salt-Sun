import {type JSX, useState} from 'react';
import {features} from "../data/features.ts";
import BeachFeatures from "./BeachFeatures.tsx";
import type {SelectedItem} from "../types/selectedButtons.ts";
import {descriptions} from "../data/descriptions.ts";
import {useTheme} from "../context/ThemeContext.tsx";


function HeroSection(): JSX.Element {
    const [isSelected, setIsSelected] = useState<SelectedItem | string>("");

    const {theme} = useTheme();

    function toggleSelected(title: SelectedItem) {
        setIsSelected((pre) => {
            return pre === title ? "" : title;
        });
    }

    return (

        <div className="flex flex-col justify-center w-full">

            <div className="flex flex-col gap-4 mt-6 md:mt-0">

                <h1 className={`text-[22px] sm:text-[28px] md:text-[34px] lg:text-[40px] font-semibold ${theme === "light" ? "text-text" : "text-text-dark"} `}>

                    Where Your Next Adventure <span className="text-primary">Begins</span> 🏖️

                </h1>

                <h3 className={`text-[12px] sm:text-[14px] md:text-[15px] lg:text-[17px] max-w-[650px] ${theme === "light" ? "text-text" : "text-muted-dark"}`}>
                    Discover beautiful beaches,
                    crystal waters,
                    and unforgettable destinations.
                    Explore the perfect place for your next adventure.

                </h3>

            </div>


            <div className="flex flex-col mt-8">
                <h2 className={`text-[18px] md:text-[22px] font-medium ${theme === "light" ? "text-text" : "text-text-dark"}`}>

                    Features

                </h2>


                <menu className="grid grid-cols-2 gap-3 md:flex md:flex-wrap mt-4">

                    {features.map((feature) =>

                        <BeachFeatures
                            key={feature.id}
                            isActive={isSelected === feature.title}
                            onClick={toggleSelected}
                            {...feature}
                        />
                    )}

                </menu>


                {isSelected ? (

                    <div
                        className={`mt-6 grid grid-cols-[max-content_1fr] gap-4 rounded-3xl px-5 py-5 shadow-sm ${theme === "light" ? "bg-card-background" : "bg-surface-dark"}`}>

                        <div className="flex items-center">

                            <img
                                src={descriptions[isSelected as keyof typeof descriptions]?.icon}
                                className="w-10 h-10"
                            />

                        </div>


                        <div className={`${theme === "dark" ? "text-muted-dark" : ""}`}>

                            <h3 className={`text-[16px] font-semibold`}>

                                {descriptions[isSelected as keyof typeof descriptions]?.title}

                            </h3>


                            <p className="text-[13px] mt-2">

                                {descriptions[isSelected as keyof typeof descriptions]?.description}

                            </p>

                        </div>

                    </div>

                ) : (

                    <p className="mt-8 text-muted-dark text-[12px]">

                        Click the buttons for more information

                    </p>

                )}

            </div>

        </div>

    )
}

export default HeroSection;
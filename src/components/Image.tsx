import sea from "../assets/beach-189.jpg"
import {useTheme} from "../context/ThemeContext.tsx";

function Image(){
    const {theme} = useTheme();

    return(

        <div className="relative w-full h-[240px] sm:h-[280px] md:h-[350px] lg:h-[500px]">

            <img

                src={sea}

                className="w-full h-full object-cover rounded-3xl"
            />

            <div className={`absolute top-0 left-0 w-full h-full rounded-3xl bg-gradient-to-r ${theme === "light" ? "from-white/80" : "from-black/80"} via-transparent to-transparent`}/>

        </div>

    )

}

export default Image
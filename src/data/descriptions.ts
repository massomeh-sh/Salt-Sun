import type {DescriptionItem, Keys} from "../types/description.ts";
import water from "../assets/icons8-water-64.png";
import surfing from "../assets/wind_surf_surfing_windsurf_windsurfing_icon_265674.png";
import food from "../assets/recipefusionicon_109886 (2).png";
import nature from "../assets/icons8-tropics-94.png";


export const descriptions = {
    CrystalWater: {
        title: "Crystal Water",
        description: "Enjoy turquoise waters perfect for swimming,\n" +
            "snorkeling, and unforgettable moments.",
        icon: water,
    },
    Surfing: {
        title: "Surfing",
        description: "Ride exciting waves suitable for beginners\n" +
            "and experienced surfers alike.",
        icon: surfing
    },
    NightLife: {
        title: "Night Life",
        description: "Experience vibrant beach nights filled with\n" +
            "music, restaurants, and entertainment.",
        icon: food,
    },
    Nature: {
        title: "Nature",
        description: "Experience vibrant beach nights filled with\n" +
            "music, restaurants, and entertainment.",
        icon: nature

    }

}satisfies Record<Keys, DescriptionItem>
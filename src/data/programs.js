import { photoIds, unsplash } from "@/lib/unsplash";

export const programs = [
  {
    id: "strength",
    title: "Strength Training",
    label: "Power",
    text: "Build raw strength with focused, progressive lifting.",
    image: unsplash(photoIds.barbellLift, 1200),
    layout: "md:col-span-2 md:row-span-2 min-h-[26rem]",
  },
  {
    id: "muscle",
    title: "Muscle Building",
    label: "Hypertrophy",
    text: "Train for size, shape and definition.",
    image: unsplash(photoIds.curl, 1200),
    layout: "min-h-[20rem]",
  },
  {
    id: "weight",
    title: "Weight Management",
    label: "Transform",
    text: "Sustainable training to help you reach your target weight.",
    image: unsplash(photoIds.ropesOutdoor, 1200),
    layout: "min-h-[20rem]",
  },
  {
    id: "cardio",
    title: "Cardio & Endurance",
    label: "Stamina",
    text: "Improve heart health, stamina and recovery.",
    image: unsplash(photoIds.cardio, 1200),
    layout: "min-h-[20rem]",
  },
  {
    id: "personal",
    title: "Personal Training",
    label: "One-to-One",
    text: "A plan and a coach focused on your goals.",
    image: unsplash(photoIds.squat, 1200),
    layout: "md:col-span-2 min-h-[20rem]",
  },
  {
    id: "functional",
    title: "Functional Fitness",
    label: "Movement",
    text: "Move better and stay capable in everyday life.",
    image: unsplash(photoIds.kettlebellGetUp, 1200),
    layout: "min-h-[20rem]",
  },
];

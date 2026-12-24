import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Address of a page or public file, including the GitHub Pages sub-folder ("/en/" → "/portfolio-website/en/"). */
export const link = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, "") + path;

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

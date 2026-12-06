import localFont from "next/font/local"

export const monumentGrotesk = localFont({
    src: [
        {
            path: "../public/assets/fonts/monumentgrotesk-regular.woff2",
            weight: "400",
            style: "normal",
        },
    ],
    variable: "--font-monumentGrotesk",
})
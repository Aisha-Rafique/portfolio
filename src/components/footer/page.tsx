import Link from "next/link"
import { Mail, LinkedIn, Dribbble, MapPin } from "@deemlol/next-icons"
import { iconProps } from "@/lib/constants"


export default function Footer() {
    //link styling
    const linkClassNames = "flex w-fit items-center gap-3 text-gray-600 transition-colors hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4"

    return (
        <footer className="py-10">
            <div className="pb-10">
                <h2 className="heading-section">Let's Connect</h2>
                <p>Have a project in mind? I'd love to hear about it. Reach out and let's create something extraordinary together.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="">
                    <h3 className="heading-card">Get in touch</h3>
                    <ul>
                        <li>
                            <Link href="mailto:aisharafique04@gmail.com" className={linkClassNames}>
                                <Mail {...iconProps} />
                                <span>aisharafique04@gmail.com</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="https://www.linkedin.com/in/aisharafique" className={linkClassNames}>
                                <LinkedIn {...iconProps} />
                                <span>linkedin.com/aisharafique</span>
                            </Link>
                        </li>
                        <li>
                            <Link href="https://www.dribbble.com/aisharafique" className={linkClassNames}>
                                <Dribbble {...iconProps} />
                                <span>dribbble.com/aisharafique</span>
                            </Link>
                        </li>
                    </ul>
                </div>

                <div className="">
                    <h3 className="heading-card">Location</h3>
                    <ul>
                        <li className="flex w-fit items-center gap-4 text-sm">
                            <MapPin {...iconProps} />
                            <span>Berlin, Germany</span>
                        </li>
                        <p className="text-sm pt-3">Available for remote collaborations worldwide. Open to on-site projects in Berlin.</p>

                    </ul>
                </div>
            </div>
        </footer>
    )
}
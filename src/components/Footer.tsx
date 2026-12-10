import Link from "next/link"
import { Mail, LinkedIn, Dribbble, MapPin } from "@deemlol/next-icons"
import { iconProps } from "@/lib/constants"


export default function Footer() {
    const linkClassNames = "flex w-fit items-center gap-3 text-white/70 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"

    return (
        <footer className="mt-20 border-t border-white/15 bg-black py-12 text-white sm:py-16">
            <div className="mx-auto max-w-[90rem] px-6 sm:px-10 lg:px-16">
                <div className="mb-10 sm:mb-12">
                    <h2 className="mb-3 text-3xl font-medium tracking-tight sm:text-4xl">
                        Let&apos;s Connect<span className="text-primary">.</span>
                    </h2>
                    <p className="text-base leading-relaxed text-white/65 sm:text-lg">
                        Have a project in mind? I&apos;d love to hear about it. Reach out and let&apos;s create something extraordinary together.
                    </p>
                </div>
                <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
                    <section aria-labelledby="footer-contact">
                        <h3 id="footer-contact" className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-primary sm:text-sm">
                            Get in touch
                        </h3>
                        <ul className="space-y-3">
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
                    </section>

                    <section aria-labelledby="footer-location">
                        <h3 id="footer-location" className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-primary sm:text-sm">
                            Location
                        </h3>
                        <div className="flex w-fit items-center gap-3 text-white/75">
                            <MapPin {...iconProps} />
                            <span>Berlin, Germany</span>
                        </div>
                        <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
                            Available for remote collaborations worldwide. Open to on-site projects in Berlin.
                        </p>
                    </section>
                </div>
            </div>
        </footer>
    )
}

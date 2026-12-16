import Link from "next/link"
import { Mail, LinkedIn, Dribbble, MapPin } from "@deemlol/next-icons"
import { iconProps } from "@/lib/constants"


export default function Footer() {
    const linkClassNames = "inline-flex items-center gap-2 text-foreground/65 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"

    return (
        <footer className="mt-24 border-t border-foreground/10 bg-background py-14 text-foreground transition-colors duration-300 sm:py-16">
            <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
                <section className="pb-12 text-center sm:pb-14" aria-labelledby="footer-heading">
                    <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-primary sm:text-sm">
                        Have a project in mind?
                    </p>
                    <h2 id="footer-heading" className="text-4xl font-medium tracking-[-0.05em] text-foreground sm:text-6xl">
                        Let&apos;s connect<span className="text-primary">.</span>
                    </h2>
                    <p className="mx-auto mt-4 max-w-md text-base leading-7 text-foreground/60">
                        I&apos;d love to hear about what you&apos;re working on.
                    </p>
                    <Link
                        href="mailto:aisharafique04@gmail.com"
                        className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-base"
                    >
                        <Mail {...iconProps} />
                        aisharafique04@gmail.com
                    </Link>
                </section>

                <div className="grid gap-8 border-t border-foreground/10 pt-7 text-sm sm:grid-cols-2 sm:items-end">
                    <section aria-labelledby="footer-social">
                        <h3 id="footer-social" className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-foreground/40">
                            Find me
                        </h3>
                        <ul className="flex flex-wrap gap-x-6 gap-y-3">
                            <li>
                                <Link href="https://www.linkedin.com/in/aisharafique" className={linkClassNames} target="_blank" rel="noreferrer">
                                    <LinkedIn {...iconProps} /> LinkedIn
                                </Link>
                            </li>
                            <li>
                                <Link href="https://www.dribbble.com/aisharafique" className={linkClassNames} target="_blank" rel="noreferrer">
                                    <Dribbble {...iconProps} /> Dribbble
                                </Link>
                            </li>
                        </ul>
                    </section>

                    <section className="sm:text-right" aria-labelledby="footer-location">
                        <h3 id="footer-location" className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-foreground/40">
                            Location
                        </h3>
                        <p className="inline-flex items-center gap-2 text-foreground/70 sm:justify-end">
                            <MapPin {...iconProps} /> Berlin, Germany
                        </p>
                        <p className="mt-2 leading-relaxed text-foreground/50">
                            Available for remote collaborations worldwide and on-site projects in Berlin.
                        </p>
                    </section>
                </div>
            </div>
        </footer>
    )
}

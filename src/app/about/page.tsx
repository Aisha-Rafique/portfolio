import AboutPortrait from "@/components/AboutPortrait";

const sectionLabel = "text-xs font-medium uppercase tracking-[0.22em] text-primary";

export default function About() {
    return (
        <main className="about-page-enter min-h-screen bg-background text-foreground transition-colors duration-300">
            <div className="mx-auto grid max-w-[90rem] gap-12 px-6 pb-16 pt-20 sm:px-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 lg:px-16 lg:py-0">
                <aside className="relative lg:sticky lg:top-0 lg:flex lg:h-svh lg:items-center lg:self-start">
                    <AboutPortrait />
                </aside>

                <div className="min-w-0 lg:py-20">
                    <section className="pb-10 sm:pb-12">
                        <p className={sectionLabel}>About me</p>
                        <div className="mt-4 max-w-2xl space-y-4 text-lg leading-7 text-foreground/85">
                            <p>
                                I&apos;m a front-end developer and designer. I enjoy bringing ideas to life through design and development, creating websites that are visually appealing, responsive and easy to use.
                            </p>
                            <p>
                                I appreciate simplicity and thoughtful details, but also enjoy exploring different styles and adapting to the needs of each project. I&apos;m always keen to learn, experiment and grow with new technologies.
                            </p>
                        </div>
                    </section>

                    <section className="py-10 sm:py-12">
                        <p className={sectionLabel}>What I do</p>
                        <div className="mt-5 grid gap-7 sm:grid-cols-2 sm:gap-6">
                            <article>
                                <div className="mb-3 flex items-center justify-between gap-3">
                                    <h2 className="text-lg font-semibold tracking-tight text-foreground">Design</h2>
                                    <span className="text-sm font-medium text-primary">01</span>
                                </div>
                                <p className="text-base leading-7 text-foreground/75">
                                    I design websites with a focus on their overall look and feel, creating layouts that are visually engaging, clear and suited to their purpose.
                                </p>
                            </article>
                            <article>
                                <div className="mb-3 flex items-center justify-between gap-3">
                                    <h2 className="text-lg font-semibold tracking-tight text-foreground">Development</h2>
                                    <span className="text-sm font-medium text-primary">02</span>
                                </div>
                                <p className="text-base leading-7 text-foreground/75">
                                    I build websites from scratch and turn designs into responsive, functional websites, bringing ideas from the design stage to life through code.
                                </p>
                            </article>
                        </div>
                    </section>

                    <section className="py-8 sm:py-10">
                        <p className={sectionLabel}>Education</p>
                        <div className="mt-5">
                            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                                <h2 className="text-lg font-semibold leading-7 text-foreground">
                                    Bachelor&apos;s in Software Engineering
                                </h2>
                                <p className="text-sm font-medium tracking-wide text-primary">
                                    09.2016 – 08.2020
                                </p>
                            </div>
                            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-base text-foreground/75">
                                <p>Bahria University, Karachi Campus</p>
                                <p>CGPA <span className="ml-1 font-medium text-foreground">3.57</span></p>
                            </div>
                        </div>
                    </section>

                    <section className="grid gap-6 pt-8 sm:grid-cols-2">
                        <div>
                            <h2 className={`${sectionLabel} mb-2`}>Based in</h2>
                            <p className="text-base text-foreground/85">Germany <span className="text-primary">[ Berlin ]</span></p>
                        </div>
                        <div>
                            <h2 className={`${sectionLabel} mb-2`}>Social</h2>
                            <ul className="flex gap-5 text-base">
                                <li><a className="transition-colors hover:text-primary" href="https://www.linkedin.com/in/aisharafique" target="_blank" rel="noreferrer">LinkedIn</a></li>
                            </ul>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}

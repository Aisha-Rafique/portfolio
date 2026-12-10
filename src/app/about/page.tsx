import Image from "next/image";
import profile from "../../../public/assets/images/Aisha.jpeg";

const sectionLabel = "text-xs font-medium uppercase tracking-[0.3em] text-primary sm:text-sm";

export default function About() {
    return (
        <main className="min-h-screen bg-black text-white">
            <div className="mx-auto grid max-w-[90rem] gap-12 px-6 pb-16 pt-20 sm:px-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 lg:px-16 lg:py-0">
                <aside className="relative lg:sticky lg:top-0 lg:flex lg:h-svh lg:items-center lg:self-start">
                    <div className="relative mx-auto aspect-[4/5] w-full max-w-[15rem]">
                        <Image
                            src={profile}
                            alt="Aisha"
                            fill
                            priority
                            sizes="(max-width: 1024px) 85vw, 40vw"
                            className="object-cover object-[center_18%] grayscale"
                        />
                    </div>
                </aside>

                <div className="min-w-0 lg:py-24">
                    <section className="pb-16 sm:pb-20">
                        <p className={sectionLabel}>About me</p>
                        <div className="mt-6 max-w-2xl space-y-5 text-lg leading-relaxed tracking-tight text-white sm:text-xl">
                            <p>
                                I&apos;m a front-end developer and designer. I enjoy combining creativity with attention to detail to create digital experiences that are both visually appealing and intuitive.
                            </p>
                            <p>
                                I like experimenting with animations and fluid interactions, while paying attention to the small details that can make a digital experience feel simple, enjoyable and engaging.
                            </p>
                        </div>
                    </section>

                    <section className="py-12 sm:py-16">
                        <p className={sectionLabel}>What I do</p>
                        <div className="mt-6 space-y-4">
                            <article className="py-2">
                                <div className="mb-5 flex items-center justify-between">
                                    <h2 className="text-xl font-medium tracking-tight text-primary sm:text-2xl">Design</h2>
                                    <span className="text-2xl font-light text-primary">01</span>
                                </div>
                                <p className="text-base leading-relaxed text-white sm:text-lg">
                                    I can design websites and help shape their visual identity, from creating a logo to refreshing and refining an existing one.
                                </p>
                            </article>
                            <article className="py-2">
                                <div className="mb-5 flex items-center justify-between">
                                    <h2 className="text-xl font-medium tracking-tight text-primary sm:text-2xl">Development</h2>
                                    <span className="text-2xl font-light text-primary">02</span>
                                </div>
                                <p className="text-base leading-relaxed text-white sm:text-lg">
                                    I can build your website from scratch, bring designs to life with thoughtful animations and interactions, and take care of putting it online.
                                </p>
                            </article>
                        </div>
                    </section>

                    <section className="grid gap-6 py-10 sm:grid-cols-2">
                        <div>
                            <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-primary sm:text-sm">Based in</h2>
                            <p className="text-base sm:text-lg">Germany <span className="text-primary">[ Berlin ]</span></p>
                        </div>
                        <div>
                            <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-primary sm:text-sm">Social</h2>
                            <ul className="flex gap-5 text-base sm:text-lg">
                                <li><a className="transition-colors hover:text-primary" href="https://www.linkedin.com/in/aisharafique" target="_blank" rel="noreferrer">LinkedIn</a></li>
                                <li><span>Instagram</span></li>
                            </ul>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}

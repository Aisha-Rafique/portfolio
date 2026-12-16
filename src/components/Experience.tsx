'use client'

import { useScroll, motion } from "motion/react"
import { useRef } from "react"
import ExperienceItem from "@/components/ExperienceItem"

const experiences = [
    {
        designation: "Junior Software Developer",
        company: "Contour Software",
        timeline: "09.2021 - 11.2022",
    },
    {
        designation: "UI/UX Engineer",
        company: "Legendesk Pvt. Ltd.",
        timeline: "02.2021 - 06.2021",
    },
    {
        designation: "UI Developer",
        company: "Salsoft Technologies",
        timeline: "10.2020 - 02.2021",
    },
    {
        designation: "Graphic Designer (Intern)",
        company: "360 Digital Eyes",
        timeline: "08.2019 - 10.2019",
    },
]

export default function Experience() {
    const ref = useRef<HTMLDivElement>(null)

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"],
    })
    return (
        <div ref={ref} className="experience-section relative h-[300vh]">
            <motion.div className="sticky top-0 flex h-[85vh] flex-col justify-center pt-16">
                <div className="mx-auto w-[calc(100vw-2rem)] sm:w-[min(60vw,56rem)]">
                    <div className="mb-10 text-center sm:mb-14">
                        <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-primary sm:text-sm">
                            Experience
                        </p>
                        <h2 className="text-3xl font-normal tracking-[-0.05em] text-foreground/90 sm:text-5xl">
                            Worked as<span className="text-primary">.</span>
                        </h2>
                    </div>

                    <ol className="relative space-y-9 pl-8 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-px before:bg-gradient-to-b before:from-primary before:via-foreground/25 before:to-primary before:content-[''] sm:space-y-10">
                        {experiences.map((experience, index) => (
                            <ExperienceItem
                                key={experience.company}
                                experience={experience}
                                index={index}
                                total={experiences.length}
                                progress={scrollYProgress}
                            />
                        ))}
                    </ol>
                </div>
            </motion.div>
        </div>
    )
}

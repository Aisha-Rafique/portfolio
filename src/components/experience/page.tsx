'use client'

import { useScroll, motion } from "motion/react"
import { useRef } from "react"
import ExperienceItem from "@/components/experience/experienceItem/page"

const experiences = [
    {
        designation: "Junior software developer",
        company: "Contour Software",
        timeline: "2022–2023",
    },
    {
        designation: "Junior designer",
        company: "Legendesk",
        timeline: "2022–2023",
    },
    {
        designation: "Software developer",
        company: "Salsoft",
        timeline: "2022–2023",
    },
    {
        designation: "Intern",
        company: "360 Digital Eyes",
        timeline: "2022–2023",
    },
]

export default function Experience() {
    const ref = useRef<HTMLDivElement>(null)

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"],
    })
    return (
        <div ref={ref} className="relative h-[300vh]">
            <motion.div className="sticky top-0 h-[80vh] flex flex-col justify-center">
                <h2 className="heading-section">Worked as.</h2>

                <ul className="space-y-5">
                    {experiences.map((experience, index) => (
                        <ExperienceItem
                            key={experience.company}
                            experience={experience}
                            index={index}
                            total={experiences.length}
                            progress={scrollYProgress}
                        />
                    ))}
                </ul>
            </motion.div>
        </div>
    )
}
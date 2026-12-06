import { motion, useTransform } from "motion/react"
import type { MotionValue } from "motion/react"

type ExperienceItemProps = {
    experience: {
        designation: string
        company: string
        timeline: string
    }
    index: number
    total: number
    progress: MotionValue<number>
}

export default function ExperienceItem({ experience, index, total, progress, }: ExperienceItemProps) {

    const start = index / total
    const end = (index + 1) / total

    const opacity = useTransform(
        progress,
        [start, end],
        [0, 1]
    )

    const y = useTransform(
        progress,
        [start, end],
        [30, 0]
    )

    return (
        <motion.li
            style={{ opacity, y }}
            className="grid grid-cols-2 items-center gap-4"
        >
            <h5 className="designation text-right">
                {experience.designation}
            </h5>

            <div>
                <h4 className="company-name">{experience.company}</h4>
                <span className="timeline">{experience.timeline}</span>
            </div>
        </motion.li>
    )
}
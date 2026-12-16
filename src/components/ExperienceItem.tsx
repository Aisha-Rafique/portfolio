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

    const opacity = useTransform(progress, [start, end], [0.25, 1])

    const y = useTransform(progress, [start, end], [24, 0])
    const dotScale = useTransform(progress, [start, end], [0.75, 1.15])

    return (
        <motion.li
            style={{ opacity, y }}
            className="relative space-y-2"
        >
            <motion.span
                aria-hidden="true"
                className="experience-marker absolute -left-8 top-1 size-3 rounded-full border-2 border-primary bg-background shadow-[0_0_14px_rgba(0,128,128,0.35)]"
                style={{ scale: dotScale }}
            />
            <h3 className="designation text-base tracking-tight sm:text-lg">
                {experience.designation}
            </h3>
            <div className="flex items-baseline justify-between gap-4">
                <h4 className="company-name text-sm font-medium sm:text-base">{experience.company}</h4>
                <span className="timeline shrink-0 text-right">{experience.timeline}</span>
            </div>
        </motion.li>
    )
}

"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import profile from "../../public/assets/images/Aisha.jpeg";

export default function AboutPortrait() {
    const { scrollYProgress } = useScroll();
    const shouldReduceMotion = useReducedMotion();
    const imageScale = useTransform(
        scrollYProgress,
        [0, 1],
        shouldReduceMotion ? [1.05, 1.05] : [1.2, 1.05],
    );
    const smoothScale = useSpring(imageScale, { stiffness: 45, damping: 24 });

    return (
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[15rem] overflow-hidden">
            <motion.div className="absolute inset-0 origin-top" style={{ scale: smoothScale }}>
                <Image
                    src={profile}
                    alt="Aisha"
                    fill
                    priority
                    sizes="(max-width: 1024px) 85vw, 40vw"
                    className="object-cover object-[center_18%] grayscale"
                />
            </motion.div>
        </div>
    );
}

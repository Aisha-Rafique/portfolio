"use client"

import Link from 'next/link'
import { useState, useEffect } from 'react'
export default function Header() {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = (): void => {
            setScrolled(window.scrollY > 50)
        }

        window.addEventListener('scroll', handleScroll)
        handleScroll()

        return () => { window.removeEventListener('scroll', handleScroll) }
    }, [])

    return (
        <header className={`sticky top-0 left-0 z-50 w-full flex justify-between p-6 text-white ${scrolled ? "bg-primary/85" : "bg-primary"}`}>
            <Link href="/">Aisha</Link>
            <nav>
                <ul className="flex gap-4">
                    <li>
                        <Link href="/about">About</Link>
                    </li>
                    <li>
                        <Link href="/work">Work</Link>
                    </li>
                    <li>
                        <Link href="/contact">Contact</Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}
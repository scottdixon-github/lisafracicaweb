"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import styles from "./Header.module.css";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/approach", label: "Approach" },
    { href: "/art-therapy", label: "Art Therapy" },
    { href: "/specialties", label: "Specialties" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
];

export default function Header() {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };


    return (
        <header className={styles.header}>
            <Link href="/" className={styles.logo} onClick={closeMenu}>
                Lisa Fracica, LCPC, LCPAT, ATR-BC
            </Link>

            {/* Hamburger Button */}
            <button
                className={`${styles.hamburger} ${isMenuOpen ? styles.open : ""}`}
                onClick={toggleMenu}
                aria-label="Toggle navigation"
            >
                <div className={styles.line}></div>
                <div className={styles.line}></div>
                <div className={styles.line}></div>
            </button>

            {/* Overlay */}
            {isMenuOpen && (
                <div className={`${styles.overlay} ${styles.open}`} onClick={closeMenu}></div>
            )}

            <nav className={`${styles.nav} ${isMenuOpen ? styles.open : ""}`}>
                {navLinks.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        className={`${styles.navLink} ${pathname === link.href ? styles.active : ""}`}
                        onClick={closeMenu}
                    >
                        {link.label}
                    </Link>
                ))}
                <Link href="/contact" className={`btn btn-primary ${styles.ctaButton}`} onClick={closeMenu}>
                    Book Consultation
                </Link>
            </nav>
        </header>
    );
}

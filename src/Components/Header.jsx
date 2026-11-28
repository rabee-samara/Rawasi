import React from 'react'

const NAV_LINKS = [
    { label: "الرئيسية", href: "#home" },
    { label: "من نحن", href: "#about" },
    { label: "العقارات", href: "#properties" },
    { label: "خدماتنا", href: "#services" },
    { label: "تواصل معنا", href: "#contact" },
];

function Header() {
    return (
        <header className="fixed w-full top-0 z-50 flex items-center justify-between px-6 py-2 bg-[#12302B]/80 backdrop-blur-md text-[#F5EFE6] border-b border-[#B8913F]/40">
            <a href="#home">
                <img src="./images/logo.png" alt="رواسي - Rawasi Luxury Real Estate" className="h-14 w-auto md:h-16"/>
            </a>

            <nav>
                <ul className="flex items-center gap-4 text-sm md:gap-8 md:text-base">
                    {NAV_LINKS.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                className="text-[#F5EFE6]/80 hover:text-[#B8913F] transition">{link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            <a
                href="#contact"
                className="px-5 py-2 text-sm font-bold rounded bg-[#B8913F] text-[#12302B] hover:brightness-110 transition"
            >
                احجز استشارة
            </a>
        </header>
    );
}

export default Header

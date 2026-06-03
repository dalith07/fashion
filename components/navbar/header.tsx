// /* eslint-disable @typescript-eslint/no-explicit-any */
// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { Menu, X, ShoppingCart, Home, Calendar } from "lucide-react";
// import Image from "next/image";
// import ThemeButton from "../dark-light-button";


// type NavItem = {
//     href: string;
//     label: string;
//     icon: any;
// };

// export default function Navbar() {
//     const [open, setOpen] = useState(false);

//     const navItems: NavItem[] = [
//         { href: "/wardrobe", label: "Wardrobe", icon: Home },
//         { href: "/styles", label: "Styles", icon: ShoppingCart },
//         { href: "/viral", label: "Viral", icon: Calendar },
//         { href: "/pricing", label: "Pricing", icon: ShoppingCart },

//     ];
//     return (
//         <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-black/70 backdrop-blur border-b">
//             <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

//                 {/* Logo */}
//                 <Link href="/" className="font-bold text-lg uppercase">
//                     {/* Fashion */}
//                     <Image src={"/logo_coming_soon.png"} alt="logo fashion" width={50} height={50} className="rounded-full" />
//                 </Link>

//                 {/* Desktop menu */}
//                 <div className="hidden md:flex items-center gap-6">
//                     {navItems.map((item) => {
//                         const Icon = item.icon;
//                         return (
//                             <Link
//                                 key={item.href}
//                                 href={item.href}
//                                 className="flex items-center gap-2 hover:text-blue-500 transition"
//                             >
//                                 <Icon size={18} />
//                                 {item.label}
//                             </Link>
//                         );
//                     })}
//                 </div>

//                 {/* Right side */}
//                 <div className="flex items-center gap-3">
//                     {/* <button className="relative p-2 rounded-full border">
//                         <ShoppingCart size={18} />
//                         <span className="absolute -top-1 -right-1 text-xs bg-red-500 text-white w-4 h-4 flex items-center justify-center rounded-full">
//                             0
//                         </span>
//                     </button> */}

//                     {/* BUTTON LIGHT & DAR MODE  */}
//                     <ThemeButton />

//                     <div className="relative m-auto w-16 h-16 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-primary bg-background">
//                         <Image
//                             src="/logo_user_dark_mode.jpg"
//                             alt="logo_user"
//                             fill
//                             className="object-cover hover:cursor-pointer"
//                         />
//                     </div>

//                     {/* Mobile button */}
//                     <button className="md:hidden" onClick={() => setOpen(!open)}>
//                         {open ? <X /> : <Menu />}
//                     </button>
//                 </div>
//             </nav>

//             {/* Mobile menu */}
//             {
//                 open && (
//                     <div className="md:hidden px-4 pb-4 space-y-3 border-t">
//                         {navItems.map((item) => {
//                             const Icon = item.icon;
//                             return (
//                                 <Link
//                                     key={item.href}
//                                     href={item.href}
//                                     onClick={() => setOpen(false)}
//                                     className="flex items-center gap-2 py-2"
//                                 >
//                                     <Icon size={18} />
//                                     {item.label}
//                                 </Link>
//                             );
//                         })}
//                     </div>
//                 )
//             }
//         </header >
//     );
// }

/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Home, ShoppingBag, Sparkles, CreditCard } from "lucide-react";
import ThemeButton from "../dark-light-button";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "../LanguageSwitcher";
import { useSkipEntranceMotion } from "@/hooks/use-skip-entrance-motion";

type NavItem = {
    href: string;
    label: string;
    icon: any;
};

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const skipMotion = useSkipEntranceMotion();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems: NavItem[] = [
        { href: "/wardrobe", label: "Wardrobe", icon: Home },
        { href: "/styles", label: "Styles", icon: Sparkles },
        { href: "/viral", label: "Viral", icon: ShoppingBag },
        { href: "/pricing", label: "Pricing", icon: CreditCard },
    ];

    const t = useTranslations("auth");
    return (
        // <header className="fixed top-4 left-0 w-full z-50 ">
        <motion.header
            initial={skipMotion ? false : { y: -100, opacity: 0 }}
            animate={{
                y: scrolled ? 0 : -10,
                opacity: scrolled ? 1 : 0.9,
            }}
            transition={{ duration: skipMotion ? 0 : 0.4 }}
            className={`fixed top-4 left-0 w-full z-50 transition-all duration-300`}
        >
            <nav className="max-w-5xl mx-auto bg-white/80 dark:bg-black/60 backdrop-blur-xl rounded-full shadow-md px-6 h-14 flex items-center justify-between">

                {/* Logo */}
                <Link href="/" className="font-bold">
                    FitMuseAI
                </Link>

                {/* Center Nav (Pill style) */}
                <div className="hidden md:flex items-center gap-6 bg-gray-100/70 dark:bg-white/10 px-5 py-2 rounded-full">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-sm flex items-center gap-2 hover:opacity-70 transition"
                            >
                                <Icon size={16} />
                                {item.label}
                            </Link>
                        );
                    })}
                </div>

                {/* Right CTA */}
                <div className="flex items-center gap-3">

                    <LanguageSwitcher />


                    <ThemeButton />

                    <Button>
                        Try Free
                    </Button>

                    <Button variant="outline" >
                        {t("signin")}
                    </Button>

                    {/* Mobile */}
                    <button className="md:hidden" onClick={() => setOpen(!open)}>
                        {open ? <X /> : <Menu />}
                    </button>
                </div>
            </nav>
        </motion.header>
    );
}
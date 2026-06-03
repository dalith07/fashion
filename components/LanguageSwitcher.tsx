// "use client";

// import { useEffect, useState } from "react";
// import { Globe, Loader2 } from "lucide-react";
// import { useLocale } from "next-intl";
// import { usePathname } from "@/i18n/navigation";
// import { routing } from "@/i18n/routing";
// import { Portal } from "@radix-ui/react-portal";
// import {
//     clearLocaleSwitchFlag,
//     isLocaleSwitchPending,
//     markLocaleSwitch,
// } from "@/lib/locale-switch";
// import {
//     DropdownMenu,
//     DropdownMenuContent,
//     DropdownMenuItem,
//     DropdownMenuTrigger,
// } from "./ui/dropdown-menu";

// const localeLabels: Record<(typeof routing.locales)[number], string> = {
//     en: "English",
//     fr: "Français",
//     ar: "العربية",
// };

// const LanguageSwitch = () => {
//     const locale = useLocale();
//     const pathname = usePathname();
//     const dir = locale === "ar" ? "rtl" : "ltr";

//     const [isSwitching, setIsSwitching] = useState(() => isLocaleSwitchPending());

//     useEffect(() => {
//         if (!isLocaleSwitchPending()) return;

//         const finish = () => {
//             clearLocaleSwitchFlag();
//             setIsSwitching(false);
//         };

//         if (document.readyState === "complete") {
//             finish();
//             return;
//         }

//         window.addEventListener("load", finish, { once: true });
//         return () => window.removeEventListener("load", finish);
//     }, []);

//     const switchLocale = (newLocale: (typeof routing.locales)[number]) => {
//         if (newLocale === locale || isSwitching) return;

//         setIsSwitching(true);
//         markLocaleSwitch();

//         const path = pathname === "/" ? "" : pathname;
//         window.location.assign(`/${newLocale}${path}`);
//     };

//     return (
//         <>
//             {isSwitching && (
//                 <Portal>
//                     <div className="fixed inset-0 z-999999 flex items-center justify-center bg-background/80 backdrop-blur-md">
//                         <Loader2 className="h-12 w-12 animate-spin text-foreground" />
//                     </div>
//                 </Portal>
//             )}

//             <DropdownMenu>
//                 <DropdownMenuTrigger asChild disabled={isSwitching}>
//                     <button
//                         type="button"
//                         disabled={isSwitching}
//                         aria-busy={isSwitching}
//                         className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground transition-all duration-300 hover:cursor-pointer hover:bg-accent hover:text-accent-foreground disabled:pointer-events-none disabled:opacity-70"
//                     >
//                         {isSwitching ? (
//                             <Loader2 size={20} className="animate-spin" />
//                         ) : (
//                             <Globe size={20} />
//                         )}
//                     </button>
//                 </DropdownMenuTrigger>

//                 <DropdownMenuContent align={dir === "rtl" ? "start" : "end"}>
//                     {routing.locales.map((loc) => (
//                         <DropdownMenuItem
//                             key={loc}
//                             disabled={isSwitching}
//                             onClick={() => switchLocale(loc)}
//                             className={locale === loc ? "bg-accent" : ""}
//                         >
//                             {localeLabels[loc]}
//                         </DropdownMenuItem>
//                     ))}
//                 </DropdownMenuContent>
//             </DropdownMenu>
//         </>
//     );
// };

// export default LanguageSwitch;


"use client";

import { useEffect, useState } from "react";
import { Globe, Loader2, Check } from "lucide-react";
import ReactCountryFlag from "react-country-flag";
import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Portal } from "@radix-ui/react-portal";

import {
    clearLocaleSwitchFlag,
    isLocaleSwitchPending,
    markLocaleSwitch,
} from "@/lib/locale-switch";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";

const languages = [
    {
        code: "en",
        label: "English",
        flag: "GB",
    },
    {
        code: "fr",
        label: "Français",
        flag: "FR",
    },
    {
        code: "ar",
        label: "العربية",
        flag: "SA",
    },
] as const;

const LanguageSwitch = () => {
    const locale = useLocale();
    const pathname = usePathname();

    const dir = locale === "ar" ? "rtl" : "ltr";

    const [isSwitching, setIsSwitching] = useState(() =>
        isLocaleSwitchPending()
    );

    useEffect(() => {
        if (!isLocaleSwitchPending()) return;

        const finish = () => {
            clearLocaleSwitchFlag();
            setIsSwitching(false);
        };

        if (document.readyState === "complete") {
            finish();
            return;
        }

        window.addEventListener("load", finish, {
            once: true,
        });

        return () =>
            window.removeEventListener("load", finish);
    }, []);

    const switchLocale = (
        newLocale: (typeof routing.locales)[number]
    ) => {
        if (newLocale === locale || isSwitching) return;

        setIsSwitching(true);
        markLocaleSwitch();

        const path = pathname === "/" ? "" : pathname;

        window.location.assign(`/${newLocale}${path}`);
    };

    return (
        <>
            {isSwitching && (
                <Portal>
                    <div className="fixed inset-0 z-999999 flex items-center justify-center bg-background/80 backdrop-blur-md">
                        <Loader2 className="h-12 w-12 animate-spin" />
                    </div>
                </Portal>
            )}

            <DropdownMenu>
                <DropdownMenuTrigger
                    asChild
                    disabled={isSwitching}
                >
                    <button
                        type="button"
                        disabled={isSwitching}
                        aria-busy={isSwitching}
                        className="flex h-11 hover:cursor-pointer w-11 items-center justify-center rounded-full border border-border bg-background transition-all duration-500 hover:bg-accent hover:scale-105"
                    >
                        {isSwitching ? (
                            <Loader2
                                size={20}
                                className="animate-spin"
                            />
                        ) : (
                            <Globe size={20} />
                        )}
                    </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                    align={dir === "rtl" ? "start" : "end"}
                    className="w-56 rounded-2xl border border-border bg-card p-2 shadow-xl"
                >
                    <div className="mb-2 border-b border-border px-3 pb-2">
                        <p className="font-semibold">
                            Language:
                        </p>
                    </div>

                    {languages.map((lang) => (
                        <DropdownMenuItem
                            key={lang.code}
                            disabled={isSwitching}
                            onClick={() =>
                                switchLocale(
                                    lang.code as (typeof routing.locales)[number]
                                )
                            }
                            className={`
                                flex items-center justify-between
                                rounded-xl px-3 py-3 cursor-pointer
                                transition-all duration-200
                                hover:bg-accent
                                ${locale === lang.code
                                    ? "bg-accent"
                                    : ""
                                }
                            `}
                        >
                            <div className="flex items-center gap-3">
                                <ReactCountryFlag
                                    countryCode={lang.flag}
                                    svg
                                    style={{
                                        width: "1.4em",
                                        height: "1.4em",
                                    }}
                                />

                                <span>{lang.label}</span>
                            </div>

                            {locale === lang.code && (
                                <Check
                                    size={16}
                                    className="text-primary"
                                />
                            )}
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        </>
    );
};

export default LanguageSwitch;
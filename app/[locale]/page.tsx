import BottomSection from "@/components/bottom-section";
import HeroSection from "@/components/hero-section";

export default function Home() {
  return (
    // <main className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-b from-white via-pink-50 to-gray-200 dark:from-black dark:via-zinc-900 dark:to-black">

    //   {/* BACKGROUND GLOW */}
    //   <div className="absolute w-100 h-100 bg-pink-500/20 rounded-full blur-3xl top-10 left-10 animate-pulse" />
    //   <div className="absolute w-75 h-75 bg-purple-500/20 rounded-full blur-3xl bottom-10 right-10 animate-pulse" />

    //   {/* CONTENT */}
    //   <div className="relative flex flex-col items-center text-center px-6">

    //     {/* LOGO */}
    //     <div className="mb-6">
    //       <Image
    //         src="/logo_coming_soon.png"
    //         alt="Global MarketX Fashion Logo"
    //         width={180}
    //         height={180}
    //         className="drop-shadow-2xl animate-fade-in"
    //       />
    //     </div>

    //     {/* TITLE */}
    //     <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-linear-to-r from-pink-500 via-purple-500 to-pink-400 bg-clip-text text-transparent">
    //       Fashion
    //     </h1>

    //     {/* SUBTITLE */}
    //     <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-xl text-base md:text-lg">
    //       Discover modern fashion, premium styles, and trending collections from around the world.
    //     </p>

    //     {/* BADGE */}
    //     <div className="mt-6 px-5 py-2 rounded-full bg-pink-500/10 text-pink-500 text-sm font-medium border border-pink-500/20">
    //       ✨ New Fashion Experience
    //     </div>

    //     {/* STATUS TEXT */}
    //     <p className="mt-8 text-xs text-gray-500 dark:text-gray-400">
    //       Elevating fashion with style, elegance, and innovation.
    //     </p>

    //   </div>

    // </main>
    <div>
      <HeroSection />
      <BottomSection />
    </div>
  );
}
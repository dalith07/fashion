import Link from "next/link";

export default function Footer() {
    return (
        <footer className="relative bg-[#0b0b0f] text-white px-6 pt-20 pb-10 overflow-hidden">
            {/* glow */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-purple-600/20 blur-3xl rounded-full" />
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-600/20 blur-3xl rounded-full" />

            <div className="relative max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
                {/* brand */}
                <div>
                    <h1 className="text-2xl font-bold">Global MarketX</h1>
                    <p className="text-sm text-zinc-400 mt-4 leading-relaxed">
                        AI-powered fashion platform helping creators generate viral outfits instantly.
                    </p>
                </div>

                {/* links */}
                <div>
                    <h3 className="font-semibold mb-4">Platform</h3>
                    <ul className="space-y-3 text-sm text-zinc-400">
                        <li><Link href="#">Features</Link></li>
                        <li><Link href="#">Pricing</Link></li>
                        <li><Link href="#">AI Tools</Link></li>
                    </ul>
                </div>

                {/* company */}
                <div>
                    <h3 className="font-semibold mb-4">Company</h3>
                    <ul className="space-y-3 text-sm text-zinc-400">
                        <li><Link href="#">About</Link></li>
                        <li><Link href="#">Careers</Link></li>
                        <li><Link href="#">Contact</Link></li>
                    </ul>
                </div>

                {/* newsletter */}
                <div>
                    <h3 className="font-semibold mb-4">Stay updated</h3>

                    <div className="flex items-center gap-2">
                        <input
                            type="email"
                            placeholder="Enter email"
                            className="w-full px-4 py-3 rounded-full bg-white/5 border border-white/10 outline-none"
                        />
                        <button className="px-5 py-3 rounded-full bg-white text-black font-medium hover:scale-105 duration-300">
                            Join
                        </button>
                    </div>
                </div>
            </div>

            {/* bottom bar */}
            <div className="relative mt-16 border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-zinc-500">
                <p>© {new Date().getFullYear()} Global MarketX. All rights reserved.</p>

                <div className="flex gap-6 mt-4 md:mt-0">
                    <Link href="#">Privacy</Link>
                    <Link href="#">Terms</Link>
                </div>
            </div>
        </footer>
    );
}
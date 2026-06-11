import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";

export default function Layout() {
    return (
        <div>
            <NavBar />

            <main className="pt-16 min-h-screen ">
                <Outlet />
            </main>

            <footer className="mt-16 bg-gradient-to-r from-[#3E2522] via-[#8C6E63] to-[#D3A376] text-[#FFF2DF]">
                <div className="2xl:container mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">

                    {/* Left */}
                    <p className="text-sm tracking-wide text-[#FFF2DF]/90">
                        © {new Date().getFullYear()} Online Shop. All rights reserved.
                    </p>

                    {/* Center */}
                    <p className="text-sm text-[#FFF2DF]/70">
                        Crafted with <span className="text-red-500">♥</span> using React & Tailwind
                    </p>

                    {/* Right */}
                    <p className="text-sm font-medium text-[#FFF2DF]/90">
                        Developed by{" "}
                        <span className="text-[#3E2522] font-semibold hover:text-[#ffE0B2] transition">
                            Aida Shagellany
                        </span>
                    </p>

                </div>
            </footer>
        </div>
    )
}
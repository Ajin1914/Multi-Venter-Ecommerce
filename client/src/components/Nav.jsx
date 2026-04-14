import { useState } from "react";
import { motion } from "framer-motion"
function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="bg-black md:bg-lime-300 w-full px-4 py-3">

            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    {/* Logo */}
                    <motion.img
                        initial={{ opacity: 0, rotate: 0 }}
                        animate={{ opacity: 1, rotate: 360 }}
                        transition={{ duration: 1 }}
                        className="h-12 w-12 sm:h-14 sm:w-14 object-cover"
                        src="data:image/webp;base64,UklGRvgBAABXRUJQVlA4WAoAAAAQAAAAIwAAIwAAQUxQSNIAAAABgFZtb93mgyAIglAIgVAGNQQziBk0DFwGHQNBMARBMIRvF7tWdvsdEROAv1t262Sr1xPkzrmnKHW+vMeoc7FGiHPea7qoXCIqp70IopVTU8QfkwfObCMDoBLGoSsAFEsxOioYFpqeoCM86RpmmCrZAjA4ZjCyBNiX8kImu6yVlY1kXpNOsi68raGQ9AUPkEZym2WSDIA6aTOLgjqZR0qSHgIU523gXywIkloGsPNrigIggju/up6AzTgsCJercdwQvTvnTcKQfNQLTk2HWc2Cfy5WUDggAAEAALAGAJ0BKiQAJAA+jTqXR6UjoiEuKzCgEYlkAMxLr9WAySzyjgL0/bFH5NDCL/wrUwxfC4+mrCYd/hKn7wQAAP78qQ/5S/RMYxojTvxf+kcjGPv9TEFXyqbyn/+stDyYXHm/Pif5LeOHeWhFCucTjFUG7PG/5FFdRC3Sxzxm3H/qk/8HD8jjOuGi9tziZDpt/OHAOe7oCkN8Gobue+0EQF9Qf3oAnz8CSi9lL5Tfmn/2bM96BMLtByEsAk+DDztzXdsWSO2H/40H1+//icaz5qnLhn6V6GC8Hw+1PEsj9hyKFw92t9vQpSN/9QiBNXtiPu/r5NvfWfjeQYLNG2AAAAA="
                        alt="logo"
                    />
                    <h1 className="text-base sm:text-lg md:text-xl font-bold flex flex-wrap items-center justify-center md:justify-start gap-1 sm:gap-2">

                        <span className="text-[oklch(64.5%_0.246_16.439)] animate-[drop_0.8s_ease-out]">
                            TOM
                        </span>

                        <span className="mx-1 sm:mx-2 text-[oklch(58%_0.031_107.3)] animate-[drop_1s_ease-out]">
                            &
                        </span>

                        <span className="text-[oklch(62.3%_0.214_259.815)] animate-[drop_1.2s_ease-out]">
                            JERRY
                        </span>

                        <span className="text-[oklch(98.8%_0.003_106.5)] animate-[drop_1.4s_ease-out]">
                            GUPPY
                        </span>

                    </h1>


                </div>
                {/* Desktop Menu */}
                <div className="hidden md:flex gap-6 text-lg font-medium pr-7">
                    {[
                        { name: "HOME", icon: "fa fa-address-book" },
                        { name: "ABOUT", icon: "fa-solid fa-circle-question" },
                        { name: "CONTACT", icon: "fa fa-link" },
                        { name: "LOGIN", icon: "fa-solid fa-user" }
                    ].map((item, index) => (
                        <div
                            key={index}
                            className="cursor-pointer flex items-center gap-2 relative group px-2 py-1 rounded-md"
                        >
                            <i className={item.icon}></i>

                            {/* TEXT WITH WAVE EFFECT */}
                          <span className="flex"> {item.name.split("").map((char, i) => ( <span key={i} className="wave-letter " style={{ "--i": i }}> {char} </span> ))} </span>

                            {/* UNDERLINE */}
                            <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                        </div>
                    ))}
                </div>

                {/* Mobile Button */}
                <button
                    className="md:hidden text-2xl text-green-500 "
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    ☰
                </button>

            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="flex flex-col mt-4 gap-4 md:hidden text-lg font-medium">
                    <h1 className="cursor-pointer text-lime-300 hover:text-white">Home</h1>
                    <h1 className="cursor-pointer text-lime-300 hover:text-white">About</h1>
                    <h1 className="cursor-pointer text-lime-300 hover:text-white">Contact</h1>
                    <h1 className="cursor-pointer text-lime-300 hover:text-white">Login</h1>
                </div>
            )}

        </nav>
    );
}

export default Navbar;
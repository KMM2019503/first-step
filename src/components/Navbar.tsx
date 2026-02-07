import { useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Home, User, Briefcase, Cpu } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

const Navbar = () => {
    const navRef = useRef<HTMLDivElement>(null)
    const navLinks = [
        { name: 'Hero', href: '#hero', icon: <Home size={20} /> },
        { name: 'About', href: '#about', icon: <User size={20} /> },
        { name: 'Experience', href: '#experience', icon: <Briefcase size={20} /> },
        { name: 'Skills', href: '#skills', icon: <Cpu size={20} /> },
    ]

    useGSAP(() => {
        if (!navRef.current) return;
        const tl = gsap.timeline({ delay: 0.2 });
        const items = navRef.current.querySelectorAll(".nav-item");
        items.forEach((item, index) => {
            const itemTl = gsap.timeline();

            // 1. Drop as ball
            itemTl.fromTo(item,
                {
                    y: -150,
                    opacity: 0,
                    width: "20px",
                    height: "20px",
                    minWidth: "20px",
                    padding: 0,
                    borderRadius: "50%",
                    backgroundColor: "#EAEFEF",
                    color: "transparent",
                    overflow: "hidden",
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    backgroundColor: "transparent",
                    ease: "bounce.out",
                }
            )
            // 2. Expand to icon
            .to(item, {
                width: "auto",
                height: "auto",
                minWidth: "0",
                padding: "8px", 
                borderRadius: "50%", 
                backgroundColor: "transparent", 
                color: "#EAEFEF", 
                duration: 0.4,
                ease: "power3.out",
                clearProps: "all"
            }, "-=0.15");

            tl.add(itemTl, index * 0.1);
        });

        // Scroll effect
        gsap.to(navRef.current, {
            scrollTrigger: {
                trigger: document.documentElement,
                start: "top top-=50",
                toggleActions: "play none none reverse",
            },
            backdropFilter: "blur(12px)",
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            borderColor: "rgba(255, 255, 255, 0.2)",
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
            duration: 0.3,
            ease: "power2.out"
        });
    }, { scope: navRef })

    return (
        <nav className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-auto`}>
            <div
                ref={navRef}
                className={`
                    flex justify-center items-center gap-4 md:gap-10 px-6 py-3
                    border border-transparent
                    rounded-full
                `}>
                {navLinks.map((link) => (
                    <a
                        key={link.name}
                        href={link.href}
                        aria-label={link.name}
                        onMouseEnter={(e) => {
                            gsap.to(e.currentTarget, {
                                scale: 1.2,
                                rotate: 10,
                                duration: 0.2,
                                repeat: -1,
                                yoyo: true,
                                ease: "power1.out"
                            })
                        }}
                        onMouseLeave={(e) => {
                            gsap.to(e.currentTarget, {
                                scale: 1,
                                rotate: 0,
                                duration: 0.2,
                                ease: "power1.out",
                                overwrite: true
                            })
                        }}
                        className="nav-item flex items-center justify-center text-[#EAEFEF]"
                    >
                        {link.icon}
                    </a>
                ))}
            </div>
        </nav>
    )
}

export default Navbar

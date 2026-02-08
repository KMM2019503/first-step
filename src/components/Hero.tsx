import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { TextPlugin } from 'gsap/TextPlugin'
import LottieResolved from 'lottie-react'
import CodingLaptop from "../assets/lottie/code-laptop.json";
import HeroBg from "../assets/images/hero_background.png";
import './Hero.css'

// Handle potential ESM default export issue with lottie-react
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Lottie = (LottieResolved as any).default || LottieResolved

gsap.registerPlugin(TextPlugin)

const Hero = () => {
  const comp = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      tl.from(".lottie-anim", {
        y: -50,
        opacity: 0,
        scale: 0.5,
        duration: 1,
        ease: "bounce.out",
        delay: 1
      })
        .from(".title", {
          y: -50,
          opacity: 0,
          duration: 1,
          ease: "bounce.out"
        })
        .from(".split-text", {
          x: -50,
          opacity: 0,
          duration: 1,
          ease: "bounce.out"
        })
        .from(".subtitle", {
          duration: 1.5,
          text: "",
          ease: "none",
        })
    }, comp)

    return () => ctx.revert()
  }, [])

  return (
    <section id="hero" ref={comp} className='relative h-screen flex flex-col md:flex-row justify-center items-center overflow-hidden'>
      {/* Background with blur and grain */}
      <div 
        className="absolute inset-0 bg-cover  bg-no-repeat bg-center scale-100"
        style={{ 
          backgroundImage: `url(${HeroBg})`,
          filter: 'blur(5px) brightness(0.5)'
        }}
      />
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          filter: 'contrast(100%) brightness(100%)'
        }}
      />  
      
      <div className='relative py-3 px-5 rotate-2 rounded-lg z-10 flex flex-col md:flex-row justify-center items-center bg-[#15173D]'>
        {/* <Lottie animationData={CodingLaptop} loop={true} className="lottie-anim h-64 w-64 md:hidden" /> */}
        <div className='flex flex-col flex-1 text-center gap-8'>
          <h1 className='title text-[#EAEFEF] text-2xl font-bold'>I'm a web Designer & Developer</h1>
          <h2 className='py-2 split-text text-4xl md:text-7xl font-bold mt-1'>
            Hello
            <span aria-hidden="true">Piaz</span>
            <span aria-hidden="true">Piaz</span>
            <div aria-hidden="true" className='flex justify-center gap-1 items-center text-center'>
              <span>
                KAUNG
              </span>
              <span>
                MYINT
              </span>
              <span>
                MYAT
              </span>
            </div>
          </h2>
        </div>
        {/* <Lottie animationData={CodingLaptop} loop={true} className="lottie-anim h-[25rem] w-[25rem] hidden md:flex" /> */}
      </div>
    </section>
  )
}

export default Hero

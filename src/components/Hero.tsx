import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { TextPlugin } from 'gsap/TextPlugin'
import LottieResolved from 'lottie-react'
import CodingLaptop from "../assets/lottie/code-laptop.json";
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
    <section id="hero" ref={comp} className='h-screen flex flex-col md:flex-row justify-center items-center bg-gray-900'>
      <div className='flex flex-col md:flex-row justify-center items-center'>
        <Lottie animationData={CodingLaptop} loop={true} className="lottie-anim h-64 w-64 md:hidden" />
        <div className='flex flex-col flex-1 text-center gap-5'>
          <h1 className='title text-indigo-400 text-2xl font-bold'>Hello, You Can Call Me</h1>
          <h2 className='py-2 split-text text-4xl md:text-7xl font-bold mt-1'>
            Hello
            <span aria-hidden="true">Piaz</span>
            <span aria-hidden="true">Piaz</span>
            <div aria-hidden="true" className='flex justify-center items-center text-center'>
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
          <span className='subtitle text-indigo-400 text-lg font-mono h-7 block'>Web Designer/Engineer</span>
        </div>
        <Lottie animationData={CodingLaptop} loop={true} className="lottie-anim h-80 w-80 hidden md:flex" />
      </div>
    </section>
  )
}

export default Hero

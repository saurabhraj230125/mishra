import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Star } from 'lucide-react'

const Hero = () => {
  const heroRef = useRef(null)
  const spring = { type: 'spring', stiffness: 100, damping: 20 }
  const textStagger = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  }
  const textItem = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: spring },
  }

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])

  return (
    <section id="home" ref={heroRef} className="relative isolate min-h-screen overflow-hidden">
      <motion.div
        className="absolute inset-0"
        style={{ y: backgroundY }}
        aria-hidden
      >
        <img
          src="/assets/ur3.jpg"
          alt=""
          className="h-[118%] w-full object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-slate-950/78 to-black/92" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(245,158,11,0.2),transparent_40%),radial-gradient(circle_at_80%_72%,rgba(59,130,246,0.3),transparent_52%)]" />

      <motion.div
        variants={textStagger}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-center px-5 pb-16 pt-40 sm:px-8 sm:pb-20 sm:pt-52 lg:px-10"
      >
        <motion.h1
          variants={textItem}
          className="max-w-5xl text-3xl font-semibold leading-[1.16] text-white sm:text-5xl lg:text-6xl"
        >
          Sell &amp; buy a property quickly and easily with
        </motion.h1>

        <motion.h2
          variants={textItem}
          className="mt-3 max-w-5xl font-heading text-5xl font-bold leading-[0.95] text-yellow-400 sm:text-7xl lg:text-8xl"
        >
          Mishra Properties
        </motion.h2>

        <motion.div
          variants={textItem}
          className="mt-8 max-w-3xl rounded-2xl border border-white/10 bg-black/70 p-5 text-sm leading-relaxed text-slate-200 backdrop-blur-sm sm:p-6 sm:text-base"
        >
          Our goal is to prepare and build an authentic platform that will help
          property owners find the most suitable buyers. Mishra Properties is
          dedicated to helping people find the best deals on property in Bokaro
          Steel City.
        </motion.div>

        <motion.div
          className="absolute right-5 top-[18%] w-fit rounded-2xl border border-white/20 bg-white/10 p-3.5 text-slate-100 shadow-xl backdrop-blur-xl sm:right-10 sm:p-4"
          initial={{ opacity: 0, x: 38 }}
          animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
          transition={{ ...spring, delay: 0.36, y: { duration: 3.8, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' } }}
        >
          <p className="text-xs uppercase tracking-[0.22em] text-slate-300">Trust Badge</p>
          <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-amber-300 sm:text-base">
            <Star size={18} fill="currentColor" /> ⭐️ 4.7/5 (70 Google Reviews)
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero

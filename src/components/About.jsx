import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { ShieldCheck, Building2 } from 'lucide-react'
import SectionHeading from './SectionHeading'

const Counter = ({ value, label, suffix = '' }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-20%' })
  const motionValue = useMotionValue(0)
  const spring = useSpring(motionValue, { damping: 40, stiffness: 130 })
  const textRef = useRef(null)

  useEffect(() => {
    if (isInView) {
      motionValue.set(value)
    }
  }, [isInView, motionValue, value])

  useEffect(() => {
    return spring.on('change', (latest) => {
      if (textRef.current) {
        textRef.current.textContent = `${Math.round(latest)}${suffix}`
      }
    })
  }, [spring, suffix])

  return (
    <div ref={ref} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
      <p ref={textRef} className="font-heading text-3xl text-amber-300">0{suffix}</p>
      <p className="mt-2 text-sm text-slate-200">{label}</p>
    </div>
  )
}

const About = () => {
  const imageVariants = {
    hidden: { opacity: 0, y: 36 },
    show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: 'easeOut' } },
  }

  return (
    <section id="about" className="relative mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          className="grid grid-cols-2 gap-4"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12 } },
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {[{
            src: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=900&q=80',
            className: 'col-span-2 h-52 sm:h-72',
          }, {
            src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=80',
            className: 'h-40 sm:h-48',
          }, {
            src: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80',
            className: 'h-40 sm:h-48',
          }].map((image) => (
            <motion.div key={image.src} variants={imageVariants} className={`overflow-hidden rounded-2xl border border-white/10 ${image.className}`}>
              <img
                src={image.src}
                alt="Modern construction project"
                className="h-full w-full object-cover transition duration-700 hover:scale-110"
                loading="lazy"
              />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.25 }}
        >
          <SectionHeading
            eyebrow="About Us"
            title="Trusted across Bokaro for premium delivery and transparent dealing"
            description="From residential builds to commercial landmarks, we combine quality materials, architectural precision, and honest communication at every stage."
          />

          <div className="mt-7 space-y-4 text-slate-300">
            <p className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-lg">
              <ShieldCheck className="mt-0.5 text-amber-300" size={18} />
              Decades of local trust in Bokaro backed by on-time execution, transparent documentation, and premium post-delivery support.
            </p>
            <p className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-lg">
              <Building2 className="mt-0.5 text-amber-300" size={18} />
              We prioritize durable materials, structural safety, and value-focused design to create spaces that appreciate over time.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Counter value={70} label="Client Reviews" />
            <Counter value={125} label="Completed Projects" suffix="+" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

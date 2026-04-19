import { motion } from 'framer-motion'

const galleryImages = [
  {
    src: '/assets/ur1.jpg',
    alt: 'Modern Mishra Properties project exterior',
    title: 'Signature Residential Facade',
  },
  {
    src: '/assets/ur2.jpg',
    alt: 'Premium architecture detail',
    title: 'Modern Urban Planning',
  },
  {
    src: '/assets/ur4.jpg',
    alt: 'Contemporary built environment by Mishra Properties',
    title: 'Premium Construction Detail',
  },
]

const Gallery = () => {
  const spring = { type: 'spring', stiffness: 100, damping: 20 }
  const [featured, ...sideImages] = galleryImages

  const cardAnimation = {
    hidden: { opacity: 0, y: 30, scale: 0.97 },
    show: { opacity: 1, y: 0, scale: 1, transition: spring },
  }

  return (
    <section id="properties" className="relative z-10 mx-auto w-full max-w-6xl overflow-hidden px-6 py-20 sm:px-10 lg:py-28">
      <div className="pointer-events-none absolute -left-16 top-14 h-44 w-44 rounded-full bg-cyan-300/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-14 bottom-4 h-52 w-52 rounded-full bg-amber-300/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={spring}
        viewport={{ once: true, amount: 0.24 }}
        className="relative max-w-3xl"
      >
        <p className="font-heading text-sm uppercase tracking-[0.26em] text-amber-300">Properties</p>
        <h2 className="mt-4 text-3xl font-semibold text-slate-50 sm:text-5xl">Featured Properties</h2>
        <p className="mt-4 text-sm text-slate-300 sm:text-base">
          Carefully framed visuals designed to stay perfectly aligned on mobile, tablet,
          and large screens.
        </p>
      </motion.div>

      <motion.div
        className="relative mt-10 grid grid-cols-1 gap-5 xl:grid-cols-12"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.14 } },
        }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.14 }}
      >
        <motion.figure
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/50 shadow-[0_22px_65px_-36px_rgba(0,0,0,0.8)] backdrop-blur-xl xl:col-span-7"
          variants={cardAnimation}
          layout
        >
          <div className="aspect-[16/10]">
            <img
              src={featured.src}
              alt={featured.alt}
              className="h-full w-full object-cover brightness-90 transition duration-500 group-hover:scale-105 group-hover:brightness-110 group-hover:drop-shadow-[0_24px_40px_rgba(56,189,248,0.35)]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent" />
            <div className="absolute bottom-4 left-4 rounded-xl border border-white/20 bg-slate-950/65 px-4 py-2 text-sm text-white backdrop-blur-md">
              {featured.title}
            </div>
          </div>
        </motion.figure>

        <div className="grid gap-5 xl:col-span-5">
          {sideImages.map((item) => (
            <motion.figure
              key={item.src}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/50 shadow-[0_22px_65px_-36px_rgba(0,0,0,0.8)] backdrop-blur-xl"
              variants={cardAnimation}
              layout
            >
              <div className="aspect-[16/9]">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover brightness-90 transition duration-500 group-hover:scale-105 group-hover:brightness-110 group-hover:drop-shadow-[0_24px_40px_rgba(56,189,248,0.35)]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-xl border border-white/20 bg-slate-950/65 px-4 py-2 text-sm text-white backdrop-blur-md">
                  {item.title}
                </div>
              </div>
            </motion.figure>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Gallery
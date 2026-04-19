import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import PropertyCard from './PropertyCard'

const properties = [
  {
    title: 'Skyline Signature Residences',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
    price: 'INR 95L onwards',
    location: 'City Centre, Bokaro Steel City',
    beds: 3,
    baths: 3,
    sqft: 1950,
  },
  {
    title: 'Amber Courtyard Villas',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    price: 'INR 1.45Cr onwards',
    location: 'Sector 4, Bokaro Steel City',
    beds: 4,
    baths: 4,
    sqft: 2850,
  },
  {
    title: 'Crestline Business Hub',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    price: 'INR 70L onwards',
    location: 'Main Arterial Road, Bokaro',
    beds: 2,
    baths: 2,
    sqft: 1420,
  },
]

const FeaturedProperties = () => {
  return (
    <section id="projects" className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-10 lg:py-28">
      <SectionHeading
        eyebrow="Featured"
        title="Properties That Define Contemporary Bokaro"
        description="Curated opportunities with design excellence, strategic locations, and long-term investment confidence."
      />

      <motion.div
        className="mt-12 grid gap-6 lg:grid-cols-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.13 } },
        }}
      >
        {properties.map((property) => (
          <motion.div
            key={property.title}
            variants={{
              hidden: { opacity: 0, y: 36 },
              show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
            }}
          >
            <PropertyCard property={property} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default FeaturedProperties

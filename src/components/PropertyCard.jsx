import { motion } from 'framer-motion'
import { BedDouble, Bath, Ruler } from 'lucide-react'

const PropertyCard = ({ property }) => {
  return (
    <motion.article
      className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 backdrop-blur-lg"
      whileHover={{ y: -7, scale: 1.01 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
        <p className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-slate-900/65 px-3 py-1 text-sm font-medium text-amber-300 backdrop-blur-md">
          {property.price}
        </p>
      </div>
      <div className="space-y-3 p-5">
        <h3 className="text-lg font-semibold text-white">{property.title}</h3>
        <p className="text-sm text-slate-300">{property.location}</p>
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-200">
          <span className="inline-flex items-center gap-1.5">
            <BedDouble size={15} className="text-amber-300" /> {property.beds} Beds
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Bath size={15} className="text-amber-300" /> {property.baths} Baths
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Ruler size={15} className="text-amber-300" /> {property.sqft} SqFt
          </span>
        </div>
      </div>
    </motion.article>
  )
}

export default PropertyCard

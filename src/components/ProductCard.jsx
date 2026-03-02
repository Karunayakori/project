import { motion } from 'framer-motion'
import { Sparkles, TrendingDown } from 'lucide-react'

export default function ProductCard({ product }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25 }}
      className="group relative overflow-hidden rounded-2xl glass p-4 shadow-sm hover:shadow-xl"
    >
      <img src={product.image} alt={product.name} className="h-44 w-full rounded-xl object-cover transition duration-300 group-hover:scale-[1.02]" />
      <div className="mt-4 space-y-2">
        <h3 className="font-semibold text-slate-800 dark:text-slate-100">{product.name}</h3>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-xl font-bold text-royal">₹{product.price}</span>
          <span className="text-slate-400 line-through">₹{product.oldPrice}</span>
          <span className="rounded-full bg-lime/20 px-2 py-1 font-medium text-lime">-{product.discount}%</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="inline-flex animate-pulseSoft items-center gap-1 rounded-full bg-cyan/15 px-2 py-1 text-xs font-semibold text-cyan">
            <Sparkles size={14} /> AI Score {product.aiScore}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-lime"><TrendingDown size={14} />Drop likely</span>
        </div>
      </div>
      <motion.button
        initial={{ opacity: 0 }}
        whileHover={{ scale: 1.03 }}
        className="mt-4 w-full rounded-xl bg-gradient-to-r from-royal to-cyan px-4 py-2 text-white opacity-0 transition duration-300 group-hover:opacity-100"
      >
        Compare Prices
      </motion.button>
    </motion.article>
  )
}

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Bell,
  Bot,
  ChevronDown,
  Menu,
  MessageCircle,
  Search,
  ShieldCheck,
  Star,
  ThumbsDown,
  ThumbsUp,
  TrendingDown,
  TrendingUp,
  X,
} from 'lucide-react'
import ProductCard from './components/ProductCard'
import PriceChart from './components/PriceChart'

const products = [
  { name: 'Nova X Pro Smartphone', price: '49,999', oldPrice: '59,999', discount: 17, aiScore: 92, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80' },
  { name: 'AirBeat Max Headphones', price: '12,499', oldPrice: '16,999', discount: 26, aiScore: 88, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80' },
  { name: 'UltraBook Z14 Laptop', price: '89,990', oldPrice: '1,04,999', discount: 14, aiScore: 90, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80' },
]

const compareRows = [
  { platform: 'ShopSphere', price: '₹49,999' },
  { platform: 'DealDeck', price: '₹50,450' },
  { platform: 'MegaMart', price: '₹51,199' },
]

export default function App() {
  const [page, setPage] = useState('home')
  const [darkMode, setDarkMode] = useState(false)
  const [range, setRange] = useState('3M')
  const [chatOpen, setChatOpen] = useState(false)
  const [alertSet, setAlertSet] = useState(false)

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors dark:bg-slate-900 dark:text-white">
        <header className="sticky top-0 z-40 border-b border-white/30 bg-white/70 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/70">
          <nav className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 md:px-8">
            <div className="text-xl font-extrabold text-royal">SmartCart <span className="text-cyan">AI</span></div>
            <div className="relative hidden flex-1 md:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input className="w-full rounded-full border border-slate-200 bg-white/80 py-2 pl-10 pr-4 outline-none transition focus:border-royal focus:shadow-glow dark:border-slate-700 dark:bg-slate-800" placeholder="Search products, brands, categories..." />
            </div>
            <button className="hidden items-center gap-1 rounded-full border border-slate-200 px-4 py-2 text-sm hover:border-royal md:flex dark:border-slate-700">Categories <ChevronDown size={16} /></button>
            <button onClick={() => setDarkMode(!darkMode)} className="hidden rounded-full border border-slate-200 px-3 py-2 text-xs md:block dark:border-slate-700">{darkMode ? 'Light' : 'Dark'}</button>
            <button className="rounded-full bg-royal px-4 py-2 text-sm font-semibold text-white">Login</button>
            <button className="md:hidden"><Menu /></button>
          </nav>
        </header>

        <AnimatePresence mode="wait">
          {page === 'home' ? (
            <motion.main key="home" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.35 }} className="mx-auto max-w-7xl space-y-16 px-4 pb-28 pt-10 md:px-8">
              <section className="glass relative overflow-hidden rounded-3xl p-8 md:p-14">
                <motion.div className="absolute -right-8 -top-12 h-40 w-40 rounded-full bg-cyan/20" animate={{ y: [0, 14, 0] }} transition={{ repeat: Infinity, duration: 8 }} />
                <motion.div className="absolute -left-10 bottom-4 h-36 w-36 rounded-full bg-royal/15" animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 9 }} />
                <h1 className="max-w-2xl text-4xl font-extrabold leading-tight md:text-6xl">Track Prices. Predict Drops. Shop Smarter.</h1>
                <p className="mt-4 max-w-xl text-slate-600 dark:text-slate-300">Get AI-backed insights, deal quality scores, and predictive alerts in one premium shopping intelligence hub.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <input className="w-full rounded-2xl border border-slate-200 bg-white/90 px-5 py-4 text-sm shadow-sm transition focus:border-cyan focus:shadow-glow dark:border-slate-700 dark:bg-slate-800/80 sm:max-w-lg" placeholder="Paste product URL or search..." />
                  <motion.button whileHover={{ scale: 1.03 }} className="rounded-2xl bg-gradient-to-r from-royal to-cyan px-6 py-4 font-semibold text-white">Analyze Price Trend</motion.button>
                </div>
              </section>

              <section>
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Trending Deals</h2>
                  <button onClick={() => setPage('product')} className="text-sm font-semibold text-royal hover:underline">Open Product Page</button>
                </div>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {products.map((product) => <ProductCard key={product.name} product={product} />)}
                </div>
              </section>
            </motion.main>
          ) : (
            <motion.main key="product" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.35 }} className="mx-auto max-w-7xl space-y-8 px-4 pb-28 pt-10 md:px-8">
              <button onClick={() => setPage('home')} className="text-sm font-semibold text-royal hover:underline">← Back to home</button>
              <section className="grid gap-8 lg:grid-cols-2">
                <div className="glass overflow-hidden rounded-3xl p-5">
                  <div className="overflow-hidden rounded-2xl">
                    <img src={products[0].image} className="h-80 w-full object-cover transition duration-300 hover:scale-110" />
                  </div>
                </div>
                <div className="space-y-4 rounded-3xl glass p-6">
                  <h2 className="text-3xl font-bold">Nova X Pro Smartphone 256GB</h2>
                  <div className="flex items-center gap-1 text-amber-400">{[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)} <span className="ml-2 text-sm text-slate-500 dark:text-slate-300">4.8/5</span></div>
                  <div className="flex items-center gap-2 text-sm font-medium text-lime"><TrendingDown size={16} /> AI Trend: likely to drop 4% in 10 days</div>
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-20">
                      <svg viewBox="0 0 36 36" className="h-20 w-20 -rotate-90">
                        <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#334155" strokeWidth="3" />
                        <motion.path initial={{ pathLength: 0 }} animate={{ pathLength: 0.87 }} transition={{ duration: 0.4 }} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#06B6D4" strokeWidth="3" strokeDasharray="100,100" />
                      </svg>
                      <span className="absolute inset-0 grid place-items-center text-lg font-bold">87</span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300">Deal Score with cross-platform confidence metrics.</p>
                  </div>
                </div>
              </section>

              <section className="sticky top-20 z-30 rounded-2xl border border-cyan/30 bg-white/80 p-4 backdrop-blur-lg dark:bg-slate-800/80">
                <p className="text-sm font-semibold text-cyan">Sticky Comparison Bar: Best live offer ₹49,999 · Predicted floor ₹47,990</p>
              </section>

              <section className="rounded-3xl glass p-6">
                <h3 className="mb-4 text-xl font-bold">Price Comparison</h3>
                <div className="space-y-3">
                  {compareRows.map((row) => (
                    <motion.div key={row.platform} whileHover={{ x: 6 }} transition={{ duration: 0.22 }} className="grid grid-cols-3 items-center rounded-xl border border-slate-200 bg-white/80 p-3 dark:border-slate-700 dark:bg-slate-800/70">
                      <p className="font-semibold">{row.platform}</p>
                      <p className="font-bold text-royal">{row.price}</p>
                      <button className="justify-self-end rounded-lg bg-royal px-3 py-2 text-xs font-semibold text-white">Go to Store</button>
                    </motion.div>
                  ))}
                </div>
              </section>

              <section className="rounded-3xl glass p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-xl font-bold">Historical Price Chart</h3>
                  <div className="flex gap-2">
                    {['1M', '3M', '6M', '1Y'].map((item) => (
                      <button key={item} onClick={() => setRange(item)} className={`rounded-full px-3 py-1 text-sm ${range === item ? 'bg-royal text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>{item}</button>
                    ))}
                  </div>
                </div>
                <PriceChart selectedRange={range} />
              </section>

              <section className="grid gap-4 md:grid-cols-3">
                <motion.div layout className="rounded-2xl glass p-4 md:col-span-2">
                  <h4 className="font-bold">AI Review Sentiment</h4>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">87% positive sentiment based on 6,200 verified reviews. Strong points in camera, battery, and display quality.</p>
                  <details className="mt-3 rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
                    <summary className="cursor-pointer font-semibold">Pros & Cons</summary>
                    <div className="mt-2 grid gap-3 sm:grid-cols-2">
                      <div className="space-y-1 text-sm"><p className="font-semibold text-lime inline-flex items-center gap-1"><ThumbsUp size={14} /> Pros</p><p>Excellent low-light camera, fast charging, premium build.</p></div>
                      <div className="space-y-1 text-sm"><p className="font-semibold text-rose-500 inline-flex items-center gap-1"><ThumbsDown size={14} /> Cons</p><p>Average speaker loudness, no charger in the box.</p></div>
                    </div>
                  </details>
                </motion.div>
                <div className="rounded-2xl glass p-4">
                  <h4 className="font-bold">Fake Review Detection</h4>
                  <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-lime/20 px-3 py-2 text-sm font-semibold text-lime"><ShieldCheck size={16} /> Low risk (8%)</div>
                </div>
              </section>
            </motion.main>
          )}
        </AnimatePresence>

        <button onClick={() => { setAlertSet(true); setTimeout(() => setAlertSet(false), 1500) }} className="fixed bottom-24 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-royal px-4 py-3 text-sm font-semibold text-white shadow-xl">
          <Bell size={18} className={alertSet ? 'animate-bounce text-lime' : ''} />
          {alertSet ? 'Alert set!' : 'Set Price Alert'}
        </button>

        <motion.div animate={{ x: chatOpen ? 0 : 300 }} transition={{ duration: 0.3 }} className="fixed bottom-5 right-5 z-50 w-80 rounded-2xl glass p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-semibold">SmartCart AI Bot</p>
            <button onClick={() => setChatOpen(!chatOpen)}>{chatOpen ? <X size={16} /> : <Bot size={16} />}</button>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300">Try asking: "Will this drop below ₹48k?"</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {['Best time to buy?', 'Compare alternatives', 'Set under ₹50k alert'].map((chip) => <span key={chip} className="rounded-full bg-slate-200 px-2 py-1 text-xs dark:bg-slate-700">{chip}</span>)}
          </div>
          <div className="mt-3 inline-flex items-center gap-2 text-xs text-slate-500"><MessageCircle size={14} /> AI typing<span className="animate-pulse">...</span></div>
        </motion.div>

        <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/90 p-2 backdrop-blur md:hidden dark:border-slate-700 dark:bg-slate-900/90">
          <div className="grid grid-cols-3 text-center text-xs">
            <button onClick={() => setPage('home')} className="py-2">Home</button>
            <button onClick={() => setPage('product')} className="py-2">Product</button>
            <button onClick={() => setChatOpen(!chatOpen)} className="py-2">AI Chat</button>
          </div>
        </div>
      </div>
    </div>
  )
}

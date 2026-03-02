import { motion } from 'framer-motion'
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

const rangeData = {
  '1M': [
    { name: 'W1', price: 53999 },
    { name: 'W2', price: 52999 },
    { name: 'W3', price: 51999 },
    { name: 'W4', price: 49999 },
  ],
  '3M': [
    { name: 'Jan', price: 57999 },
    { name: 'Feb', price: 55999 },
    { name: 'Mar', price: 52999 },
    { name: 'Apr', price: 49999 },
  ],
  '6M': [
    { name: 'Nov', price: 62999 },
    { name: 'Dec', price: 61999 },
    { name: 'Jan', price: 58999 },
    { name: 'Feb', price: 55999 },
    { name: 'Mar', price: 52999 },
    { name: 'Apr', price: 49999 },
  ],
  '1Y': [
    { name: 'May', price: 69999 },
    { name: 'Jul', price: 68999 },
    { name: 'Sep', price: 65999 },
    { name: 'Nov', price: 62999 },
    { name: 'Jan', price: 58999 },
    { name: 'Mar', price: 52999 },
    { name: 'Apr', price: 49999 },
  ],
}

export default function PriceChart({ selectedRange }) {
  return (
    <motion.div
      key={selectedRange}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="h-72 w-full"
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={rangeData[selectedRange]}>
          <CartesianGrid strokeDasharray="3 3" stroke="#94a3b833" />
          <XAxis dataKey="name" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip contentStyle={{ borderRadius: '0.75rem', borderColor: '#d8b4fe' }} />
          <Line type="monotone" dataKey="price" stroke="#6D28D9" strokeWidth={3} dot={{ r: 4, fill: '#06B6D4' }} />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  )
}

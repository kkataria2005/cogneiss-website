import { motion } from 'motion/react'
import { Check } from 'lucide-react'

export default function ServicePill({ label, isActive, onToggle }) {
  return (
    <motion.button
      onClick={onToggle}
      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
        isActive
          ? 'bg-brand-deepGreen text-white shadow-md shadow-emerald-950/5 transform'
          : 'bg-white text-brand-deepGreen border border-neutral-50 hover:bg-neutral-50/55'
      }`}
    >
      {isActive && (
        <motion.span
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="inline-flex"
        >
          <Check size={14} strokeWidth={3} />
        </motion.span>
      )}
      <span>{label}</span>
    </motion.button>
  )
}

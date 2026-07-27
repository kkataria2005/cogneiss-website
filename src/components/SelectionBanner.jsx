import { AnimatePresence, motion } from 'motion/react'

export default function SelectionBanner({ services }) {
  return (
    <AnimatePresence mode="wait">
      {services.length === 0 ? (
        <motion.p
          key="placeholder"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          className="text-xs italic text-brand-sageMuted"
        >
          Please click to select services above.
        </motion.p>
      ) : (
        <motion.div
          key="banner"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          className="bg-surface-offWhite border border-neutral-50 rounded-2xl p-4 overflow-hidden"
        >
          <p className="text-sm text-brand-deepGreen mb-3">
            Ready to inquire about: {services.join(', ')}
          </p>
          <button className="text-brand-sageAccent uppercase text-xs font-medium hover:opacity-70 transition-opacity">
            Let&apos;s Go →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

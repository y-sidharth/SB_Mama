import { motion } from 'framer-motion'

export default function QuickReplies({ replies = [], onPick, disabled }) {
  if (!replies.length) return null

  return (
    <div className="flex flex-wrap gap-2">
      {replies.map((r, i) => (
        <motion.button
          key={r.label + i}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + i * 0.06 }}
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.02 }}
          disabled={disabled}
          onClick={() => onPick(r)}
          className="min-h-[44px] rounded-full border border-white/60 bg-gradient-to-br from-cta/10 via-honey/10 to-sky/10 px-4 py-2.5 text-left text-[14px] font-medium text-cta shadow-warm-sm backdrop-blur-sm active:from-cta/20 disabled:opacity-50"
        >
          {r.label}
        </motion.button>
      ))}
    </div>
  )
}

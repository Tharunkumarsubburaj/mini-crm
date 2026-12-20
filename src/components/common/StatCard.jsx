import { Skeleton } from '@mui/material'
import { motion } from 'framer-motion'
import { cardClass } from './Card'
import cn from '../../utils/cn'

// Full class names are listed so Tailwind can find them at build time
const iconTones = {
  primary: 'bg-primary/12 text-primary',
  success: 'bg-success/12 text-success',
  warning: 'bg-warning/12 text-warning',
  danger: 'bg-danger/12 text-danger',
}

// color is one of: primary, success, warning, danger
export default function StatCard({ title, value, icon: Icon, color = 'primary', loading, index = 0 }) {
  return (
    <motion.div
      className={cn(cardClass, 'flex items-center gap-4 p-5')}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.07 }}
    >
      <div className={cn('grid size-[46px] shrink-0 place-items-center rounded-xl', iconTones[color])}>
        <Icon size={22} />
      </div>
      <div>
        <p className="m-0 text-[0.85rem] text-muted">{title}</p>
        {loading ? (
          <Skeleton width={60} height={38} />
        ) : (
          <p className="mt-0.5 mb-0 text-[1.8rem] leading-[1.1] font-bold">{value}</p>
        )}
      </div>
    </motion.div>
  )
}

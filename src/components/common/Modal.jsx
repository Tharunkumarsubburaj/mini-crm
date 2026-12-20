import { Dialog, DialogContent, DialogTitle } from '@mui/material'
import { motion } from 'framer-motion'

// Dialog that fades in (MUI) and whose content slides up slightly (Framer Motion)
export default function Modal({ open, onClose, title, children, maxWidth = 'sm' }) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth={maxWidth}>
      <DialogTitle sx={{ fontWeight: 600 }}>{title}</DialogTitle>
      <DialogContent>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="pt-2"
        >
          {children}
        </motion.div>
      </DialogContent>
    </Dialog>
  )
}

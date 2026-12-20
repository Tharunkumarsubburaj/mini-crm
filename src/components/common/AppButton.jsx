import { Button } from '@mui/material'
import { motion } from 'framer-motion'

const MotionButton = motion.create(Button)

// MUI button with a small hover / click animation
export default function AppButton({ children, ...props }) {
  return (
    <MotionButton whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} {...props}>
      {children}
    </MotionButton>
  )
}

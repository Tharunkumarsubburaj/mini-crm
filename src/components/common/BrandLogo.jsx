import { Users } from 'lucide-react'
import cn from '../../utils/cn'

// Purple rounded square with the app icon (sidebar + login page)
export default function BrandLogo({ className }) {
  return (
    <div className={cn('grid size-[34px] place-items-center rounded-[9px] bg-primary text-white', className)}>
      <Users size={18} />
    </div>
  )
}

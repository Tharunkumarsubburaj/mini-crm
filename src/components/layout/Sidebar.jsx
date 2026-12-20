import { useId } from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Building2, CheckSquare, LayoutDashboard, LogOut, UserCog, Users } from 'lucide-react'
import BrandLogo from '../common/BrandLogo'
import useAuth from '../../hooks/useAuth'
import cn from '../../utils/cn'

// Shared look of a sidebar row (links and the logout button)
const navItemClass =
  'relative flex w-full cursor-pointer items-center gap-3 rounded-lg border-0 bg-transparent px-3 py-2.5 text-left font-[inherit] text-[0.95rem] font-medium hover:text-sidebar-active'

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/companies', label: 'Companies', icon: Building2 },
  { to: '/leads', label: 'Leads', icon: Users },
  { to: '/tasks', label: 'Tasks', icon: CheckSquare },
  { to: '/users', label: 'Users', icon: UserCog },
]

// onNavigate lets the mobile drawer close itself after a link is clicked
export default function Sidebar({ onNavigate }) {
  const { logout } = useAuth()
  const pillId = useId() // keeps the sliding highlight separate if two sidebars are mounted

  const handleLogout = () => {
    if (onNavigate) onNavigate()
    logout()
  }

  return (
    <div className="flex h-full flex-col bg-sidebar px-3.5 py-5">
      <div className="flex items-center gap-2.5 px-2.5 pt-1 pb-6 text-[1.15rem] font-bold text-sidebar-active">
        <BrandLogo />
        Mini CRM
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(navItemClass, isActive ? 'text-sidebar-active' : 'text-sidebar-text')
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span
                    layoutId={pillId}
                    className="absolute inset-0 rounded-lg bg-primary"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <Icon size={18} className="relative z-[1]" />
                <span className="relative z-[1]">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-sidebar-line pt-3">
        <button type="button" className={cn(navItemClass, 'text-sidebar-text')} onClick={handleLogout}>
          <LogOut size={18} className="relative z-[1]" />
          <span className="relative z-[1]">Logout</span>
        </button>
      </div>
    </div>
  )
}

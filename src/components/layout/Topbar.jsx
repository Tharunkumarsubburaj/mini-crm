import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Divider, IconButton, ListItemIcon, Menu, MenuItem } from '@mui/material'
import { ChevronDown, LogOut, Menu as MenuIcon } from 'lucide-react'
import useAuth from '../../hooks/useAuth'

const getPageTitle = (pathname) => {
  if (pathname === '/') return 'Dashboard'
  if (pathname === '/leads/new') return 'Add Lead'
  if (pathname.startsWith('/leads/') && pathname.endsWith('/edit')) return 'Edit Lead'
  if (pathname.startsWith('/leads')) return 'Leads'
  if (pathname.startsWith('/companies/')) return 'Company Details'
  if (pathname.startsWith('/companies')) return 'Companies'
  if (pathname.startsWith('/tasks')) return 'Tasks'
  return 'Mini CRM'
}

export default function Topbar({ onMenuClick }) {
  const { user, logout } = useAuth()
  const { pathname } = useLocation()
  const [anchorEl, setAnchorEl] = useState(null)

  const initial = user?.fullName?.charAt(0).toUpperCase() || '?'

  const handleLogout = () => {
    setAnchorEl(null)
    logout()
  }

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-3 border-b border-line bg-surface px-4 min-[900px]:px-7">
      <div className="flex items-center gap-2.5">
        {/* Wrapper hides the menu button on desktop (MUI's own display rule would beat a class on the button) */}
        <div className="min-[900px]:hidden">
          <IconButton onClick={onMenuClick} aria-label="Open menu">
            <MenuIcon size={22} />
          </IconButton>
        </div>
        <h1 className="m-0 text-[1.15rem] font-semibold">{getPageTitle(pathname)}</h1>
      </div>

      <button
        type="button"
        className="flex cursor-pointer items-center gap-2.5 rounded-full border border-line bg-surface px-2.5 py-1.5 font-[inherit] text-ink hover:bg-row-hover"
        onClick={(event) => setAnchorEl(event.currentTarget)}
        aria-haspopup="true"
      >
        <span className="grid size-[30px] place-items-center rounded-full bg-primary text-[0.85rem] font-semibold text-white">
          {initial}
        </span>
        <span className="text-[0.9rem] font-medium max-[600px]:hidden">{user?.fullName}</span>
        <ChevronDown size={16} />
      </button>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <div className="min-w-[200px] px-4 py-2">
          <div className="font-semibold">{user?.fullName}</div>
          <div className="text-[0.82rem] text-muted">{user?.email}</div>
          <div className="text-[0.78rem] capitalize text-muted">{user?.role}</div>
        </div>
        <Divider />
        <MenuItem onClick={handleLogout}>
          <ListItemIcon>
            <LogOut size={18} />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
    </header>
  )
}

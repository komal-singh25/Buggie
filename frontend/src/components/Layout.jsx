import { NavLink, Outlet } from 'react-router-dom'
import { LayoutDashboard, FolderKanban, CircleDot, Search, LogOut } from 'lucide-react'
import { Avatar } from './ui'
import { me } from '../data/mock'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/my-issues', label: 'My issues', icon: CircleDot },
]
export const Sidebar = () => (
  <aside className="sidebar">
    <div className="brand"><span className="brand-mark">b</span>buggie</div>
    <nav className="nav" aria-label="Main">
      <div className="nav-label">Workspace</div>
      {links.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end}><Icon size={16} />{label}</NavLink>)}
    </nav>
    <div className="sidebar-foot nav"><NavLink to="/login"><LogOut size={16} />Sign out</NavLink></div>
  </aside>
)
export const Topbar = () => (
  <header className="topbar">
    <label className="search"><Search size={16} /><input placeholder="Search issues and projects" aria-label="Search" /></label>
    <div className="row"><span className="small muted">{me.name}</span><Avatar name={me.name} /></div>
  </header>
)
export default function AppLayout() {
  return <div className="app"><Sidebar /><div className="main"><Topbar /><main className="content"><Outlet /></main></div></div>
}

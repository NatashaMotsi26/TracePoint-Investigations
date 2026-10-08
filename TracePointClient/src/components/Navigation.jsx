import { NavLink } from 'react-router-dom'

const links = [
    ['/', 'HOME'], ['/case', 'CASE'], ['/suspects', 'SUSPECTS'],
    ['/evidence', 'EVIDENCE'], ['/investigation', 'INVESTIGATION'],
]

export default function Navigation() {
    return (
        <nav className="nav" aria-label="Main navigation">
            <span className="brand">🔍 TRACEPOINT</span>
            <div className="nav-links">
                {links.map(([to, label]) => (
                    <NavLink key={to} to={to} end className={({ isActive }) => (isActive ? 'active' : '')}>
                        {label}
                    </NavLink>
                ))}
            </div>
        </nav>
    )
}
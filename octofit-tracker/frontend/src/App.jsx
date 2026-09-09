import { Link, NavLink, Route, Routes } from 'react-router-dom'
import Activities from './components/Activities.jsx'
import Leaderboard from './components/Leaderboard.jsx'
import Teams from './components/Teams.jsx'
import Users from './components/Users.jsx'
import Workouts from './components/Workouts.jsx'
import './App.css'

const navigation = [
  { label: 'Overview', to: '/', icon: '◈' },
  { label: 'Activities', to: '/activities', icon: '↗' },
  { label: 'Leaderboard', to: '/leaderboard', icon: '★' },
  { label: 'Teams', to: '/teams', icon: '◎' },
  { label: 'Users', to: '/users', icon: '◌' },
  { label: 'Workouts', to: '/workouts', icon: '+' },
]

function Overview() {
  return (
    <section className="overview page-section">
      <div className="page-heading overview-heading">
        <div>
          <span className="eyebrow">Training command center</span>
          <h1>Make every rep count.</h1>
          <p className="lede">A clear view of the people, teams, and momentum powering OctoFit.</p>
        </div>
        <div className="heading-mark" aria-hidden="true">08</div>
      </div>
      <div className="metric-grid">
        <article className="metric-card metric-card-coral"><span>01 / Focus</span><strong>Move</strong><p>Turn daily activity into a visible rhythm.</p></article>
        <article className="metric-card metric-card-blue"><span>02 / Connect</span><strong>Team up</strong><p>Build accountability with friendly competition.</p></article>
        <article className="metric-card metric-card-yellow"><span>03 / Improve</span><strong>Level up</strong><p>Use the leaderboard to celebrate progress.</p></article>
      </div>
      <div className="overview-lower">
        <div className="spotlight-panel"><span className="eyebrow">Start here</span><h2>See the full picture.</h2><p>Browse live data from every part of the OctoFit community.</p><Link className="button button-dark" to="/activities">Explore activities <span>↗</span></Link></div>
        <div className="route-list">{navigation.slice(1).map((item) => <Link key={item.to} to={item.to} className="route-row"><span className="route-icon">{item.icon}</span><span>{item.label}</span><span className="route-arrow">↗</span></Link>)}</div>
      </div>
    </section>
  )
}

function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link className="brand" to="/"><img src="/octofitapp-small.png" alt="OctoFit Tracker" /><span>OctoFit<span>Tracker</span></span></Link>
        <div className="sidebar-rule" />
        <p className="nav-label">Workspace</p>
        <nav className="main-nav" aria-label="Primary navigation">
          {navigation.map((item) => <NavLink key={item.to} to={item.to} end={item.to === '/'} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}><span className="nav-icon" aria-hidden="true">{item.icon}</span>{item.label}</NavLink>)}
        </nav>
        <div className="sidebar-footer"><div className="status-dot" /><div><strong>API connected</strong><span>OctoFit workspace</span></div></div>
      </aside>
      <main className="main-content">
        <header className="topbar"><span>OCTOFIT / 2026</span><span className="topbar-note">Build better habits together <span>✦</span></span></header>
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/users" element={<Users />} />
          <Route path="/workouts" element={<Workouts />} />
        </Routes>
      </main>
    </div>
  )
}

export default App

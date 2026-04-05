import { LogOut, Search } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'
import useAuth from '@/hooks/useAuth'
import { USER_APP_META, USER_NAVIGATION_ITEMS } from '@/constants/app'

function UserLayout() {
  const { session, logout } = useAuth()

  return (
    <div className="user-shell">
      <div className="user-shell__inner">
        <header className="user-topbar">
          <div className="user-brand">
            <span className="user-brand__logo">AI</span>
            <div>
              <strong>{USER_APP_META.name}</strong>
              <p>{USER_APP_META.description}</p>
            </div>
          </div>

          <nav className="user-nav">
            {USER_NAVIGATION_ITEMS.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.key}
                  to={item.path}
                  end={item.path === '/user'}
                  className={({ isActive }) => `user-nav__item${isActive ? ' is-active' : ''}`}
                >
                  <Icon size={15} />
                  <span>{item.label}</span>
                </NavLink>
              )
            })}
          </nav>

          <div className="user-topbar__actions">
            <label className="searchbox searchbox--light">
              <Search size={16} />
              <input type="text" placeholder="搜索图书、作者或主题" />
            </label>
            <div className="user-account">
              <strong>{session.name || '用户'}</strong>
              <p>Personal Reader Space</p>
            </div>
            <button className="icon-button user-logout" type="button" onClick={logout} aria-label="退出登录">
              <LogOut size={18} />
            </button>
          </div>
        </header>

        <main className="user-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default UserLayout

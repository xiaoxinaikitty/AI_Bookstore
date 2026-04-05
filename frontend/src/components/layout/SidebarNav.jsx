import { NavLink } from 'react-router-dom'
import { ADMIN_APP_META, ADMIN_NAVIGATION_GROUPS, QUICK_ACTIONS } from '@/constants/app'

function SidebarNav() {
  return (
    <aside className="sidebar">
      <div className="brand-card">
        <span className="brand-card__logo">AI</span>
        <div>
          <strong>{ADMIN_APP_META.shortName}</strong>
          <p>{ADMIN_APP_META.description}</p>
        </div>
      </div>

      <div className="sidebar__groups">
        {ADMIN_NAVIGATION_GROUPS.map((group) => (
          <section key={group.title} className="sidebar__group">
            <span className="sidebar__title">{group.title}</span>
            <div className="sidebar__nav">
              {group.items.map((item) => {
                const Icon = item.icon

                return (
                  <NavLink
                    key={item.key}
                    to={item.path}
                    className={({ isActive }) =>
                      `nav-item${isActive ? ' is-active' : ''}`
                    }
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </NavLink>
                )
              })}
            </div>
          </section>
        ))}
      </div>

      <div className="quick-card">
        <span className="sidebar__title">今日快捷操作</span>
        <ul>
          {QUICK_ACTIONS.map((action) => (
            <li key={action}>{action}</li>
          ))}
        </ul>
      </div>
    </aside>
  )
}

export default SidebarNav
